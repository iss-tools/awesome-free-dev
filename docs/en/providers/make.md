# Make Free Quota Guide (Free Plan)

> [中文](../../zh/providers/make.md) | **English**

[Make](https://www.make.com/) (formerly Integromat) is a powerful visual no-code/low-code automation orchestration platform. Through a drag-and-drop canvas, you can connect **2,000+ popular SaaS apps, webhooks, HTTP APIs, databases, and AI models**. Its free tier offers more flexible branching, looping, and data transformation capabilities than Zapier.

> **Notes**
> - Official pricing & docs: [Make Pricing](https://www.make.com/en/pricing) · [Official Help Docs](https://www.make.com/en/help/home)
> - No credit card required. The Free plan is free forever.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Operations / Credits** | **1,000 operations/month** (refreshes monthly; execution stops without charges when exhausted) | [Pricing Comparison](https://www.make.com/en/pricing) |
| **Active Scenarios** | Up to **2** simultaneously enabled active scenarios | [Pricing Comparison](https://www.make.com/en/pricing) |
| **Minimum Polling Interval** | **15 minutes** minimum for scheduled triggers (**Instant Webhooks** have no 15-minute restriction) | [Pricing Comparison](https://www.make.com/en/pricing) |
| **Execution Time & File Size** | Max ~40 minutes per scenario execution; **5 MB** max file size per transfer | [Help Docs](https://www.make.com/en/help/home) |

---

## 2. Important Notes

1. **Prefer Webhooks over scheduled polling**: A scheduled trigger polling every 15 minutes consumes 1 operation per run even when there is no new data (burning 2,880 operations in a full month). Switch to event-driven **Instant Webhooks** wherever possible so all 1,000 operations go toward real workloads.
2. **Combine workflows with a Router**: Even though the free tier limits you to 2 active scenarios, you can place a multi-branch Router behind a single Webhook trigger to handle multiple distinct event types.
