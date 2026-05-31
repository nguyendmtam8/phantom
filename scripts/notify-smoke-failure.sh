#!/bin/bash
# Notify an external channel when a Phantom production smoke-check unit fails.
# Secrets are intentionally not stored in the repository. Configure them through
# an EnvironmentFile such as /etc/phantom-alert.env.
set -u

FAILED_UNIT="${1:-${PHANTOM_ALERT_UNIT:-unknown}}"
SUBJECT="${PHANTOM_ALERT_SUBJECT:-Phantom production smoke check failed}"
LOG_LINES="${PHANTOM_ALERT_LOG_LINES:-30}"
LOG_BYTES="${PHANTOM_ALERT_LOG_BYTES:-3000}"
CURL_TIMEOUT="${PHANTOM_ALERT_CURL_TIMEOUT:-10}"

if ! command -v curl >/dev/null 2>&1; then
  echo "curl is required for alert delivery" >&2
  exit 0
fi

host="$(hostname -f 2>/dev/null || hostname 2>/dev/null || echo unknown-host)"
timestamp="$(date -u '+%Y-%m-%dT%H:%M:%SZ')"
status="$(systemctl show "$FAILED_UNIT" \
  --property=ActiveState,SubState,Result,ExecMainStatus,ExecMainCode \
  --no-pager 2>/dev/null || true)"
log_tail="$(journalctl -u "$FAILED_UNIT" -n "$LOG_LINES" --no-pager 2>/dev/null \
  | tr -d '\000-\010\013\014\016-\037' \
  | tail -c "$LOG_BYTES" || true)"

message="$SUBJECT

host: $host
unit: $FAILED_UNIT
time: $timestamp

systemd:
$status

recent log:
${log_tail:-journal unavailable}"

json_payload() {
  ALERT_MESSAGE="$message" python3 - <<'PY' 2>/dev/null
import json
import os

print(json.dumps({"text": os.environ["ALERT_MESSAGE"]}, ensure_ascii=False))
PY
}

send_webhook() {
  [ -n "${PHANTOM_ALERT_WEBHOOK_URL:-}" ] || return 2

  local payload
  payload="$(json_payload)"
  if [ -z "$payload" ]; then
    echo "python3 is required to build webhook JSON payload" >&2
    return 1
  fi

  curl -fsS --max-time "$CURL_TIMEOUT" \
    --config - \
    -H "Content-Type: application/json" \
    --data "$payload" >/dev/null <<CURLCONF
url = "$PHANTOM_ALERT_WEBHOOK_URL"
request = "POST"
CURLCONF
}

send_telegram() {
  [ -n "${PHANTOM_ALERT_TELEGRAM_BOT_TOKEN:-}" ] || return 2
  [ -n "${PHANTOM_ALERT_TELEGRAM_CHAT_ID:-}" ] || return 2

  local api_url="https://api.telegram.org/bot${PHANTOM_ALERT_TELEGRAM_BOT_TOKEN}/sendMessage"

  curl -fsS --max-time "$CURL_TIMEOUT" \
    --config - \
    --request POST \
    --data-urlencode "chat_id=$PHANTOM_ALERT_TELEGRAM_CHAT_ID" \
    --data-urlencode "text=$message" \
    --data-urlencode "disable_web_page_preview=true" >/dev/null <<CURLCONF
url = "$api_url"
CURLCONF
}

configured=0
delivered=0

send_webhook
case "$?" in
  0) configured=1; delivered=1; echo "webhook alert delivered for $FAILED_UNIT" ;;
  1) configured=1; echo "webhook alert delivery failed for $FAILED_UNIT" >&2 ;;
esac

send_telegram
case "$?" in
  0) configured=1; delivered=1; echo "telegram alert delivered for $FAILED_UNIT" ;;
  1) configured=1; echo "telegram alert delivery failed for $FAILED_UNIT" >&2 ;;
esac

if [ "$configured" -eq 0 ]; then
  echo "no alert destination configured; set PHANTOM_ALERT_WEBHOOK_URL or PHANTOM_ALERT_TELEGRAM_*"
elif [ "$delivered" -eq 0 ]; then
  echo "all configured alert deliveries failed for $FAILED_UNIT" >&2
fi

# Alert failures should not create cascading unit failures.
exit 0
