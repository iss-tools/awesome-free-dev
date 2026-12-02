# Novu Free Tier Guide (Free Plan)

> [中文](../../zh/providers/novu.md) | **English**

[Novu](https://novu.co/) is an open-source modern **omnichannel notification orchestration infrastructure**. Through a single unified API, it orchestrates **in-app notification inboxes (`<Inbox />` component), email, SMS, mobile push, and Slack/Discord chat notifications**, with built-in message digests and user notification preference management.

> **Notes**
> - Official pricing and docs: [Novu Pricing](https://novu.co/pricing) · [Official Developer Docs](https://docs.novu.co/)
> - No credit card required for the Cloud Free plan; an open-source edition is also available for Docker self-hosting.

---

## 1. Cloud Free Plan Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Workflow Runs** | **10,000 runs** per month | [Pricing Comparison](https://novu.co/pricing) |
| **Workflows** | Up to **5** notification workflows | [Pricing Comparison](https://novu.co/pricing) |
| **Supported Channels** | All channels open for free (In-App, Email, SMS, Chat, Push; underlying email/SMS providers can connect your own free accounts like [Resend](./resend.md) / [Brevo](./brevo.md)) | [Integrations Docs](https://docs.novu.co/platform/integrations/overview) |
| **Environments & Team Seats** | **2 environments** (Dev + Prod); up to **3** team members | [Pricing Comparison](https://novu.co/pricing) |
| **Logs & Activity Retention** | **24 hours** Activity Feed retention | [Pricing Comparison](https://novu.co/pricing) |

---

## 2. Important Notes

1. **Drop-in in-app notification bell**: Novu provides prebuilt React, Vue, and Web Components `<Inbox />` notification bell components, saving you from building unread counts, read-state sync, real-time push, and preference schemas from scratch.
2. **Bring Your Own Provider (BYO Provider)**: Novu handles notification routing, deduplication/digests, and in-app inbox storage, while email and SMS delivery can connect directly to your existing free [Resend](./resend.md), [Brevo](./brevo.md), or [Firebase FCM](https://firebase.google.com/docs/cloud-messaging) accounts.
3. **Self-host if you need more than 5 workflows**: If your application requires a large number of notification templates, you can deploy open-source [Novu Self-Hosted](https://docs.novu.co/community/self-hosting-novu/overview) on your own VPS.
