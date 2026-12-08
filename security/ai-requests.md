# AI requests

{% hint style="warning" %}
**Current status:** The Kousha server does **not** process any AI requests today. It handles accounts and sign-in only. Items marked **[To confirm]** are the intended policy.
{% endhint %}

## Request flow
**[To confirm]** `Kousha app → Kousha server (authenticated) → AI provider`. Routing through the server keeps provider keys out of the app and allows per-user limits.

## Logging
**[To confirm]** Raw prompts and responses are **not** logged or stored. Only minimal metadata (time, status, token count, latency) is kept for **[N]** days.

## Provider retention and training
**[To confirm]** Name the provider and its API terms. State whether your content is used for training.

## Identifier stripping
**[To confirm]** User ID, email, name and device name are removed before a request is forwarded.

## When requests are sent
**[To confirm]** Only when you tap an AI action. Never in the background.
