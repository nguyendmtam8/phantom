#!/bin/bash
# ============================================================
# Phantom — VPS Setup Script
# Run as root on Ubuntu 24.04
# ============================================================
set -euo pipefail

echo "🔒 Phantom VPS Setup"
echo "===================="

PROJECT_DIR="/opt/phantom"
SERVICE_USER="phantom"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-}"
GENERATED_POSTGRES_PASSWORD=0

if [ -z "$POSTGRES_PASSWORD" ]; then
  POSTGRES_PASSWORD="$(openssl rand -base64 48 | tr '+/' '-_' | tr -d '=')"
  GENERATED_POSTGRES_PASSWORD=1
fi

# ── 1. System updates ───────────────────────────────────────
echo ""
echo "📦 Step 1: System packages..."
apt-get update -qq
apt-get install -y -qq nginx certbot python3-certbot-nginx ufw git curl openssl

# ── 2. Create service user ──────────────────────────────────
echo ""
echo "👤 Step 2: Service user..."
if ! id "$SERVICE_USER" &>/dev/null; then
  useradd -r -m -s /bin/bash "$SERVICE_USER"
  echo "  Created user: $SERVICE_USER"
else
  echo "  User $SERVICE_USER already exists"
fi

# ── 3. Project directory ────────────────────────────────────
echo ""
echo "📁 Step 3: Project directory..."
mkdir -p "$PROJECT_DIR"

# ── 4. Docker Compose (PostgreSQL + Redis) ──────────────────
echo ""
echo "🐳 Step 4: Docker Compose services..."

cat > "$PROJECT_DIR/docker-compose.yml" << DCEOF
services:
  postgres:
    image: postgres:17-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: phantom
      POSTGRES_PASSWORD: '$POSTGRES_PASSWORD'
      POSTGRES_DB: phantom
    ports:
      - "127.0.0.1:5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:alpine
    restart: unless-stopped
    command: >
      redis-server
      --save ""
      --appendonly no
      --maxmemory 512mb
      --maxmemory-policy allkeys-lru
      --loglevel warning
    ports:
      - "127.0.0.1:6379:6379"

volumes:
  pgdata:
DCEOF

chown root:root "$PROJECT_DIR/docker-compose.yml"
chmod 600 "$PROJECT_DIR/docker-compose.yml"

if [ "$GENERATED_POSTGRES_PASSWORD" = "1" ]; then
  cat > /root/phantom-generated-db.env <<EOF
POSTGRES_PASSWORD=$POSTGRES_PASSWORD
DATABASE_URL=postgresql://phantom:$POSTGRES_PASSWORD@localhost:5432/phantom
EOF
  chmod 600 /root/phantom-generated-db.env
  echo "  Generated PostgreSQL password saved to /root/phantom-generated-db.env"
fi

cd "$PROJECT_DIR"
docker compose pull -q
docker compose up -d
echo "  PostgreSQL + Redis running"

# ── 5. Firewall ─────────────────────────────────────────────
echo ""
echo "🔥 Step 5: Firewall..."
ufw --force reset > /dev/null 2>&1
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 80/tcp    # HTTP (for certbot)
ufw allow 443/tcp   # HTTPS
ufw allow 3478/udp  # TURN (future)
ufw allow 3478/tcp  # TURN (future)
ufw --force enable
echo "  UFW enabled: SSH, HTTP, HTTPS, TURN"

# ── 6. nginx reverse proxy ──────────────────────────────────
echo ""
echo "🌐 Step 6: nginx config..."

mkdir -p /etc/nginx/snippets
cat > /etc/nginx/snippets/phantom-deny-sensitive.conf << 'NGSNEOF'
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
NGSNEOF

cat > /etc/nginx/sites-available/phantom << 'NGEOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    include /etc/nginx/snippets/phantom-deny-sensitive.conf;

    # API and static
    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # WebSocket support
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
    }

    # Health check (no proxy)
    location /nginx-health {
        return 200 'ok';
        add_header Content-Type text/plain;
    }
}
NGEOF

# Remove default site
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/phantom /etc/nginx/sites-enabled/phantom

nginx -t && systemctl restart nginx
echo "  nginx configured and running"

# ── 7. systemd service ──────────────────────────────────────
echo ""
echo "⚙️ Step 7: systemd service..."

cat > /etc/systemd/system/phantom.service << SVCEOF
[Unit]
Description=Phantom Secure Messenger
After=network.target docker.service
Requires=docker.service

[Service]
Type=simple
User=$SERVICE_USER
Group=$SERVICE_USER
WorkingDirectory=$PROJECT_DIR
ExecStart=$(which node) dist/bot.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production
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
SVCEOF

systemctl daemon-reload
systemctl enable phantom
echo "  Service created and enabled"

# ── 8. tmpfs for ephemeral data ─────────────────────────────
echo ""
echo "💾 Step 8: tmpfs for ephemeral files..."
mkdir -p /mnt/phantom-ephemeral
if ! grep -q 'phantom-ephemeral' /etc/fstab; then
  echo "tmpfs /mnt/phantom-ephemeral tmpfs size=256M,mode=0700,uid=0,gid=0 0 0" >> /etc/fstab
  mount /mnt/phantom-ephemeral 2>/dev/null || mount -t tmpfs -o size=256M,mode=0700 tmpfs /mnt/phantom-ephemeral
fi
echo "  tmpfs mounted at /mnt/phantom-ephemeral"

# ── 9. Log rotation ─────────────────────────────────────────
echo ""
echo "📝 Step 9: Log rotation..."

if [ -f "$SCRIPT_DIR/harden-log-retention.sh" ]; then
  PROJECT_DIR="$PROJECT_DIR" bash "$SCRIPT_DIR/harden-log-retention.sh"
else
  mkdir -p /etc/systemd/journald.conf.d
  cat > /etc/systemd/journald.conf.d/phantom-retention.conf << 'JREOF'
[Journal]
SystemMaxUse=100M
RuntimeMaxUse=50M
MaxRetentionSec=1day
Compress=yes
JREOF
  systemctl restart systemd-journald

  cat > /etc/logrotate.d/phantom << 'LREOF'
/opt/phantom/*.log {
    hourly
    rotate 24
    compress
    missingok
    notifempty
    copytruncate
}
LREOF
fi
echo "  Log retention configured"

# ── Done ─────────────────────────────────────────────────────
echo ""
echo "============================================"
echo "✅ Phantom VPS setup complete!"
echo ""
echo "Next steps:"
echo "  1. Upload project files to $PROJECT_DIR"
echo "  2. Run: cd $PROJECT_DIR && npm install --production"
echo "  3. Run: npm run build"
echo "  4. Run: systemctl start phantom"
echo "  5. When domain is ready: certbot --nginx -d yourdomain.com"
echo ""
echo "Services:"
echo "  PostgreSQL: localhost:5432"
echo "  Redis:      localhost:6379 (NO persistence!)"
echo "  nginx:      :80 → :3001"
echo "  App:        :3001 (after deploy)"
echo "============================================"
