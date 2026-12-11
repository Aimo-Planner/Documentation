# Structure Cloud

{% hint style="info" %}
Structure Cloud task and routine sync is currently in preparation. Account, authentication, and multi-region database infrastructure are live; cloud sync endpoints will follow once the database release is finalized.
{% endhint %}

## What it is
An optional Aimo account feature that syncs your tasks and routines across devices.

## What is stored in the cloud today
Only what your account needs: name, email, optional Google profile picture URL, chosen data region & consent record, and sign-in credentials (stored as hashes or encrypted values). See [How your data is stored](../security/data-storage.md).

## Is sync end-to-end encrypted?
**No.** Synced content uses TLS in transit, Cloudflare AES-256 at rest, and dedicated server-managed encryption (`DATA_ENCRYPTION_KEY`) so that Google Sign-In, Passkeys, and password resets continue to work smoothly without a separate recovery key. See [Encryption](../security/encryption.md).

## Where it is stored
In your chosen regional Cloudflare D1 database:
- **Europe (GDPR):** jurisdiction-locked inside the European Union (`aimo-eu-01`)
- **United States:** jurisdiction-locked inside the United States (`aimo-us-01`)
- **Global:** rest-of-world regional database (`aimo-global-01`)

Attachments remain local-only on your device in v1.

## If you turn it off
Your data stays on your device. Your cloud copy remains until you delete it.

## Delete your cloud data
If Aimo ever stops providing the service, you can export all your data and migrate to another platform. See [Export your data](export-your-data.md).
