# Privacy Policy

**Effective date:** [To confirm]
**Last modified:** [To confirm]

{% hint style="warning" %}
This is a draft adapted to how Aimo actually works. Have a lawyer review it before publishing, especially the controller details, legal bases and governing law.
{% endhint %}

Your privacy matters to us. This policy explains what data Aimo collects, why, who processes it, how long we keep it, and what control you have. The short version is on the [Privacy & Permissions](../privacy-and-permissions/README.md) page.

## 1. Who is responsible (controller)
Alireza Taherzadeh (sole owner of Aimo). Email: Artaherzadeh@gmail.com. **[To confirm]** Add a postal address if required in your country.

## 2. Data we process

### 2.1 Account data (Aimo Account)
When you create an account we process your **email address**, **display name**, a **password hash** (never the password), and an optional **profile picture**. Uploaded, generated, or optionally imported Google profile pictures are resized on your device to `128×128` WebP (with EXIF metadata stripped), encrypted by our server with **AES-256-GCM**, and stored in our EU GDPR Cloudflare R2 bucket (`aimo-profile`) with no public URL. If you sign in with Google, using your Google profile picture is optional and **off by default**.

We also keep technical session data: a hashed refresh token, device name, and creation date for each signed-in device.

Purpose: to create and secure your account and let you sign in. Legal basis: performance of a contract (Art. 6(1)(b) GDPR).

### 2.2 Account emails
We send emails to run your account: sign-up verification, password reset, email change, account deletion codes and security notices. These are delivered by Resend. Security and account emails cannot be switched off.

**What we can see about these emails.** Through our email provider's dashboard we can see which system emails were requested for your address, their content (which includes the verification codes or links inside them), whether each email was delivered and **opened**, and the date it was sent. We use this only to troubleshoot delivery and to protect your account. Aimo does not send marketing emails, feature-update newsletters, or survey emails.

### 2.3 Content you create in Aimo
Your content is stored on your device (attachments remain local-only on your device in v1). When you enable Aimo Cloud sync, your task, area, tag, checklist, and routine content is encrypted with **AES-256-GCM** (`DATA_ENCRYPTION_KEY`) and stored inside your chosen regional database (**Europe (GDPR)**, **United States**, or **Global**). See [Aimo Cloud](../privacy-and-permissions/structure-cloud.md) and [How your data is stored](../security/data-storage.md).

### 2.4 Analytics and crash data (Google Analytics and Firebase)
Aimo uses **Google Analytics for Firebase** and **Firebase Crashlytics** (Google) to understand usage and to find and fix crashes. This data is **anonymous**: we do not link it to your name or email, and we never send task content.

Data collected can include:
- **Google Analytics:** device identifiers (Firebase app-instance ID, and the Android Advertising ID if enabled in the app **[To confirm]**), app opens, first launches, session duration and engagement events, device model, operating system version, screen resolution, language and approximate location (country or region, derived from IP address)
- **Crashlytics:** a Crashlytics installation ID, crash logs and stack traces, and device state at the time of the crash (device model, operating system version, free memory and disk space)

**Opt out of analytics:** Settings → Privacy → Share anonymous analytics. When you turn it off, Aimo stops sending Google Analytics data. **[To confirm]** whether the same switch also stops Crashlytics.

Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time.

### 2.5 Aimo AI & on-device voice models
On-device speech recognition runs locally on your phone so voice audio never leaves your device. Currently the Aimo server processes no AI requests. See [AI requests](../security/ai-requests.md).

### 2.6 Device permissions
Calendar, microphone and notification permissions are optional and handled as described in [Device permissions](../privacy-and-permissions/device-permissions.md).

### 2.7 Website and server logs
When you use our website or API, our infrastructure provider processes technical data such as IP address, request time and requested resource for security and operation. Legal basis: legitimate interest (Art. 6(1)(f) GDPR).

### 2.8 Contact
If you contact us, we process your message and email address to answer you.

## 3. How we use data
To provide and secure Aimo, to fix bugs, to improve features, to send required account notices, and to comply with law. We do not sell your personal data and we do not use it for advertising.

## 4. Who receives data
We use these providers, listed in full on [Third-party services](subprocessors.md): Cloudflare (hosting, database, encrypted R2 profile picture storage), Resend (account emails), Google (Sign-In, Analytics, Firebase Crashlytics). They process data only to provide their service. Some are outside the EU/EEA; where required we rely on EU Standard Contractual Clauses or equivalent safeguards.

We may also disclose data when required by law, to enforce our terms, or to prevent fraud and security incidents.

## 5. Security
Data is encrypted in transit (TLS) and at rest (AES-256). Sensitive credentials are hashed or encrypted at the application level. Details: [Security & Data Handling](../security/README.md). No system is perfectly secure.

## 6. Retention
Account data is kept until you delete your account. When you request deletion, our API removes all of your information from our server. Database backups are kept for 7 days. Short-lived codes and expired sessions are purged automatically. Google Analytics and Crashlytics retention follows our configured settings (**[To confirm]** e.g. 14 months). See [Retention & deletion](../security/retention-and-deletion.md).

## 7. Your rights
You can request access, correction, deletion, restriction, portability, and you can object to processing or withdraw consent at any time.
- **Delete** your account in the app or at getaimo.app/delete-account.
- **Export** your data from Settings → Integrations & Data.
- **Opt out** of anonymous analytics in Settings → Privacy.
- For anything else, email Artaherzadeh@gmail.com.

Because analytics data is anonymous, we cannot identify and delete an individual's analytics records.

You may also complain to your local data protection authority.

## 8. Children
Aimo has no minimum age. If you are under the age of digital consent in your country, ask a parent or guardian to help you create an account. If a parent or guardian believes a child's data should be removed, contact us and we will delete it. **[To confirm with a lawyer]** Some laws (GDPR Art. 8, COPPA) require parental consent for young children.

## 9. Third-party links
Links to other sites are outside our control. Read their policies.

## 10. Changes
We may update this policy. We will post changes here and, for significant changes, notify you in the app or by email.

## 11. Contact
Alireza Taherzadeh, Artaherzadeh@gmail.com.
