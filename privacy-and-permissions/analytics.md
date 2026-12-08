# Anonymous analytics

Kousha uses **Google Analytics for Firebase** and **Firebase Crashlytics** (both Google). The data is anonymous, and you can opt out of analytics at any time.

{% hint style="warning" %}
**[To confirm]** Check the list below against your Firebase configuration before publishing.
{% endhint %}

## What it is
Anonymous usage statistics and crash reports that show how Kousha is used and where it breaks.

## What we can see
| Category | Examples |
|---|---|
| Location | Country and approximate region (from IP; full IP is not stored by Google Analytics) |
| Device | Model, manufacturer, screen resolution, Android version |
| App | Version, language, first-open date, session count and duration |
| Usage | Screens opened and features used (for example "reminder created") |
| Crashes | Crash traces and device state at the time of the crash (Crashlytics) |
| Identifier | A random app-instance ID created by Firebase. It is not linked to your account, name or email. |

## What we never collect
- Task titles or contents
- Calendar events
- Voice recordings or transcripts
- AI prompts
- Your name or email, linked to analytics events

## Why we need it
To find and fix crashes, support the devices people actually use, and decide which features to improve.

## Your status
Settings → Privacy shows **"Sharing analytics: On / Off"**.

## How to stop sharing
1. Open **Settings → Privacy**.
2. Turn off **Share anonymous analytics**.

## What happens when it is off
- Kousha stops sending Google Analytics data.
- **[To confirm]** Crash reporting is also disabled (or: crash reports remain on because they are needed for stability).
- Kousha works exactly the same.
- Data already collected is anonymous and can't be linked to you, so it can't be individually deleted. It expires after the retention period set in Firebase **[To confirm]**.

## Providers
See [Third-party services](../legal/subprocessors.md) and Google's [privacy policy](https://policies.google.com/privacy).
