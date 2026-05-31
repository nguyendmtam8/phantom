# Phantom Secret Rotation Runbook

This runbook covers production secret rotation without exposing secret values in the repository, chat, deploy artifacts, or logs.

## Core Rules

- Rotate one secret class at a time unless there is an active compromise.
- Generate new secrets on the VPS or another trusted machine.
- Do not paste real secret values into Git, chat, tickets, screenshots, or shell history where avoidable.
- Keep `/opt/phantom/.env` owned by `phantom:phantom` and mode `600`.
- Keep `/etc/turnserver.conf` mode `600` or `640`; it contains `static-auth-secret`.
- Keep production `docker-compose.yml` mode `600` or `640` when it contains database passwords.
- After each rotation, run health checks before rotating the next secret.

## Generate Strong Values

Use one of these on the VPS:

```bash
openssl rand -base64 48
```

```bash
python3 - <<'PY'
import secrets
print(secrets.token_urlsafe(48))
PY
```

## Pre-Rotation Checklist

```bash
cd /opt/phantom
systemctl is-active phantom
curl -fsS http://localhost:3001/api/health
bash scripts/check-production-secrets.sh
bash scripts/check-production-nginx.sh
```

Confirm the maintenance window. Rotating `TURN_SHARED_SECRET` can interrupt active calls. Rotating `BOT_TOKEN` can interrupt bot polling until the service restarts with the new token.

## BOT_TOKEN

1. Generate or revoke the Telegram bot token through the Telegram bot management flow.
2. Update only `BOT_TOKEN` in `/opt/phantom/.env`.
3. Re-apply permissions:

```bash
chown phantom:phantom /opt/phantom/.env
chmod 600 /opt/phantom/.env
```

4. Restart and verify:

```bash
systemctl restart phantom
sleep 2
systemctl is-active phantom
curl -fsS http://localhost:3001/api/health
journalctl -u phantom -n 30 --no-pager
```

## TURN_SHARED_SECRET

`TURN_SHARED_SECRET` in `/opt/phantom/.env` must match `static-auth-secret` in `/etc/turnserver.conf`.

1. Generate a new strong value.
2. Update `TURN_SHARED_SECRET` in `/opt/phantom/.env`.
3. Update `static-auth-secret` in `/etc/turnserver.conf`.
4. Re-apply permissions:

```bash
chown phantom:phantom /opt/phantom/.env
chmod 600 /opt/phantom/.env

if getent group turnserver >/dev/null 2>&1; then
  chown root:turnserver /etc/turnserver.conf
  chmod 640 /etc/turnserver.conf
else
  chown root:root /etc/turnserver.conf
  chmod 600 /etc/turnserver.conf
fi
```

5. Restart and verify:

```bash
systemctl restart coturn
systemctl restart phantom
sleep 2
systemctl is-active coturn
systemctl is-active phantom
curl -fsS http://localhost:3001/api/health
```

6. Place a test call. If call setup fails, compare only the presence and timestamp of both files, not the secret values in logs or chat.

## DATABASE_URL

For fresh VPS installs, `scripts/setup-vps.sh` generates a random PostgreSQL password when `POSTGRES_PASSWORD` is not provided and stores the root-only setup hint at `/root/phantom-generated-db.env`.

Preferred automated path on the VPS:

```bash
cd /opt/phantom
bash scripts/rotate-postgres-password.sh
bash scripts/check-production-secrets.sh
curl -fsS http://localhost:3001/api/health
```

The script generates a strong password, changes the PostgreSQL role password, updates `/opt/phantom/.env`, updates production `docker-compose.yml` when present, restarts Phantom, and does not print the new secret.

Manual path:

1. Generate a new database password.
2. Rotate the PostgreSQL role password:

```bash
sudo -u postgres psql -c "ALTER USER phantom WITH PASSWORD '<new-password>';"
```

3. Update the password inside `DATABASE_URL` in `/opt/phantom/.env`.
4. Re-apply `.env` permissions.
5. Restart and verify:

```bash
systemctl restart phantom
sleep 2
curl -fsS http://localhost:3001/api/health
journalctl -u phantom -n 30 --no-pager
```

## REDIS_URL

Current production may use localhost Redis without an app-level password. If Redis AUTH is enabled later:

1. Configure the new Redis password.
2. Update `REDIS_URL` in `/opt/phantom/.env`.
3. Restart Redis and Phantom.
4. Verify `/api/health`.

Do not expose Redis publicly. Redis must stay bound to localhost or a private interface.

## Alert Webhook Secrets

Alert secrets live outside the project in `/etc/phantom-alert.env`.

Supported keys:

- `PHANTOM_ALERT_WEBHOOK_URL`
- `PHANTOM_ALERT_TELEGRAM_BOT_TOKEN`
- `PHANTOM_ALERT_TELEGRAM_CHAT_ID`

After changing alert secrets:

```bash
chmod 600 /etc/phantom-alert.env
cd /opt/phantom
bash scripts/install-nginx-smoke-timer.sh
/bin/bash scripts/notify-smoke-failure.sh phantom-nginx-smoke.service
```

## Post-Rotation Verification

Run after any secret rotation:

```bash
cd /opt/phantom
bash scripts/check-production-secrets.sh
bash scripts/check-production-nginx.sh
systemctl is-active phantom
curl -fsS http://localhost:3001/api/health
```

If `check-production-secrets.sh` reports a warning, decide whether it is an accepted production choice and document it in the incident or maintenance note. Any failure must be fixed before the rotation is considered complete.
