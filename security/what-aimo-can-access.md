# What Aimo can access

Aimo is run by a single owner. There are no support agents or shared admin accounts. All provider accounts (Cloudflare, Resend, Google Cloud / Firebase, GitHub) use multi-factor authentication.

## Account data (Aimo server)
| Data | Can Aimo see it? |
|---|---|
| Display name, email address | **Yes** |
| Profile picture (`aimo-profile` R2) | **Not visible in storage.** Resized to `128×128` (EXIF stripped) and stored as server-encrypted AES-256-GCM ciphertext in EU GDPR Cloudflare R2 (`aimo-profile`), with no public URL and unreadable in the R2 dashboard. Uses server-managed encryption (`DATA_ENCRYPTION_KEY`), not end-to-end encryption. Using your Google profile picture on Google Sign-In is optional and off by default. |
| Passwords | **No.** Only a salted, peppered hash is stored. |
| Refresh tokens and one-time codes | **No.** Hashed only. |
| Email contents and codes | **Yes, for system emails.** Through the email provider (Resend) we can see which emails were requested for your address, their content (including the codes or links inside), whether each was delivered and **opened**, and the date sent. |

## Anonymous analytics and crashes (Google Analytics and Firebase)
Visible only in aggregate, and not linked to your account:
- Country and approximate region
- Device model, screen resolution, Android version
- App version, language, usage of features, session counts
- Device identifiers: Firebase app-instance ID and Crashlytics installation ID (and the Android Advertising ID if enabled **[To confirm]**)
- Crash reports, including device state (free memory and disk space)

You can [opt out of analytics](../privacy-and-permissions/analytics.md).

## Other data
| Data | Can Aimo see it? |
|---|---|
| AI prompts | **Not applicable today.** See [AI requests](ai-requests.md). |
| Calendar, microphone audio, notifications | **[To confirm]** Not sent to Aimo servers. |
| Task & routine content (Aimo Cloud) | **Not visible in plaintext in storage.** Synced content is stored as server-encrypted AES-256-GCM ciphertext (`DATA_ENCRYPTION_KEY`) in your regional database and never exposed in logs or admin views. Uses server-managed encryption (not end-to-end encryption) so password resets and Google Sign-In continue to work seamlessly. |
