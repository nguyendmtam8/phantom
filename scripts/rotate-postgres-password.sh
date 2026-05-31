#!/bin/bash
# Rotate Phantom PostgreSQL password without printing the new secret.
# Run as root on the VPS.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
SERVICE_USER="${SERVICE_USER:-phantom}"
ENV_FILE="${ENV_FILE:-$PROJECT_DIR/.env}"
COMPOSE_FILE="${COMPOSE_FILE:-$PROJECT_DIR/docker-compose.yml}"
POSTGRES_CONTAINER="${POSTGRES_CONTAINER:-dev-postgres-1}"
DB_USER="${DB_USER:-phantom}"
DB_NAME="${DB_NAME:-phantom}"
RESTART_PHANTOM="${RESTART_PHANTOM:-1}"

if [ "$(id -u)" -ne 0 ]; then
  echo "This script must run as root" >&2
  exit 1
fi

if [ ! -f "$ENV_FILE" ]; then
  echo "Missing env file: $ENV_FILE" >&2
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "docker is required" >&2
  exit 1
fi

if ! docker ps --format '{{.Names}}' | grep -Fxq "$POSTGRES_CONTAINER"; then
  echo "PostgreSQL container is not running: $POSTGRES_CONTAINER" >&2
  exit 1
fi

if [ -n "${NEW_DATABASE_PASSWORD:-}" ]; then
  new_password="$NEW_DATABASE_PASSWORD"
else
  new_password="$(python3 - <<'PY'
import secrets
print(secrets.token_urlsafe(48))
PY
)"
fi

if [ "${#new_password}" -lt 32 ]; then
  echo "Generated/provided database password is too short" >&2
  exit 1
fi

echo "Rotating PostgreSQL password for database user $DB_USER..."

docker exec -i "$POSTGRES_CONTAINER" \
  psql -v ON_ERROR_STOP=1 \
    -v db_user="$DB_USER" \
    -v db_password="$new_password" \
    -U "$DB_USER" \
    -d "$DB_NAME" >/dev/null <<'SQL'
ALTER USER :"db_user" WITH PASSWORD :'db_password';
SQL

NEW_DATABASE_PASSWORD="$new_password" \
PROJECT_DIR="$PROJECT_DIR" \
ENV_FILE="$ENV_FILE" \
COMPOSE_FILE="$COMPOSE_FILE" \
DB_USER="$DB_USER" \
DB_NAME="$DB_NAME" \
python3 - <<'PY'
import os
import re
from pathlib import Path
from urllib.parse import quote, urlsplit, urlunsplit

password = os.environ["NEW_DATABASE_PASSWORD"]
env_file = Path(os.environ["ENV_FILE"])
compose_file = Path(os.environ["COMPOSE_FILE"])
db_user = os.environ["DB_USER"]
db_name = os.environ["DB_NAME"]

def strip_quotes(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
        return value[1:-1]
    return value

env_text = env_file.read_text(encoding="utf-8")
match = re.search(r"(?m)^DATABASE_URL=(.*)$", env_text)
old_url = strip_quotes(match.group(1)) if match else f"postgresql://{db_user}@localhost:5432/{db_name}"

parts = urlsplit(old_url)
scheme = parts.scheme or "postgresql"
username = parts.username or db_user
hostname = parts.hostname or "localhost"
port = f":{parts.port}" if parts.port else ""
path = parts.path or f"/{db_name}"
netloc = f"{quote(username, safe='')}:{quote(password, safe='')}@{hostname}{port}"
new_url = urlunsplit((scheme, netloc, path, parts.query, parts.fragment))

new_line = f"DATABASE_URL={new_url}"
if match:
    env_text = re.sub(r"(?m)^DATABASE_URL=.*$", new_line, env_text, count=1)
else:
    if env_text and not env_text.endswith("\n"):
        env_text += "\n"
    env_text += new_line + "\n"
env_file.write_text(env_text, encoding="utf-8")

if compose_file.exists():
    compose_text = compose_file.read_text(encoding="utf-8")
    yaml_password = password.replace("'", "''")
    compose_text = re.sub(
        r"(?m)^(\s*POSTGRES_PASSWORD:\s*).*$",
        rf"\1'{yaml_password}'",
        compose_text,
        count=1,
    )
    compose_file.write_text(compose_text, encoding="utf-8")
PY

chown "$SERVICE_USER:$SERVICE_USER" "$ENV_FILE"
chmod 600 "$ENV_FILE"

if [ -f "$COMPOSE_FILE" ]; then
  chown root:root "$COMPOSE_FILE"
  chmod 600 "$COMPOSE_FILE"
fi

if [ "$RESTART_PHANTOM" = "1" ]; then
  systemctl restart phantom
fi

echo "PostgreSQL password rotation complete. Secret value was not printed."
