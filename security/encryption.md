# Encryption

## How data is protected
Aimo uses **server-managed encryption** alongside TLS in transit and AES-256 at rest so that Google Sign-In, Passkeys, and password resets work seamlessly without requiring a separate recovery passphrase.

- **Account data** (email, name, sign-in records) is protected by TLS in transit and Cloudflare AES-256 at rest inside your chosen regional database (`EU`, `US`, or `Global`).
- **Routing directory (`aimo-directory`)** stores **no plaintext PII** — emails and Google IDs are stored only as keyed HMAC-SHA256 digests (`EMAIL_HMAC_SECRET`).
- **Synced content (Structure Cloud, upcoming):** Task and routine content synced to your regional database will be stored encrypted at rest using dedicated server-managed keys (`DATA_ENCRYPTION_KEY`) separated from `JWT_SECRET`, and never exposed in logs or admin views. **Not described as end-to-end encrypted.**
- **Attachments:** Kept local-only on your device in v1.

## In transit
All traffic between the Aimo Android app, Cloudflare Workers, Resend, and Google sign-in endpoints uses **TLS (HTTPS)**.

## At rest
Cloudflare D1 encrypts stored data with **AES-256**, managed by Cloudflare.

## Extra protection for credentials
| Item | Protection |
|---|---|
| Passwords | NFC-normalized, keyed with `PASSWORD_PEPPER` (HMAC-SHA256), hashed with PBKDF2-SHA256 (100,000 iterations) and a unique 16-byte salt |
| Refresh tokens | Shard-prefixed (`v1.<shard>.<random>`), only the SHA-256 hash is stored |
| Authenticator (TOTP) secrets | Encrypted with AES-256-GCM (`v2`) using `DATA_ENCRYPTION_KEY` |
| Email codes, recovery codes | Stored only as keyed HMAC-SHA256 hashes (`DATA_ENCRYPTION_KEY`) |
| Directory lookups & rate limits | Stored only as keyed HMAC-SHA256 hashes (`EMAIL_HMAC_SECRET`) |
| Passkeys | Only the public key and sign counter are stored |
