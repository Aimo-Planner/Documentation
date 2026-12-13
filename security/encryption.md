# Encryption

## How data is protected
Aimo uses **server-managed encryption** alongside TLS in transit and AES-256 at rest so that Google Sign-In and password resets work seamlessly without requiring a separate recovery passphrase.

- **Account data** (email, name, sign-in records) is protected by TLS in transit and Cloudflare AES-256 at rest inside your chosen regional database (`EU`, `US`, or `Global`).
- **Routing directory (`aimo-directory`)** stores **no plaintext PII** — emails and Google IDs are stored only as keyed HMAC-SHA256 digests (`EMAIL_HMAC_SECRET`).
- **Profile pictures (`aimo-profile` R2, EU GDPR):** Resized on-device to `128×128` WebP (with EXIF stripped), then encrypted server-side with **AES-256-GCM** using a per-user HKDF-SHA256 key derived from `DATA_ENCRYPTION_KEY`, a fresh 12-byte random IV, and user-bound AAD (`aimo:avatar:v1:<userId>`). Stored as opaque ciphertext with no public access and unreadable in the Cloudflare R2 dashboard.
- **Synced content (Aimo Cloud):** Task, area, tag, checklist, and routine content synced to your regional database (`user_sync_state`) is encrypted with **AES-256-GCM** using dedicated server-managed keys (`DATA_ENCRYPTION_KEY`) separated from `JWT_SECRET`, and never exposed in logs or admin views. **Not described as end-to-end encrypted.**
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
| Email verification codes | Stored only as keyed HMAC-SHA256 hashes (`DATA_ENCRYPTION_KEY`) |
| Profile pictures (`aimo-profile` R2) | Resized on-device to `128×128` (EXIF stripped); encrypted server-side with AES-256-GCM (per-user HKDF-SHA256 key from `DATA_ENCRYPTION_KEY`, random 12-byte IV, user-bound AAD) |
| Synced tasks & routines (`user_sync_state`) | Encrypted server-side with AES-256-GCM (`DATA_ENCRYPTION_KEY`) inside your regional D1 database |
| Directory lookups & rate limits | Stored only as keyed HMAC-SHA256 hashes (`EMAIL_HMAC_SECRET`) |
