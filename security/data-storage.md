# How your data is stored

## Providers
| Role | Provider |
|---|---|
| API hosting | **Cloudflare Workers** (runs at the edge closest to you, over HTTPS) |
| Database | **Cloudflare D1** (managed SQLite) |
| Account emails | **Resend** (verification, password reset, email change, deletion codes, security notices only) |

## Region
The primary database is in **Western Europe**. No jurisdiction lock is enabled.

## What the database holds today
Account and authentication data only:
- User profile (display name, email, optional Google profile picture URL)
- Sessions
- Passkey public keys
- Encrypted 2FA secrets and recovery-code hashes
- Short-lived one-time codes
- Rate-limit and daily email-budget counters

{% hint style="info" %}
**[To confirm / Future]** Update this page when task or other content sync is added to the server.
{% endhint %}
