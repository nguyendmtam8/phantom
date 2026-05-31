#!/bin/bash
# Install a systemd timer that runs the Phantom production nginx smoke check.
# Run as root on the VPS after scripts/check-production-nginx.sh is deployed.
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/opt/phantom}"
SERVICE_USER="${SERVICE_USER:-phantom}"
UNIT_NAME="${UNIT_NAME:-phantom-nginx-smoke}"
ALERT_UNIT_NAME="${ALERT_UNIT_NAME:-${UNIT_NAME}-alert}"
ALERT_ENV_FILE="${ALERT_ENV_FILE:-/etc/phantom-alert.env}"
ENABLE_ALERT="${ENABLE_ALERT:-1}"
ON_CALENDAR="${ON_CALENDAR:-*-*-* 04:17:00}"
RANDOMIZED_DELAY_SEC="${RANDOMIZED_DELAY_SEC:-15m}"
ENABLE_TIMER="${ENABLE_TIMER:-1}"
RUN_NOW="${RUN_NOW:-1}"

SERVICE_PATH="/etc/systemd/system/${UNIT_NAME}.service"
TIMER_PATH="/etc/systemd/system/${UNIT_NAME}.timer"
ALERT_SERVICE_PATH="/etc/systemd/system/${ALERT_UNIT_NAME}@.service"
CHECK_SCRIPT="$PROJECT_DIR/scripts/check-production-nginx.sh"
ALERT_SCRIPT="$PROJECT_DIR/scripts/notify-smoke-failure.sh"

if [ "$(id -u)" -ne 0 ]; then
  echo "This script must run as root" >&2
  exit 1
fi

if [ ! -f "$CHECK_SCRIPT" ]; then
  echo "Smoke check script is missing: $CHECK_SCRIPT" >&2
  exit 1
fi

if [ "$ENABLE_ALERT" = "1" ] && [ ! -f "$ALERT_SCRIPT" ]; then
  echo "Alert script is missing: $ALERT_SCRIPT" >&2
  exit 1
fi

if ! id "$SERVICE_USER" >/dev/null 2>&1; then
  echo "Service user not found: $SERVICE_USER" >&2
  exit 1
fi

# The smoke service runs as the unprivileged Phantom user. Deploy syncs from
# Windows can leave scripts/ as 0700 root:root, so make only this public script
# path readable/traversable without relaxing secrets such as .env.
chmod 755 "$PROJECT_DIR/scripts"
chmod 644 "$CHECK_SCRIPT"
if [ -f "$ALERT_SCRIPT" ]; then
  chmod 644 "$ALERT_SCRIPT"
fi

on_failure_line=""
if [ "$ENABLE_ALERT" = "1" ]; then
  on_failure_line="OnFailure=${ALERT_UNIT_NAME}@%n.service"
fi

cat > "$SERVICE_PATH" <<EOF
[Unit]
Description=Phantom production nginx smoke check
Wants=network-online.target
After=network-online.target nginx.service phantom.service
$on_failure_line

[Service]
Type=oneshot
User=$SERVICE_USER
Group=$SERVICE_USER
WorkingDirectory=$PROJECT_DIR
ExecStart=/bin/bash $CHECK_SCRIPT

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
EOF

cat > "$TIMER_PATH" <<EOF
[Unit]
Description=Run Phantom production nginx smoke check on a schedule

[Timer]
OnCalendar=$ON_CALENDAR
Persistent=true
RandomizedDelaySec=$RANDOMIZED_DELAY_SEC
Unit=$UNIT_NAME.service

[Install]
WantedBy=timers.target
EOF

if [ "$ENABLE_ALERT" = "1" ]; then
  cat > "$ALERT_SERVICE_PATH" <<EOF
[Unit]
Description=Phantom alert for failed unit %i
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
User=$SERVICE_USER
Group=$SERVICE_USER
WorkingDirectory=$PROJECT_DIR
Environment="PHANTOM_ALERT_SUBJECT=Phantom production nginx smoke check failed"
Environment=PHANTOM_ALERT_UNIT=%i
EnvironmentFile=-$ALERT_ENV_FILE
ExecStart=/bin/bash $ALERT_SCRIPT %i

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
EOF
else
  rm -f "$ALERT_SERVICE_PATH"
fi

systemctl daemon-reload

if [ "$ENABLE_TIMER" = "1" ]; then
  systemctl enable --now "$UNIT_NAME.timer" >/dev/null
fi

if [ "$RUN_NOW" = "1" ]; then
  systemctl start "$UNIT_NAME.service"
fi

echo "Installed $UNIT_NAME.timer"
echo "  schedule: $ON_CALENDAR (+ randomized delay $RANDOMIZED_DELAY_SEC)"
echo "  service:  $SERVICE_PATH"
echo "  timer:    $TIMER_PATH"
if [ "$ENABLE_ALERT" = "1" ]; then
  echo "  alert:    $ALERT_SERVICE_PATH"
  echo "  env:      $ALERT_ENV_FILE (optional)"
fi
echo "  logs:     journalctl -u $UNIT_NAME.service -n 50 --no-pager"
