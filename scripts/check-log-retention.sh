#!/bin/bash
# Production log-retention and metadata logging smoke check for Phantom.
# It verifies configuration only and never prints application logs or secret
# values.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
ENV_FILE="${ENV_FILE:-$PROJECT_DIR/.env}"
JOURNAL_MAX_RETENTION_SEC="${JOURNAL_MAX_RETENTION_SEC:-1day}"
JOURNAL_SYSTEM_MAX_USE="${JOURNAL_SYSTEM_MAX_USE:-100M}"
JOURNAL_RUNTIME_MAX_USE="${JOURNAL_RUNTIME_MAX_USE:-50M}"
APP_LOG_ROTATE_COUNT="${APP_LOG_ROTATE_COUNT:-24}"
NGINX_LOG_ROTATE_COUNT="${NGINX_LOG_ROTATE_COUNT:-3}"
JOURNAL_DROPIN="${JOURNAL_DROPIN:-/etc/systemd/journald.conf.d/phantom-retention.conf}"
APP_LOGROTATE_FILE="${APP_LOGROTATE_FILE:-/etc/logrotate.d/phantom}"
NGINX_LOGROTATE_FILE="${NGINX_LOGROTATE_FILE:-/etc/logrotate.d/nginx}"
TURN_CONF="${TURN_CONF:-/etc/turnserver.conf}"

failures=0
warnings=0

fail() {
  echo "fail $*" >&2
  failures=$((failures + 1))
}

warn() {
  echo "warn $*" >&2
  warnings=$((warnings + 1))
}

ok() {
  echo "ok   $*"
}

env_value() {
  local key="$1"
  awk -v key="$key" '
    /^[[:space:]]*#/ { next }
    /^[[:space:]]*$/ { next }
    {
      line=$0
      sub(/^[[:space:]]*/, "", line)
      if (index(line, key "=") == 1) {
        value=substr(line, length(key) + 2)
        sub(/^[[:space:]]*/, "", value)
        sub(/[[:space:]]*$/, "", value)
        if ((substr(value, 1, 1) == "\"" && substr(value, length(value), 1) == "\"") ||
            (substr(value, 1, 1) == "'"'"'" && substr(value, length(value), 1) == "'"'"'")) {
          value=substr(value, 2, length(value) - 2)
        }
        print value
        found=1
        exit
      }
    }
    END { if (!found) exit 1 }
  ' "$ENV_FILE"
}

contains_line() {
  local file="$1"
  local line="$2"
  grep -Fxq "$line" "$file"
}

first_rotate_count() {
  local file="$1"
  awk '/^[[:space:]]*rotate[[:space:]]+[0-9]+/ { print $2; exit }' "$file"
}

check_metadata_logs() {
  if [ ! -f "$ENV_FILE" ]; then
    fail "$ENV_FILE is missing"
    return
  fi

  local metadata_logs
  metadata_logs="$(env_value "PHANTOM_METADATA_LOGS" 2>/dev/null || true)"
  if printf '%s' "$metadata_logs" | grep -Eiq '^(1|true|yes)$'; then
    fail "PHANTOM_METADATA_LOGS is enabled"
  else
    ok "PHANTOM_METADATA_LOGS is disabled"
  fi
}

check_journald_retention() {
  if [ ! -f "$JOURNAL_DROPIN" ]; then
    fail "$JOURNAL_DROPIN is missing"
    return
  fi

  contains_line "$JOURNAL_DROPIN" "SystemMaxUse=$JOURNAL_SYSTEM_MAX_USE" \
    && ok "journald SystemMaxUse is $JOURNAL_SYSTEM_MAX_USE" \
    || fail "journald SystemMaxUse is not $JOURNAL_SYSTEM_MAX_USE"

  contains_line "$JOURNAL_DROPIN" "RuntimeMaxUse=$JOURNAL_RUNTIME_MAX_USE" \
    && ok "journald RuntimeMaxUse is $JOURNAL_RUNTIME_MAX_USE" \
    || fail "journald RuntimeMaxUse is not $JOURNAL_RUNTIME_MAX_USE"

  contains_line "$JOURNAL_DROPIN" "MaxRetentionSec=$JOURNAL_MAX_RETENTION_SEC" \
    && ok "journald MaxRetentionSec is $JOURNAL_MAX_RETENTION_SEC" \
    || fail "journald MaxRetentionSec is not $JOURNAL_MAX_RETENTION_SEC"

  contains_line "$JOURNAL_DROPIN" "Compress=yes" \
    && ok "journald compression enabled" \
    || fail "journald compression is not enabled"
}

check_app_logrotate() {
  if [ ! -f "$APP_LOGROTATE_FILE" ]; then
    fail "$APP_LOGROTATE_FILE is missing"
    return
  fi

  grep -Fq "$PROJECT_DIR/*.log" "$APP_LOGROTATE_FILE" \
    && ok "Phantom app logs are covered by logrotate" \
    || fail "$APP_LOGROTATE_FILE does not cover $PROJECT_DIR/*.log"

  grep -Eq '^[[:space:]]*hourly[[:space:]]*$' "$APP_LOGROTATE_FILE" \
    && ok "Phantom app logs rotate hourly" \
    || fail "Phantom app logs are not configured for hourly rotation"

  local rotate_count
  rotate_count="$(first_rotate_count "$APP_LOGROTATE_FILE")"
  if [ "$rotate_count" = "$APP_LOG_ROTATE_COUNT" ]; then
    ok "Phantom app log retention is $APP_LOG_ROTATE_COUNT rotations"
  else
    fail "Phantom app log retention is ${rotate_count:-missing}, expected $APP_LOG_ROTATE_COUNT"
  fi

  grep -Eq '^[[:space:]]*compress[[:space:]]*$' "$APP_LOGROTATE_FILE" \
    && ok "Phantom app logs are compressed" \
    || fail "Phantom app logs are not compressed"
}

check_nginx_logrotate() {
  if [ ! -f "$NGINX_LOGROTATE_FILE" ]; then
    fail "$NGINX_LOGROTATE_FILE is missing"
    return
  fi

  local rotate_count
  rotate_count="$(first_rotate_count "$NGINX_LOGROTATE_FILE")"
  if [ -z "$rotate_count" ]; then
    fail "nginx logrotate rotate count is missing"
  elif [ "$rotate_count" -le "$NGINX_LOG_ROTATE_COUNT" ]; then
    ok "nginx log retention is $rotate_count rotations"
  else
    fail "nginx log retention is $rotate_count rotations, expected <= $NGINX_LOG_ROTATE_COUNT"
  fi

  grep -Eq '^[[:space:]]*compress[[:space:]]*$' "$NGINX_LOGROTATE_FILE" \
    && ok "nginx logs are compressed" \
    || fail "nginx logs are not compressed"
}

check_turn_logging() {
  if [ ! -f "$TURN_CONF" ]; then
    warn "$TURN_CONF is missing; skip TURN logging check"
    return
  fi

  grep -Eq '^[[:space:]]*syslog[[:space:]]*$' "$TURN_CONF" \
    && ok "coturn logs through syslog/journal" \
    || fail "coturn syslog logging is not enabled"

  grep -Eq '^[[:space:]]*no-stdout-log[[:space:]]*$' "$TURN_CONF" \
    && ok "coturn stdout logging is disabled" \
    || fail "coturn stdout logging is not disabled"
}

echo "Checking Phantom production log retention..."
check_metadata_logs
check_journald_retention
check_app_logrotate
check_nginx_logrotate
check_turn_logging

if command -v journalctl >/dev/null 2>&1; then
  journalctl --disk-usage 2>/dev/null || true
fi

if [ "$failures" -gt 0 ]; then
  echo "log-retention check failed: $failures failure(s), $warnings warning(s)" >&2
  exit 1
fi

echo "log-retention check passed with $warnings warning(s)."
