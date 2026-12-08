# Server protection & monitoring

## Secrets
Production secrets (`JWT_SECRET`, `RESEND_API_KEY`, `PASSWORD_PEPPER`) live only in Cloudflare Worker Secrets. They are never committed to Git and never stored in the database. Hash and encryption formats are versioned so secrets can be rotated without locking users out.

## Web hardening
Public pages use a strict Content-Security-Policy and `X-Content-Type-Options: nosniff`. Preview URLs are disabled.

## Monitoring
Cloudflare Workers Observability and a `/health` uptime endpoint. Passwords, codes and tokens are never logged.

## Incident response
1. **Contain.** Revoke affected sessions, rotate secrets, tighten WAF rules.
2. **Assess.** Inspect logs and database state, and restore with D1 Time Travel if integrity was affected.
3. **Notify.** If your data or credentials are affected, we force sign-out or a password reset and email you.
