# Netlify Free Tier Guide (Free Plan)

> [中文](../../zh/providers/netlify.md) | **English**

[Netlify](https://www.netlify.com/) is a well-established JAMstack and modern frontend hosting platform. The **Free plan ($0/month)** for new accounts has transitioned to a **unified monthly Credit-Based Pricing model**, deducting from a single monthly credit pool rather than tracking build minutes and bandwidth quotas separately.

> **Notes**
> - Official pricing and docs: [Netlify Pricing](https://www.netlify.com/pricing/) · [Credit-Based Plans Docs](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/)
> - **Card & overages**: No credit card required; the Free plan enforces a **hard limit**—once monthly credits reach zero, sites pause until the next billing cycle with no overage charges.

---

## 1. Monthly Credits & Usage Rates

The Free plan includes **300 Credits/month**, consumed by resources at the following rates:

| Resource Type | Credit Consumption Rate | Equivalent if 300 Credits Spent Solely | Official Docs |
| :--- | :--- | :--- | :--- |
| **Production Deploy** | **15 Credits / deploy** | ~**20 deploys/month** | [How Credits Work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **Web Bandwidth** | **20 Credits / GB** | ~**15 GB/month** | [How Credits Work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **Web Requests** | **2 Credits / 10,000 requests** | ~**1.5 million requests/month** | [How Credits Work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **[Functions / Edge Functions](https://docs.netlify.com/build/functions/overview/)** (Compute) | **10 Credits / GB-hour** | ~**30 GB-hours/month** | [Functions Docs](https://docs.netlify.com/build/functions/overview/) |
| **AI Inference Gateway** | **180 Credits / $1 equivalent usage** | — | [How Credits Work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |

---

## 2. Free Features That Consume Zero Credits

| Feature | Free Details | Official Docs |
| :--- | :--- | :--- |
| **Deploy Previews & Branch Deploys** | Preview deploys and branch deploys cost **0 credits** | [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) |
| **Failed Deploys & Rollbacks** | Failed builds and version rollbacks cost **0 credits** | [Manage Deploys](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) |
| **Build Minutes** | No longer capped separately | [Builds Overview](https://docs.netlify.com/build/configure-builds/overview/) |
| **[Netlify Forms](https://docs.netlify.com/manage/forms/setup/)** | Form submissions **do not consume credits** | [Forms Docs](https://docs.netlify.com/manage/forms/setup/) |
| **HTTPS & Custom Domains** | Free automated Let's Encrypt SSL certificates | [HTTPS Docs](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/) |

---

## 3. Important Notes

1. **Watch production deploy frequency**: Under the credit system, every production deploy on the main branch costs 15 Credits. Frequent `git push` commits to main will quickly exhaust 300 credits; develop on feature branches, verify via free Deploy Previews, and merge when ready for a single production deploy.
2. **Bandwidth sensitivity**: Each 1 GB of bandwidth costs 20 Credits. Offload images and large static assets to zero-egress object storage such as Cloudflare R2.
3. **Legacy vs. new accounts**: Older Starter accounts registered earlier may still use legacy quotas (100 GB bandwidth / 300 build minutes). Check your account's Billing page for exact details.
