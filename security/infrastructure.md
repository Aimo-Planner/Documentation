# Server protection & monitoring

## Secrets
Production secrets live only in Cloudflare Worker Secrets — never committed to Git and never stored in any database:

| Secret | Purpose |
|---|---|
| `JWT_SECRET` | Signs 15-minute access tokens only (can be rotated freely without affecting stored data) |
| `PASSWORD_PEPPER` | Peppers PBKDF2-SHA256 password hashes (`pbkdf2p1`) |
| `EMAIL_HMAC_SECRET` | Keys deterministic HMAC-SHA256 lookups in `aimo-directory` (zero plaintext PII in directory) |
| `DATA_ENCRYPTION_KEY` | Keys email verification code HMACs, derives per-user AES-256-GCM keys for encrypted profile pictures in `aimo-profile` R2, and protects server-encrypted sync data |
| `RESEND_API_KEY` | Sends transactional account and security emails via Resend |

Hash formats are versioned (`pbkdf2p1`) so secrets can be rotated without locking users out.

## Web hardening
Public pages use a strict Content-Security-Policy and `X-Content-Type-Options: nosniff`. Default `*.workers.dev` and preview URLs are disabled (`api.getaimo.app` custom domain only).

## Monitoring & Capacity Alerts
- Cloudflare Workers Observability (logs and traces) and a `/health` uptime endpoint verifying `aimo-directory` and all regional shards.
- A daily cron job (`03:00 UTC`) purges expired codes/tokens/abandoned sign-ups across all databases and checks every database's storage size, alerting the operator by email at **75% capacity** so new numbered shards (`-02`, etc.) can be added manually without disrupting live traffic.
- Passwords, codes, and tokens are never logged.

## Incident response
1. **Contain.** Revoke affected sessions, rotate secrets, tighten WAF rules.
2. **Assess.** Inspect logs and database state, and restore with D1 Time Travel if integrity was affected.
3. **Notify.** If your data or credentials are affected, we force sign-out or a password reset and email you.
