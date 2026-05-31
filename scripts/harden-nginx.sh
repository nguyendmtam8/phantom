#!/bin/bash
# Idempotent nginx hardening for Phantom public file exposure risks.
# Run as root on the VPS after nginx is installed.
set -euo pipefail

SITE_PATH="${SITE_PATH:-/etc/nginx/sites-available/phantom}"
SNIPPET_PATH="${SNIPPET_PATH:-/etc/nginx/snippets/phantom-deny-sensitive.conf}"

if [ "$(id -u)" -ne 0 ]; then
  echo "This script must run as root" >&2
  exit 1
fi

if [ ! -f "$SITE_PATH" ]; then
  echo "nginx site config not found: $SITE_PATH" >&2
  exit 1
fi

mkdir -p "$(dirname "$SNIPPET_PATH")"
cat > "$SNIPPET_PATH" <<'NGINX'
# Phantom: never proxy or serve sensitive deploy artifacts.
location ~* (^|/)(\.env(\..*)?|dot-env(\..*)?|turnserver\.conf)$ {
    access_log off;
    log_not_found off;
    return 404;
}

location ~* (^|/)backups?(/|$) {
    access_log off;
    log_not_found off;
    return 404;
}

location ~* \.tar\.gz$ {
    access_log off;
    log_not_found off;
    return 404;
}

location ~* \.(sql|zip|tar|tgz|bak|dump)$ {
    access_log off;
    log_not_found off;
    return 404;
}
NGINX

if ! grep -q "phantom-deny-sensitive.conf" "$SITE_PATH"; then
  cp "$SITE_PATH" "$SITE_PATH.bak.$(date +%Y%m%d%H%M%S)"
  python3 - "$SITE_PATH" <<'PY'
import re
import sys
from pathlib import Path

path = Path(sys.argv[1])
include = "    include /etc/nginx/snippets/phantom-deny-sensitive.conf;\n"
lines = path.read_text().splitlines(True)
out = []
in_server = False
depth = 0
inserted = False

for line in lines:
    out.append(line)
    stripped = line.strip()

    if re.match(r"^server\s*\{", stripped):
        in_server = True
        depth = line.count("{") - line.count("}")
        inserted = False
        continue

    if not in_server:
        continue

    if not inserted and stripped.startswith("server_name "):
        out.append(include)
        inserted = True

    depth += line.count("{") - line.count("}")
    if depth <= 0:
        in_server = False

path.write_text("".join(out))
PY
fi

nginx -t
systemctl reload nginx

echo "nginx hardening applied: $SNIPPET_PATH"
