#!/bin/bash
# Production smoke check for Phantom nginx sensitive-path deny rules.
# Run on the VPS after nginx, certbot, proxy, or deploy changes.
set -euo pipefail

DOMAIN="${DOMAIN:-phantomtg.app}"
RESOLVE_IP="${RESOLVE_IP:-127.0.0.1}"
HTTPS_PORT="${HTTPS_PORT:-8443}"
HTTP_PORT="${HTTP_PORT:-80}"
HEALTH_PATH="${HEALTH_PATH:-/api/health}"
CURL_TIMEOUT="${CURL_TIMEOUT:-10}"
EXPECTED_DENY_CODE="${EXPECTED_DENY_CODE:-404}"
EXPECTED_HTTPS_HEALTH_CODE="${EXPECTED_HTTPS_HEALTH_CODE:-200}"
EXPECTED_HTTP_HEALTH_CODE="${EXPECTED_HTTP_HEALTH_CODE:-301}"
CHECK_HTTP="${CHECK_HTTP:-1}"
CURL_INSECURE="${CURL_INSECURE:-1}"

if ! command -v curl >/dev/null 2>&1; then
  echo "curl is required" >&2
  exit 1
fi

denied_paths=(
  "/.env"
  "/.env.example"
  "/.env.production"
  "/dot-env"
  "/turnserver.conf"
  "/backups/test.sql"
  "/backup/test.sql"
  "/phantom-deploy.tar.gz"
  "/dump.sql"
  "/database.dump"
  "/archive.zip"
  "/bundle.tgz"
  "/snapshot.bak"
)

failures=0

build_url() {
  local scheme="$1"
  local port="$2"
  local path="$3"

  if { [ "$scheme" = "https" ] && [ "$port" = "443" ]; } || { [ "$scheme" = "http" ] && [ "$port" = "80" ]; }; then
    printf "%s://%s%s" "$scheme" "$DOMAIN" "$path"
  else
    printf "%s://%s:%s%s" "$scheme" "$DOMAIN" "$port" "$path"
  fi
}

check_code() {
  local scheme="$1"
  local port="$2"
  local path="$3"
  local expected="$4"
  local url
  local code
  local curl_args=()

  url="$(build_url "$scheme" "$port" "$path")"

  if [ "$scheme" = "https" ] && [ "$CURL_INSECURE" = "1" ]; then
    curl_args+=("-k")
  fi

  code="$(
    curl "${curl_args[@]}" -sS -o /dev/null -w "%{http_code}" \
      --max-time "$CURL_TIMEOUT" \
      --resolve "$DOMAIN:$port:$RESOLVE_IP" \
      "$url" 2>/dev/null || true
  )"

  if [ "$code" = "$expected" ]; then
    printf "ok   %s %s -> %s\n" "$scheme" "$path" "$code"
  else
    printf "fail %s %s -> %s, expected %s\n" "$scheme" "$path" "${code:-curl_error}" "$expected" >&2
    failures=$((failures + 1))
  fi
}

echo "Checking Phantom nginx sensitive-path deny rules for $DOMAIN..."

for path in "${denied_paths[@]}"; do
  check_code "https" "$HTTPS_PORT" "$path" "$EXPECTED_DENY_CODE"
done

check_code "https" "$HTTPS_PORT" "$HEALTH_PATH" "$EXPECTED_HTTPS_HEALTH_CODE"

if [ "$CHECK_HTTP" = "1" ]; then
  for path in "${denied_paths[@]}"; do
    check_code "http" "$HTTP_PORT" "$path" "$EXPECTED_DENY_CODE"
  done

  check_code "http" "$HTTP_PORT" "$HEALTH_PATH" "$EXPECTED_HTTP_HEALTH_CODE"
fi

if [ "$failures" -gt 0 ]; then
  echo "nginx production smoke check failed: $failures failure(s)" >&2
  exit 1
fi

echo "nginx production smoke check passed."
