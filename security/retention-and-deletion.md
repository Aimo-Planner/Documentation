# Retention & deletion

| Data | Retention |
|---|---|
| Account data | Until you delete your account |
| Database backups | Daily, kept **7 days** (D1 Time Travel) |
| Expired email codes and challenges | Purged daily |
| Revoked refresh tokens | Purged after 30 days |
| Unverified sign-ups | Purged after 7 days |
| Email-budget counters | Purged after 45 days |

A cleanup job runs daily at **03:00 UTC**.

## Deleting your account
Deletion needs a confirmation phrase and an emailed 6-digit code, and removes your user and all related rows permanently. Backups expire within 7 days. See [Delete your account](../privacy-and-permissions/delete-your-account.md).
