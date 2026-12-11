# How your data is stored

## Providers
| Role | Provider |
|---|---|
| API hosting | **Cloudflare Workers** (runs at the edge closest to you, over HTTPS) |
| Databases | **Cloudflare D1** (regional managed SQLite databases + zero-PII routing directory) |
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
To route sign-ins to your regional database without storing personal data globally, `aimo-directory` holds **zero personal data**: only opaque UUIDs, WebAuthn credential IDs, region/shard IDs, and irreversible keyed HMAC-SHA256 hashes (`EMAIL_HMAC_SECRET`). Plaintext emails, names, avatars, passwords, sessions, and app content live exclusively in your regional database.

## What your regional database holds today
Account, consent, and authentication data only:
- User profile (display name, email, optional Google profile picture URL)
- Data-region choice and privacy-policy consent timestamp/version
- Sessions (hashed refresh tokens and device names)
- Passkey public keys
- Encrypted 2FA secrets (AES-256-GCM) and recovery-code hashes
- Short-lived one-time verification codes

{% hint style="info" %}
**[Future]** Update this page when Structure Cloud task and routine sync tables are added to the regional databases. Attachments remain local-only on your device for v1.
{% endhint %}
