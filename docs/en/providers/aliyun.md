# Alibaba Cloud Free Tier Guide (FC / ESA / Model Studio)

> [中文](../../zh/providers/aliyun.md) | **English**

[Alibaba Cloud China](https://www.aliyun.com/) (and its international site [Alibaba Cloud](https://www.alibabacloud.com/)) offers developers ongoing monthly free tiers for **Function Compute (FC)**, **Edge Security Acceleration (ESA)**, generous new-user free tokens on **Alibaba Cloud Model Studio (Bailian)**, and dedicated cloud credits for university students.

> **Note**
> - Official Free Portals: [Alibaba Cloud Free Trial Center](https://free.aliyun.com/) · [Model Studio (Bailian) Console](https://bailian.console.aliyun.com/) · [Alibaba Cloud University Program](https://university.aliyun.com/)
> - Most China-mainland services require real-name verification (KYC). Be sure to distinguish between ongoing monthly free quotas and one-time new-user promotional grants.

---

## 1. Core Free Services & Quota Details

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Function Compute FC (Serverless)](https://www.aliyun.com/product/fc)** | **Ongoing Monthly Free Tier**: First **1,000,000** function invocations + **400,000 GB-seconds (CU-seconds)** of compute per month (resets on the 1st of each calendar month, no rollover; new users can also claim extra resource packs in the Free Trial Center) | [FC Billing & Free Tier](https://help.aliyun.com/zh/functioncompute/fc-3-0/product-overview/billing-overview) |
| **[Alibaba Cloud Model Studio (Bailian)](https://www.aliyun.com/product/bailian)** | Verified new users receive **1,000,000 free tokens each across 70+ mainstream models (including the Qwen series)** (over 70,000,000 tokens in total), valid for **90 days** from activation | [Model Studio New User Free Quota](https://help.aliyun.com/zh/model-studio/new-free-quota) |
| **[Edge Security Acceleration (ESA)](https://www.aliyun.com/product/esa)** | International site / select campaigns offer a long-term free **Entrance plan** (focused on unmetered global acceleration outside mainland China, including free SSL, basic DDoS/Bot protection, and edge functions); the China site provides a free trial basic plan | [ESA Product Docs](https://help.aliyun.com/zh/edge-security-acceleration/esa/product-overview/what-is-esa) |
| **[Alibaba Cloud DNS](https://www.aliyun.com/product/dns)** | Free tier supports basic DNS resolution and standard monitoring | [DNS Edition Comparison](https://help.aliyun.com/zh/dns/version-comparison) |
| **[Alibaba Cloud University Program](https://university.aliyun.com/)** | Enrolled university students verified via CHSI can claim an annual **¥300 no-threshold cloud resource voucher** (usable for ECS, OSS, and other core cloud products) | [University Program](https://university.aliyun.com/) |

---

## 2. Important Notes

1. **Enable "Stop on Free Quota Exhaustion" on Model Studio**: Each model's 1,000,000 free tokens apply only to real-time inference APIs (and are usually restricted to designated regions such as Beijing or Singapore), with a 90-day validity. Strongly recommended: enable the **"Stop on Free Quota Exhaustion"** toggle in the Model Studio console to prevent automatic pay-as-you-go billing.
2. **FC Associated Resource Charges**: While Function Compute itself has an ongoing monthly free quota, enabling public static IPs, NAS mounts, SLS logging, or high outbound public traffic can still incur associated charges. Set up Alibaba Cloud billing alerts.
3. **Mainland China vs. Global Compliance**: Using ESA or CDN nodes inside mainland China requires your domain to have an ICP filing.
