# Encryption

## Is sync end-to-end encrypted?
Synced content is stored **encrypted**, and Kousha has **no access to recover it**. If you lose your password, we cannot restore your synced data. **[To confirm]** Technical details (what is encrypted, key derivation, and whether this meets the definition of end-to-end encryption) will be added here. Do not describe it as "end-to-end encrypted" until that is verified.

**Account data** (email, name, sign-in records) is protected by TLS in transit and AES-256 at rest, and is readable by the server because it is needed to run your account.

## In transit
All traffic between the Kousha Android app, Cloudflare Workers, Resend and Google sign-in endpoints uses **TLS (HTTPS)**.

## At rest
Cloudflare D1 encrypts stored data with **AES-256**, managed by Cloudflare.

## Extra protection for credentials
| Item | Protection |
|---|---|
| Passwords | NFC-normalized, keyed with a server secret (HMAC-SHA256), hashed with PBKDF2-SHA256 (100,000 iterations) and a unique 16-byte salt |
| Refresh tokens | Only the SHA-256 hash is stored |
| Authenticator (TOTP) secrets | Encrypted with AES-256-GCM |
| Email codes, recovery codes | Stored only as keyed HMAC-SHA256 hashes |
| Passkeys | Only the public key and sign counter are stored |
