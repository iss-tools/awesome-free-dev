# Tencent Cloud Free Tier Guide (EdgeOne / CloudBase / Serverless)

> [中文](../../zh/providers/tencent-cloud.md) | **English**

[Tencent Cloud](https://cloud.tencent.com/) offers a wide range of free trials and long-term free tiers for developers in China and worldwide. Highlights include **[EdgeOne Free Edition](https://edgeone.ai/)** (a rare free edge security acceleration & Pages hosting service in China with unlimited traffic), COS object storage free quotas, CloudBase, and Hunyuan LLM trial credits.

> **Notes**
> - Official free portal: [Tencent Cloud Free Trial Center](https://cloud.tencent.com/act/free) · [EdgeOne Official Site](https://edgeone.ai/) · [EdgeOne Billing Docs](https://cloud.tencent.com/document/product/1552/77380)
> - Mainland China site services generally require **individual real-name verification**; accelerating nodes in mainland China requires a **domain with an ICP filing**.

---

## 1. Core Free Services & Quota Breakdown

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[EdgeOne (Edge Security Acceleration & Pages)](https://edgeone.ai/)** | **Free Edition**: Security acceleration with **unlimited traffic and unlimited requests** (subject to fair use), including global CDN, basic DDoS protection, WAF, and EdgeOne Pages edge static/full-stack hosting (some mainland China site quotas require claiming via official events or redemption codes) | [EdgeOne Pricing](https://edgeone.ai/pricing) · [Mainland China Site Docs](https://cloud.tencent.com/document/product/1552/77380) |
| **[DNSPod (DNS Resolution)](https://www.dnspod.cn/)** | Free tier offers unlimited domain additions, basic smart line-based resolution, and basic DNS protection | [DNSPod Product Page](https://cloud.tencent.com/product/dns) |
| **[CloudBase](https://cloud.tencent.com/product/tcb)** | Provides new users with a free personal development sandbox environment (including cloud functions, cloud database, static website hosting, and mini-program backend debugging), ideal for quickly starting WeChat Mini Programs and lightweight apps | [CloudBase Billing](https://cloud.tencent.com/document/product/876/18864) |
| **[Cloud Object Storage (COS)](https://cloud.tencent.com/product/cos)** | New users can claim free storage capacity packs (typically 50 GB for 6 months or similar promotional tiers, subject to current Free Trial Center policies) | [COS Billing Docs](https://cloud.tencent.com/document/product/436/53863) |
| **[Tencent Cloud Free Trial Center](https://cloud.tencent.com/act/free)** | New users can claim time-limited free trials for Lighthouse servers, CVM, MySQL, Redis, Hunyuan LLM API, and more | [Free Trial Center](https://cloud.tencent.com/act/free) |

---

## 2. Important Notes

1. **ICP filing required for mainland China acceleration**: When selecting the "Mainland China" acceleration region in EdgeOne or CDN, the domain must have an MIIT ICP filing; unfiled domains can only use global acceleration nodes (excluding mainland China).
2. **Watch trial expiration and auto-renewal**: Aside from long-term free plans like EdgeOne Free Edition and DNSPod Free Edition, cloud servers and databases in the Free Trial Center are typically 1–3 month trials—be sure to disable auto-renewal and release pay-as-you-go resources before expiration.
3. **EdgeOne International vs. Mainland China site**: The international site [edgeone.ai](https://edgeone.ai/) allows direct sign-up for global users, while the mainland China site focuses on domestic real-name verification and ICP-filed acceleration scenarios—choose according to your actual needs.
