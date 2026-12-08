# What Kousha can access

Kousha is run by a single owner. There are no support agents or shared admin accounts. All provider accounts (Cloudflare, Resend, Google Cloud / Firebase, GitHub) use multi-factor authentication.

## Account data (Kousha server)
| Data | Can Kousha see it? |
|---|---|
| Display name, email address, Google profile picture URL | **Yes** |
| Passwords | **No.** Only a salted, peppered hash is stored. |
| 2FA secrets and recovery codes | **No.** Encrypted or hashed. |
| Refresh tokens and one-time codes | **No.** Hashed only. |
| Passkey private keys and biometrics | **No.** They never leave your device. |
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
| Data | Can Kousha see it? |
|---|---|
| AI prompts | **Not applicable today.** See [AI requests](ai-requests.md). |
| Calendar, microphone audio, notifications | **[To confirm]** Not sent to Kousha servers. |
| Task content | **No.** Synced content is stored encrypted and we have no access to keys to read or recover it. If you lose your password, we cannot recover your data. Technical details will be added. |
