#!/bin/bash
# Idempotent production hardening for the Phantom VPS.
# Run as root on the server after files are deployed and built.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
SERVICE_NAME="${SERVICE_NAME:-phantom}"
SERVICE_USER="${SERVICE_USER:-phantom}"
RUNTIME_DIR="${RUNTIME_DIR:-/opt/phantom-runtime}"
UNIT_PATH="/etc/systemd/system/${SERVICE_NAME}.service"

if [ "$(id -u)" -ne 0 ]; then
  echo "This script must run as root" >&2
  exit 1
fi

if [ ! -d "$PROJECT_DIR" ]; then
  echo "Project directory not found: $PROJECT_DIR" >&2
  exit 1
fi

if ! id "$SERVICE_USER" >/dev/null 2>&1; then
  useradd --system --create-home --home-dir "/var/lib/$SERVICE_USER" --shell /usr/sbin/nologin "$SERVICE_USER"
fi

if [ -f "$PROJECT_DIR/.env" ]; then
  chown "$SERVICE_USER:$SERVICE_USER" "$PROJECT_DIR/.env"
  chmod 600 "$PROJECT_DIR/.env"
else
  echo "Warning: $PROJECT_DIR/.env is missing; service will fail until it exists" >&2
fi

if [ -f /etc/turnserver.conf ]; then
  if getent group turnserver >/dev/null 2>&1; then
    chown root:turnserver /etc/turnserver.conf
    chmod 640 /etc/turnserver.conf
  else
    chown root:root /etc/turnserver.conf
    chmod 600 /etc/turnserver.conf
  fi
fi

# Keep deployed code readable but not writable by group/world. The service user
# only needs read access to code/assets; secrets stay readable only by itself.
find "$PROJECT_DIR" -type d -exec chmod go-w {} +
find "$PROJECT_DIR" -type f -exec chmod go-w {} +

for runtime_path in "$PROJECT_DIR/dist" "$PROJECT_DIR/static"; do
  if [ -e "$runtime_path" ]; then
    chown -R "$SERVICE_USER:$SERVICE_USER" "$runtime_path"
    find "$runtime_path" -type d -exec chmod 755 {} +
    find "$runtime_path" -type f -exec chmod 644 {} +
  fi
done

NODE_BIN="${NODE_BIN:-$(command -v node || true)}"
if [ -z "$NODE_BIN" ] && [ -x /root/.hermes/node/bin/node ]; then
  NODE_BIN="/root/.hermes/node/bin/node"
fi
if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "Node runtime not found. Set NODE_BIN=/path/to/node and rerun." >&2
  exit 1
fi

SERVICE_NODE="$NODE_BIN"
if [[ "$NODE_BIN" == /root/* ]]; then
  mkdir -p "$RUNTIME_DIR"
  cp -f "$NODE_BIN" "$RUNTIME_DIR/node"
  chown root:root "$RUNTIME_DIR/node"
  chmod 755 "$RUNTIME_DIR/node"
  SERVICE_NODE="$RUNTIME_DIR/node"
fi

cat > "$UNIT_PATH" <<EOF
[Unit]
Description=Phantom Secure Messenger
After=network.target docker.service
Requires=docker.service

[Service]
Type=simple
User=$SERVICE_USER
Group=$SERVICE_USER
WorkingDirectory=$PROJECT_DIR
Environment=NODE_ENV=production
ExecStart=$SERVICE_NODE dist/bot.js
Restart=always
RestartSec=5
UMask=0077

NoNewPrivileges=true
PrivateTmp=true
PrivateDevices=true
ProtectSystem=strict
ProtectHome=true
ProtectKernelTunables=true
ProtectKernelModules=true
ProtectControlGroups=true
RestrictSUIDSGID=true
LockPersonality=true
CapabilityBoundingSet=
AmbientCapabilities=
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
ReadOnlyPaths=$PROJECT_DIR
ReadWritePaths=/tmp

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable "$SERVICE_NAME" >/dev/null

if [ -f "$PROJECT_DIR/scripts/harden-log-retention.sh" ]; then
  PROJECT_DIR="$PROJECT_DIR" bash "$PROJECT_DIR/scripts/harden-log-retention.sh"
fi

echo "Hardened $SERVICE_NAME:"
echo "  user: $SERVICE_USER"
echo "  node: $SERVICE_NODE"
echo "  env:  $PROJECT_DIR/.env (600, $SERVICE_USER:$SERVICE_USER when present)"
echo "Restart with: systemctl restart $SERVICE_NAME"
