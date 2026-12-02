# Convex Free Tier Guide (Free Plan)

> [中文](../../zh/providers/convex.md) | **English**

[Convex](https://www.convex.dev/) is a next-generation **TypeScript-native real-time reactive backend and database platform** that combines a database, cloud functions, real-time subscriptions, scheduled jobs (Cron), file storage, and vector search—automatically pushing frontend updates as data changes for an outstanding developer experience.

> **Notes**
> - Official Pricing & Docs: [Convex Pricing](https://www.convex.dev/pricing) · [Official Limits Docs](https://docs.convex.dev/production/state/limits)
> - No credit card required; the Free plan enforces hard limits (throttling excess usage instead of charging automatically).

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Function Calls** | **1,000,000 calls/month** | [Pricing Comparison](https://www.convex.dev/pricing) |
| **Action Compute** | **20 GB-hours/month** | [Pricing Comparison](https://www.convex.dev/pricing) |
| **Database Storage & Bandwidth** | **0.5 GB** database storage; **1 GB/month** database bandwidth (I/O) | [Limits Docs](https://docs.convex.dev/production/state/limits) |
| **File Storage & Bandwidth** | **1 GB** file storage; **1 GB/month** file bandwidth | [Pricing Comparison](https://www.convex.dev/pricing) |
| **Deployments & Team Members** | Up to **40** deployments; up to **6** developers | [Pricing Comparison](https://www.convex.dev/pricing) |

---

## 2. Important Notes

1. **Built-in real-time sync**: Convex queries support reactive subscriptions out of the box, making it ideal for real-time collaborative docs, chat apps, AI chat interfaces, and multiplayer dashboards without needing Pusher or a separate WebSocket service.
2. **Watch the 1 GB/month database bandwidth**: Because reactive subscriptions automatically re-push results whenever referenced tables update, add precise indexes and narrow the returned fields on frequently updated large tables to avoid exhausting the 1 GB database I/O quota prematurely.
