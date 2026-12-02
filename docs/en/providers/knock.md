# Knock Free Quota Guide (Free Plan)

> [中文](../../zh/providers/knock.md) | **English**

[Knock](https://knock.app/) is an enterprise-grade **notification orchestration and in-app messaging infrastructure** built for SaaS product teams. It supports multi-channel routing (in-app feed, email, push, Slack, webhooks), batching, quiet-hour delays, and granular user preference controls.

> **Notes**
> - Official pricing & docs: [Knock Pricing](https://knock.app/pricing) · [Official Developer Docs](https://docs.knock.app/)
> - No credit card required to start the Free plan, ideal for quickly building a production-grade notification center for your SaaS app.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Messages Sent** | **10,000 messages/month** (counted per "channel × recipient"—e.g., triggering an email + in-app message to 1 user counts as 2 messages) | [Pricing Comparison](https://knock.app/pricing) |
| **In-App Guides** | **500** monthly active recipients | [Pricing Comparison](https://knock.app/pricing) |
| **Supported Channels** | Full support for In-App Feed, Email, Push, SMS, Slack / Teams, and Webhooks | [Channels Docs](https://docs.knock.app/integrations/overview) |
| **Prebuilt Components & SDKs** | Provides React / Next.js / iOS / Android feed UI components with real-time WebSocket sync | [In-App UI Docs](https://docs.knock.app/in-app-ui/overview) |

---

## 2. Important Notes

1. **Free quota and paid tier jump**: Knock does not immediately cut off service if you exceed 10,000 messages/month, but its paid Starter plan has a relatively high entry price (starting around $250/month). Indie developers looking for a lower-cost upgrade path should compare [Novu](./novu.md) or pair [Resend](./resend.md) with a custom notifications table.
2. **Use Batching to save message quota**: Enable batching in your workflows (e.g., digesting 10 comments received within 5 minutes into 1 summary email) to significantly conserve your 10,000 monthly messages and improve user experience.
