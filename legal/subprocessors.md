# Third-party services

Kousha uses these providers (processors) to run the Service. They process data only to provide their service and under contract.

| Provider | Purpose | Data involved | Location |
|---|---|---|---|
| **Cloudflare** (Workers, D1) | API hosting, account database | Account and sign-in data, request metadata (IP) | Global edge; database in Western Europe |
| **Resend** | Account emails | Email address, delivery status | **[To confirm]** |
| **Google** (Sign-In) | Optional sign-in | Name, email, profile picture URL | Global |
| **Google Analytics for Firebase** | Anonymous usage statistics (opt-out available) | Country, device model, resolution, OS, app version, language, feature usage | Global |
| **Firebase Crashlytics** (Google) | Crash reports | Crash traces, device and OS information | Global |
| **[AI provider]** | Structure AI, when launched | Text you submit | **[To confirm]** |

Transfers outside the EU/EEA rely on EU Standard Contractual Clauses or equivalent safeguards where required. **[To confirm]**

We will update this list before adding a new provider.

Provider terms: [Cloudflare](https://www.cloudflare.com/privacypolicy/), [Resend](https://resend.com/legal/privacy-policy), [Google](https://policies.google.com/privacy), [Firebase](https://firebase.google.com/support/privacy).
