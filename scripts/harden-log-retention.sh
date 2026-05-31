#!/bin/bash
# Idempotent log-retention hardening for Phantom production.
# Run as root on the VPS. This script does not print application logs or
# secret values.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
JOURNAL_MAX_RETENTION_SEC="${JOURNAL_MAX_RETENTION_SEC:-1day}"
JOURNAL_SYSTEM_MAX_USE="${JOURNAL_SYSTEM_MAX_USE:-100M}"
JOURNAL_RUNTIME_MAX_USE="${JOURNAL_RUNTIME_MAX_USE:-50M}"
APP_LOG_ROTATE_COUNT="${APP_LOG_ROTATE_COUNT:-24}"
NGINX_LOG_ROTATE_COUNT="${NGINX_LOG_ROTATE_COUNT:-3}"
JOURNAL_DROPIN_DIR="${JOURNAL_DROPIN_DIR:-/etc/systemd/journald.conf.d}"
JOURNAL_DROPIN="${JOURNAL_DROPIN:-$JOURNAL_DROPIN_DIR/phantom-retention.conf}"
APP_LOGROTATE_FILE="${APP_LOGROTATE_FILE:-/etc/logrotate.d/phantom}"
NGINX_LOGROTATE_FILE="${NGINX_LOGROTATE_FILE:-/etc/logrotate.d/nginx}"

require_root() {
  if [ "$(id -u)" -ne 0 ]; then
    echo "This script must run as root" >&2
    exit 1
  fi
}

require_integer() {
  local name="$1"
  local value="$2"
  case "$value" in
    ""|*[!0-9]*)
      echo "$name must be a positive integer" >&2
      exit 1
      ;;
  esac

  if [ "$value" -le 0 ]; then
    echo "$name must be a positive integer" >&2
    exit 1
  fi
}

configure_journald() {
  mkdir -p "$JOURNAL_DROPIN_DIR"
  cat > "$JOURNAL_DROPIN" <<EOF
[Journal]
SystemMaxUse=$JOURNAL_SYSTEM_MAX_USE
RuntimeMaxUse=$JOURNAL_RUNTIME_MAX_USE
MaxRetentionSec=$JOURNAL_MAX_RETENTION_SEC
Compress=yes
EOF
  chmod 644 "$JOURNAL_DROPIN"

  if command -v systemctl >/dev/null 2>&1; then
    systemctl restart systemd-journald
  fi

  echo "ok   journald retention configured"
}

configure_app_logrotate() {
  cat > "$APP_LOGROTATE_FILE" <<EOF
$PROJECT_DIR/*.log {
    hourly
    rotate $APP_LOG_ROTATE_COUNT
    compress
    missingok
    notifempty
    copytruncate
}
EOF
  chmod 644 "$APP_LOGROTATE_FILE"
  echo "ok   Phantom app logrotate configured"
}

configure_nginx_logrotate() {
  if [ -f "$NGINX_LOGROTATE_FILE" ]; then
    cp -n "$NGINX_LOGROTATE_FILE" "$NGINX_LOGROTATE_FILE.phantom.bak" 2>/dev/null || true

    if grep -Eq '^[[:space:]]*rotate[[:space:]]+[0-9]+' "$NGINX_LOGROTATE_FILE"; then
      sed -i -E "s/^[[:space:]]*rotate[[:space:]]+[0-9]+/    rotate $NGINX_LOG_ROTATE_COUNT/" "$NGINX_LOGROTATE_FILE"
    else
      sed -i "/^[[:space:]]*daily[[:space:]]*$/a\\    rotate $NGINX_LOG_ROTATE_COUNT" "$NGINX_LOGROTATE_FILE"
    fi
  else
    cat > "$NGINX_LOGROTATE_FILE" <<EOF
/var/log/nginx/*.log {
    daily
    rotate $NGINX_LOG_ROTATE_COUNT
    missingok
    notifempty
    compress
    delaycompress
    sharedscripts
    postrotate
        [ -s /run/nginx.pid ] && kill -USR1 \$(cat /run/nginx.pid)
    endscript
}
EOF
  fi

  chmod 644 "$NGINX_LOGROTATE_FILE"
  echo "ok   nginx logrotate retention configured"
}

require_root
require_integer "APP_LOG_ROTATE_COUNT" "$APP_LOG_ROTATE_COUNT"
require_integer "NGINX_LOG_ROTATE_COUNT" "$NGINX_LOG_ROTATE_COUNT"

echo "Applying Phantom log-retention hardening..."
configure_journald
configure_app_logrotate
configure_nginx_logrotate
echo "Log-retention hardening complete."
