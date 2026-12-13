# Aimo Cloud

## What it is
An optional Aimo account feature that syncs your tasks, areas, tags, checklists, and routines across devices.

## What is stored in the cloud
- Your account profile (display name, email, optional encrypted profile picture in `aimo-profile` R2, chosen data region & consent record, and sign-in credentials stored as hashes).
- When **Aimo Cloud** is enabled, your synced task and routine snapshot (`user_sync_state`), encrypted with **AES-256-GCM** (`DATA_ENCRYPTION_KEY`) inside your chosen regional database. See [How your data is stored](../security/data-storage.md).

## Is sync end-to-end encrypted?
**No.** Synced content uses TLS in transit, Cloudflare AES-256 at rest, and dedicated server-managed encryption (`DATA_ENCRYPTION_KEY`) so that Google Sign-In and password resets continue to work smoothly without a separate recovery key. See [Encryption](../security/encryption.md).

## Where it is stored
In your chosen regional Cloudflare D1 database:
- **Europe (GDPR):** jurisdiction-locked inside the European Union (`aimo-eu-01`)
- **United States:** jurisdiction-locked inside the United States (`aimo-us-01`)
- **Global:** rest-of-world regional database (`aimo-global-01`)

Attachments remain local-only on your device in v1.

## If you turn it off
Your data stays on your device. Your cloud copy remains until you delete it.

## Delete your cloud data
You can permanently delete your synced cloud snapshot and opt out at any time from **Settings → Aimo Cloud → Delete Cloud Data & Opt Out** (or **Settings → Privacy → Delete Cloud Data & Opt Out**). You can also export all your data anytime from **Settings → Integrations & Data**. See [Export your data](export-your-data.md).
