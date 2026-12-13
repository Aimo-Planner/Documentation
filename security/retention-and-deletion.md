# Retention & deletion

| Data | Retention |
|---|---|
| Account data & encrypted profile picture (`aimo-profile` R2) | Until you delete your account (replacing or deleting your avatar removes the old R2 object immediately) |
| Database backups | Daily, kept **7 days** (D1 Time Travel) |
| Expired email codes | Purged daily |
| Revoked refresh tokens | Purged after 30 days |
| Unverified sign-ups | Purged after 7 days |
| Email-budget counters | Purged after 45 days |

A cleanup job runs daily at **03:00 UTC**.

## Deleting your account
Deletion needs a confirmation phrase and an emailed 6-digit code, and removes your user, encrypted R2 profile picture, and all related rows permanently. Backups expire within 7 days. See [Delete your account](../privacy-and-permissions/delete-your-account.md).
