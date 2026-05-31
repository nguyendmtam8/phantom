#!/bin/bash
# ============================================================
# Phantom — coTURN Setup Script
# Installs coturn, generates TLS-enabled config wired to the
# same Let's Encrypt cert as the main domain.
#
# Usage:
#   TURN_REALM=phantomtg.app                  \
#   TURN_SHARED_SECRET="$(cat ../.env | grep TURN_SHARED_SECRET | cut -d= -f2)" \
#   TURN_CERT=/etc/letsencrypt/live/phantomtg.app/fullchain.pem               \
#   TURN_PKEY=/etc/letsencrypt/live/phantomtg.app/privkey.pem                 \
#   PUBLIC_IP="$(curl -s https://api.ipify.org)"                              \
#   bash scripts/setup-coturn.sh
# ============================================================
set -euo pipefail

: "${TURN_REALM:?TURN_REALM is required (e.g. phantomtg.app)}"
: "${TURN_SHARED_SECRET:?TURN_SHARED_SECRET is required (must match .env)}"
: "${PUBLIC_IP:?PUBLIC_IP is required (the VPS external IPv4)}"
TURN_CERT="${TURN_CERT:-/etc/letsencrypt/live/$TURN_REALM/fullchain.pem}"
TURN_PKEY="${TURN_PKEY:-/etc/letsencrypt/live/$TURN_REALM/privkey.pem}"
TURN_PORT="${TURN_PORT:-3478}"
TURNS_PORT="${TURNS_PORT:-5349}"
RELAY_MIN="${RELAY_MIN:-49152}"
RELAY_MAX="${RELAY_MAX:-65535}"

echo "🎯 coTURN setup"
echo "   realm:   $TURN_REALM"
echo "   ip:      $PUBLIC_IP"
echo "   ports:   turn=$TURN_PORT turns=$TURNS_PORT relay=$RELAY_MIN-$RELAY_MAX"

# 1. Install coturn
echo ""
echo "📦 Installing coturn..."
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq coturn

# 2. Enable the daemon
sed -i 's|^#TURNSERVER_ENABLED=.*|TURNSERVER_ENABLED=1|' /etc/default/coturn || true
grep -q '^TURNSERVER_ENABLED=1' /etc/default/coturn || echo 'TURNSERVER_ENABLED=1' >> /etc/default/coturn

# 3. Write turnserver.conf
echo ""
echo "📝 Writing /etc/turnserver.conf..."
cat > /etc/turnserver.conf <<TURNEOF
# === Phantom coTURN config ===
listening-port=$TURN_PORT
tls-listening-port=$TURNS_PORT

# This must be the VPS public IPv4 — clients use it as the relay address
external-ip=$PUBLIC_IP

# Realm + HMAC shared secret (must match TURN_SHARED_SECRET in .env)
realm=$TURN_REALM
use-auth-secret
static-auth-secret=$TURN_SHARED_SECRET

# TLS for TURNS (iOS / restrictive carriers)
cert=$TURN_CERT
pkey=$TURN_PKEY

# Modern TLS only
no-tlsv1
no-tlsv1_1
cipher-list="ECDHE+AESGCM:ECDHE+CHACHA20:DHE+AESGCM"

# Relay port range (must match UFW open range)
min-port=$RELAY_MIN
max-port=$RELAY_MAX

# Drop legacy / unsafe paths
no-stun
no-cli
no-loopback-peers
no-multicast-peers

# Don't act as an open proxy for arbitrary destinations
denied-peer-ip=0.0.0.0-0.255.255.255
denied-peer-ip=10.0.0.0-10.255.255.255
denied-peer-ip=100.64.0.0-100.127.255.255
denied-peer-ip=127.0.0.0-127.255.255.255
denied-peer-ip=169.254.0.0-169.254.255.255
denied-peer-ip=172.16.0.0-172.31.255.255
denied-peer-ip=192.0.0.0-192.0.0.255
denied-peer-ip=192.0.2.0-192.0.2.255
denied-peer-ip=192.88.99.0-192.88.99.255
denied-peer-ip=192.168.0.0-192.168.255.255
denied-peer-ip=198.18.0.0-198.19.255.255
denied-peer-ip=198.51.100.0-198.51.100.255
denied-peer-ip=203.0.113.0-203.0.113.255
denied-peer-ip=240.0.0.0-255.255.255.255

# Quota — protect from abuse
user-quota=12
total-quota=120

# Logs go to systemd journal
syslog
no-stdout-log
TURNEOF

if getent group turnserver >/dev/null 2>&1; then
  chown root:turnserver /etc/turnserver.conf
  chmod 640 /etc/turnserver.conf
else
  chown root:root /etc/turnserver.conf
  chmod 600 /etc/turnserver.conf
fi

# 4. Firewall — open ports
echo ""
echo "🔥 UFW rules..."
if command -v ufw >/dev/null 2>&1; then
  ufw allow ${TURN_PORT}/udp >/dev/null 2>&1 || true
  ufw allow ${TURN_PORT}/tcp >/dev/null 2>&1 || true
  ufw allow ${TURNS_PORT}/tcp >/dev/null 2>&1 || true
  ufw allow ${RELAY_MIN}:${RELAY_MAX}/udp >/dev/null 2>&1 || true
  ufw allow ${RELAY_MIN}:${RELAY_MAX}/tcp >/dev/null 2>&1 || true
  ufw reload >/dev/null 2>&1 || true
fi

# 5. Cert renewal hook: reload coturn after certbot renews
HOOK=/etc/letsencrypt/renewal-hooks/deploy/restart-coturn.sh
mkdir -p "$(dirname "$HOOK")"
cat > "$HOOK" <<'HOOKEOF'
#!/bin/sh
systemctl reload coturn 2>/dev/null || systemctl restart coturn
HOOKEOF
chmod +x "$HOOK"

# 6. Restart + verify
echo ""
echo "♻️  Restarting coturn..."
systemctl enable coturn >/dev/null 2>&1
systemctl restart coturn
sleep 2
if systemctl is-active --quiet coturn; then
  echo "✅ coturn is running"
  ss -tunlp 2>/dev/null | grep -E ':(3478|5349)\s' || true
else
  echo "❌ coturn failed to start. Recent logs:"
  journalctl -u coturn -n 30 --no-pager
  exit 1
fi

echo ""
echo "============================================"
echo "✅ TURN/TURNS server is up"
echo ""
echo "Make sure your app .env has matching values:"
echo "  TURN_SHARED_SECRET=<same as static-auth-secret>"
echo "  TURN_SERVER_HOST=$TURN_REALM       (or VPS IP)"
echo "  TURNS_SERVER_HOST=$TURN_REALM      (MUST be a domain for TURNS)"
echo "  TURN_PORT=$TURN_PORT"
echo "  TURNS_PORT=$TURNS_PORT"
echo "============================================"
