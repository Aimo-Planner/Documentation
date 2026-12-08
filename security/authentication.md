# Sign-in & account security

## Sign-in methods
- **Email + password.** 8–128 characters with upper and lower case, a digit and a symbol. Common passwords are blocked. Your email must be verified with a 6-digit code.
- **Google Sign-In.** Google ID tokens are verified (signature, issuer, audience, expiry, verified email).
- **Passkeys (optional).** Biometric sign-in without a password, with clone protection.
- **Authenticator app 2FA (optional).** Standard 6-digit codes plus 8 single-use recovery codes.

## Sessions and tokens
- Access tokens last **15 minutes**.
- Refresh tokens last **1 year** (sliding) and rotate on every use. If a used token is replayed, the **whole session family is revoked**.

## Your session controls
View active sessions (device, date, current), revoke one, sign out all other devices, or sign out everywhere.

## Abuse protection
| Protection | Limit |
|---|---|
| Per-IP, all auth endpoints | 30 requests/min |
| Per-IP, email-sending endpoints | 5 requests/min |
| Per-IP, verification endpoints | 10 requests/min |
| Wrong passwords | 5 failures in 1 hour leads to a 1-hour lockout |
| Email codes | Valid 10 min, single use, 3 codes/hour, 3 wrong guesses lead to a 1-hour lockout |
| 2FA challenges | 5-minute lifetime, 5 guesses |
| Sign-up and reset emails | Daily and 30-day caps to prevent abuse |
