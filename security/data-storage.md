# How your data is stored

## Providers
| Role | Provider |
|---|---|
| API hosting | **Cloudflare Workers** (runs at the edge closest to you, over HTTPS) |
| Databases | **Cloudflare D1** (regional managed SQLite databases + zero-PII routing directory) |
| Profile picture storage | **Cloudflare R2** (`aimo-profile`, EU GDPR jurisdiction lock, AES-256-GCM server-encrypted ciphertext) |
| Account emails | **Resend** (verification, password reset, email change, deletion codes, security notices only) |

## Regions & Data Residency
At sign-up, Aimo automatically selects the closest/compliant region based on your location (with a one-tap option to override before creating your account):

| Region | Database | Residency guarantee | Default for |
|---|---|---|---|
| **Europe (GDPR)** | `aimo-eu-01` | Cloudflare **`eu` jurisdiction lock** (runs and persists strictly inside the EU) | EU-27, UK, EEA (`NO`, `IS`, `LI`), Switzerland (`CH`) |
| **United States** | `aimo-us-01` | Cloudflare **`us` jurisdiction lock** (runs and persists strictly inside the US) | United States |
| **Global** | `aimo-global-01` | Global (primary in Western Europe) | All other regions |

Accounts stay in their chosen region permanently unless you request a manual region transfer by email.

### Routing directory (`aimo-directory`)
To route sign-ins to your regional database without storing personal data globally, `aimo-directory` holds **zero personal data**: only opaque UUIDs, region/shard IDs, and irreversible keyed HMAC-SHA256 hashes (`EMAIL_HMAC_SECRET`). Plaintext emails, names, avatars, passwords, sessions, and app content live exclusively in your regional database.

## What your regional database holds today
- User profile (display name, email, and reference to your encrypted profile picture in `aimo-profile` R2 or optional Google picture URL)
- Data-region choice and privacy-policy consent timestamp/version
- Sessions (hashed refresh tokens and device names)
- Short-lived one-time verification codes
- **Aimo Cloud sync snapshot (`user_sync_state`)**: optional synced tasks, areas, tags, checklists, and routines encrypted with AES-256-GCM (`DATA_ENCRYPTION_KEY`) before storage. Attachments remain local-only on your device for v1.

### Encrypted profile picture storage (`aimo-profile`)
Profile pictures are cropped and resized on-device to `128×128` WebP (stripping EXIF metadata), then encrypted on the server with **AES-256-GCM** (per-user HKDF-SHA256 key derived from `DATA_ENCRYPTION_KEY`) and stored in the EU GDPR jurisdiction-locked Cloudflare R2 bucket **`aimo-profile`**. Objects are stored as opaque ciphertext (`application/octet-stream`), cannot be viewed in the R2 dashboard, have no public URL, and are decrypted only for authenticated `GET /me/avatar` requests from your own signed-in sessions.

{% hint style="info" %}
Attachments remain local-only on your device in v1 and are never uploaded to Aimo Cloud.
{% endhint %}
