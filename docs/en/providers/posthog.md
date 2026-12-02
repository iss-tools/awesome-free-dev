# PostHog Free Quota Guide (Free Plan)

> [中文](../../zh/providers/posthog.md) | **English**

[PostHog](https://posthog.com/) is an open-source, all-in-one product analytics and developer observability platform that combines **product event tracking, Session Replay, Feature Flags, A/B experiments, error tracking, and user surveys** in a single console. Its monthly free quotas are among the most generous in the SaaS ecosystem.

> **Notes**
> - Official Pricing & Docs: [PostHog Pricing](https://posthog.com/pricing) · [Official Developer Docs](https://posthog.com/docs)
> - No credit card required for the Free plan; all free quotas reset automatically on the 1st of each month, and ingestion stops automatically at the cap without incurring any charges.

---

## 1. Monthly Free Quotas

| Module | Free Quota / Month | Official Docs |
| :--- | :--- | :--- |
| **[Product Analytics](https://posthog.com/docs/product-analytics)** | **1,000,000 Events** | [Pricing](https://posthog.com/pricing) |
| **[Session Replay](https://posthog.com/docs/session-replay)** | **5,000 Recordings** | [Pricing](https://posthog.com/pricing) |
| **[Feature Flags & Experiments](https://posthog.com/docs/feature-flags)** | **1,000,000 Requests** (supports gradual rollouts and A/B testing) | [Pricing](https://posthog.com/pricing) |
| **[Error Tracking](https://posthog.com/docs/error-tracking)** | **100,000 Exception events** | [Error Tracking Docs](https://posthog.com/docs/error-tracking) |
| **[Data Warehouse](https://posthog.com/docs/data-warehouse)** | **1,000,000 Synced rows** | [Data Warehouse Docs](https://posthog.com/docs/data-warehouse) |
| **[Surveys](https://posthog.com/docs/surveys)** | **1,500 Survey responses** | [Surveys Docs](https://posthog.com/docs/surveys) |
| **Team Seats & Data Retention** | **Unlimited team members**; Free plan is typically limited to 1 project and **1-year** data retention | [Pricing](https://posthog.com/pricing) |

---

## 2. Important Notes

1. **Privacy & Ad-Blocker Reverse Proxy**: Popular ad blockers sometimes block PostHog's default domain. Follow the [Reverse Proxy Docs](https://posthog.com/docs/advanced/proxy) to proxy ingestion requests through Cloudflare Workers or Next.js Rewrites.
2. **Free Quotas Remain on Pay-As-You-Go**: Even if you upgrade to the Pay-as-you-go plan (linking a credit card unlocks multiple projects and 7-year data retention), you keep all the monthly free quotas listed above, and you can set hard Billing Limits in Billing settings to prevent overages.
3. **US & EU Hosting**: Choose between US Cloud or EU Cloud (GDPR-friendly) during signup.
