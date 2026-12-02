# Resend Free Quota Guide (Free Plan)

> [中文](../../zh/providers/resend.md) | **English**

[Resend](https://resend.com/) is a modern email delivery API built specifically for developers, featuring seamless [React Email](https://react.email/) integration, simple setup, and high deliverability—ideal for transactional emails (signup verification, password resets, system notifications) and small newsletters.

> **Notes**
> - Official Pricing & Docs: [Resend Pricing](https://resend.com/pricing) · [Official Developer Docs](https://resend.com/docs/introduction)
> - No credit card required for the Free plan; it enforces **hard limits** (requests return an error once exceeded without incurring any extra charges).

---

## 1. Free Plan Quotas

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Volume** | **3,000 emails/month** | [Pricing](https://resend.com/pricing) |
| **Daily Cap** | **100 emails/day** (hard cap; excess requests fail immediately rather than queuing) | [Pricing](https://resend.com/pricing) · [Rate Limits](https://resend.com/docs/api-reference/introduction#rate-limit) |
| **Custom Sending Domains** | Up to **3** custom domains (with SPF / DKIM DNS verification) | [Domains Docs](https://resend.com/docs/dashboard/domains/introduction) |
| **Marketing Contacts (Broadcasts / Contacts)** | Up to **1,000** contacts and **3** Segments | [Pricing](https://resend.com/pricing) |
| **Data & Log Retention** | **30 days** (or per the latest plan retention window; check the official site) | [Pricing](https://resend.com/pricing) |
| **API Rate Limit** | Default ~**2 requests/second** (supports Batch sending API) | [API Docs](https://resend.com/docs/api-reference/introduction) |

---

## 2. Important Notes

1. **Hard Cap of 100 Emails/Day**: Despite the 3,000/month quota, the 100/day hard limit makes it unsuitable for blasting hundreds of emails at once. For traffic spikes, add application-level queuing or upgrade to the Pro plan ($20/month for 50,000 emails/month with no daily cap).
2. **Custom Domain Required for Production**: Without a verified custom domain, the test sender `onboarding@resend.dev` can only send emails to your own account registration email address. Always complete custom domain DNS verification before launching.
