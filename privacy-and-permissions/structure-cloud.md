# Structure Cloud

{% hint style="info" %}
Sync stores your content **encrypted**. Kousha has no way to read it or recover it if you lose your password. Technical details will be added. **[To confirm]**
{% endhint %}

## What it is
An optional Kousha account feature that syncs your data across devices.

## What is stored in the cloud today
Only what your account needs: name, email, optional Google profile picture URL, and sign-in credentials (stored as hashes or encrypted values). See [How your data is stored](../security/data-storage.md).

## Is sync end-to-end encrypted?
**Not currently documented as end-to-end encrypted.** Synced content is encrypted and Kousha can't recover it. See [Encryption](../security/encryption.md). Account data is protected by TLS and AES-256 at rest.

## Where it is stored
Cloudflare D1, primary region **Western Europe**.

## If you turn it off
Your data stays on your device. Your cloud copy remains until you delete it.

## Delete your cloud data
If Kousha ever stops providing the service, you can export all your data and migrate to another platform. See [Export your data](export-your-data.md).
