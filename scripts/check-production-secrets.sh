#!/bin/bash
# Production secret hygiene smoke check for Phantom.
# It verifies presence/permissions and common unsafe defaults without printing
# secret values. Run as root on the VPS.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
SERVICE_USER="${SERVICE_USER:-phantom}"
ENV_FILE="${ENV_FILE:-$PROJECT_DIR/.env}"
TURN_CONF="${TURN_CONF:-/etc/turnserver.conf}"
COMPOSE_FILE="${COMPOSE_FILE:-$PROJECT_DIR/docker-compose.yml}"
CHECK_TURN_CONF="${CHECK_TURN_CONF:-1}"
CHECK_COMPOSE_FILE="${CHECK_COMPOSE_FILE:-1}"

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

file_mode() {
  stat -c "%a" "$1"
}

file_owner_group() {
  stat -c "%U:%G" "$1"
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

has_env_key() {
  env_value "$1" >/dev/null 2>&1
}

check_env_permissions() {
  if [ ! -f "$ENV_FILE" ]; then
    fail "$ENV_FILE is missing"
    return
  fi

  local owner_group
  local mode
  owner_group="$(file_owner_group "$ENV_FILE")"
  mode="$(file_mode "$ENV_FILE")"

  if [ "$owner_group" = "$SERVICE_USER:$SERVICE_USER" ]; then
    ok "$ENV_FILE owner is $owner_group"
  else
    fail "$ENV_FILE owner is $owner_group, expected $SERVICE_USER:$SERVICE_USER"
  fi

  if [ "$mode" = "600" ]; then
    ok "$ENV_FILE mode is 600"
  else
    fail "$ENV_FILE mode is $mode, expected 600"
  fi
}

check_required_secret() {
  local key="$1"
  local min_len="$2"
  local value

  if ! value="$(env_value "$key" 2>/dev/null)"; then
    fail "$key is missing from $ENV_FILE"
    return
  fi

  if [ "${#value}" -lt "$min_len" ]; then
    fail "$key is shorter than $min_len characters"
    return
  fi

  case "$value" in
    changeme|change-me|replace-me|example|example-*|placeholder|TODO|test|secret)
      fail "$key uses an obvious placeholder"
      return
      ;;
  esac

  ok "$key is present"
}

check_env_values() {
  check_required_secret "BOT_TOKEN" 30
  check_required_secret "TURN_SHARED_SECRET" 32

  local turn_secret
  turn_secret="$(env_value "TURN_SHARED_SECRET" 2>/dev/null || true)"
  if [ "$turn_secret" = "dev-insecure-turn-secret-change-me" ]; then
    fail "TURN_SHARED_SECRET uses the development default"
  fi

  local database_url
  database_url="$(env_value "DATABASE_URL" 2>/dev/null || true)"
  if [ -z "$database_url" ]; then
    fail "DATABASE_URL is missing; production would fall back to an unsafe default"
  elif printf '%s' "$database_url" | grep -q 'phantom_secret'; then
    fail "DATABASE_URL appears to use the setup placeholder password"
  else
    ok "DATABASE_URL is present"
  fi

  if has_env_key "REDIS_URL"; then
    ok "REDIS_URL is present"
  else
    warn "REDIS_URL is absent; app will use redis://localhost:6379"
  fi

  local metadata_logs
  metadata_logs="$(env_value "PHANTOM_METADATA_LOGS" 2>/dev/null || true)"
  if printf '%s' "$metadata_logs" | grep -Eiq '^(1|true|yes)$'; then
    fail "PHANTOM_METADATA_LOGS is enabled"
  else
    ok "PHANTOM_METADATA_LOGS is disabled"
  fi
}

check_turn_conf() {
  if [ "$CHECK_TURN_CONF" != "1" ]; then
    return
  fi

  if [ ! -f "$TURN_CONF" ]; then
    warn "$TURN_CONF is missing; skip coturn secret checks"
    return
  fi

  local mode
  local owner_group
  mode="$(file_mode "$TURN_CONF")"
  owner_group="$(file_owner_group "$TURN_CONF")"

  case "$mode" in
    600|640)
      ok "$TURN_CONF mode is $mode"
      ;;
    *)
      fail "$TURN_CONF mode is $mode, expected 600 or 640"
      ;;
  esac

  case "$owner_group" in
    root:root|root:turnserver)
      ok "$TURN_CONF owner is $owner_group"
      ;;
    *)
      warn "$TURN_CONF owner is $owner_group, expected root:root or root:turnserver"
      ;;
  esac

  if grep -q '^static-auth-secret=' "$TURN_CONF"; then
    ok "$TURN_CONF contains static-auth-secret"
  else
    warn "$TURN_CONF has no static-auth-secret"
  fi
}

check_compose_file() {
  if [ "$CHECK_COMPOSE_FILE" != "1" ]; then
    return
  fi

  if [ ! -f "$COMPOSE_FILE" ]; then
    warn "$COMPOSE_FILE is missing; skip docker compose secret checks"
    return
  fi

  local mode
  local owner_group
  mode="$(file_mode "$COMPOSE_FILE")"
  owner_group="$(file_owner_group "$COMPOSE_FILE")"

  case "$mode" in
    600|640)
      ok "$COMPOSE_FILE mode is $mode"
      ;;
    *)
      fail "$COMPOSE_FILE mode is $mode, expected 600 or 640"
      ;;
  esac

  if [ "$owner_group" = "root:root" ]; then
    ok "$COMPOSE_FILE owner is root:root"
  else
    warn "$COMPOSE_FILE owner is $owner_group, expected root:root"
  fi

  if grep -q 'POSTGRES_PASSWORD:' "$COMPOSE_FILE"; then
    ok "$COMPOSE_FILE contains POSTGRES_PASSWORD"
  else
    warn "$COMPOSE_FILE has no POSTGRES_PASSWORD entry"
  fi

  if grep -q 'phantom_secret' "$COMPOSE_FILE"; then
    fail "$COMPOSE_FILE still contains the setup placeholder password"
  fi
}

echo "Checking Phantom production secret hygiene..."
check_env_permissions
check_env_values
check_turn_conf
check_compose_file

if [ "$failures" -gt 0 ]; then
  echo "production secret check failed: $failures failure(s), $warnings warning(s)" >&2
  exit 1
fi

echo "production secret check passed with $warnings warning(s)."
