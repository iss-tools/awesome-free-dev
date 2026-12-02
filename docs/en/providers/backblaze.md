# Backblaze B2 Free Tier Guide

> [中文](../../zh/providers/backblaze.md) | **English**

[Backblaze B2](https://www.backblaze.com/cloud-storage) is a cost-effective **S3-compatible object storage** service known for 10 GB of Always Free storage, ultra-low unit pricing, and **Bandwidth Alliance (zero egress fees)** partnerships with CDNs like Cloudflare—making it ideal for image hosting, static backups, and cloud drive backends.

> **Notes**
> - Official pricing & docs: [Backblaze B2 Pricing](https://www.backblaze.com/cloud-storage/pricing) · [Official B2 Docs](https://www.backblaze.com/docs)
> - **10 GB** of storage is permanently free, with **no credit card required** for registration or free-tier usage.

---

## 1. Free Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Storage** | First **10 GB** permanently free (~$6/TB/month after exceeding, or per latest official rates) | [Pricing](https://www.backblaze.com/cloud-storage/pricing) |
| **Direct Egress** | Free monthly egress up to **3x average monthly storage** (e.g., 10 GB stored yields ~30 GB/month of free direct downloads; or 1 GB/day free quota) | [Pricing & Egress Details](https://www.backblaze.com/cloud-storage/pricing) |
| **Partner CDN Egress** | When pulling via **Bandwidth Alliance** CDN partners such as [Cloudflare](./cloudflare.md) or Fastly, **B2 egress is completely free** | [Free Egress Partners](https://www.backblaze.com/cloud-storage/transaction-pricing) |
| **Buckets** | Up to **100** buckets per account, fully compatible with the AWS S3 API | [S3-Compatible API Docs](https://www.backblaze.com/docs/cloud-storage-s3-compatible-api) |
| **API Transactions** | Class A (uploads, etc.): **free**; Class B (downloads): 2,500 free calls/day; Class C (listing files, etc.): 2,500 free calls/day | [Transaction Pricing Docs](https://www.backblaze.com/cloud-storage/transaction-pricing) |

---

## 2. Important Notes

1. **Best Practice for Free Image Hosting**: Set your Backblaze B2 bucket to public and front it with [Cloudflare CDN](./cloudflare.md) (using a custom domain and Transform Rules to hide the path prefix) to achieve **zero-cost image hosting with 10 GB free storage and unlimited egress**.
2. **Spending Caps & Alerts**: Without a card on file, hitting the free limit only triggers throttling with no unexpected charges; if you add a payment method later, configure hard caps (e.g., $0 or $1) for daily storage, downloads, and transactions on the `Caps & Alerts` console page.
