# UploadThing Free Tier Guide (Free Plan)

> [中文](../../zh/providers/uploadthing.md) | **English**

[UploadThing](https://uploadthing.com/) is a full-stack file upload service built by Ping Labs for **TypeScript / Next.js / React** developers. It eliminates the hassle of configuring S3 IAM policies, presigned URLs, and CORS manually, offering end-to-end type-safe upload components and server callbacks.

> **Notes**
> - Official pricing & docs: [UploadThing Pricing](https://uploadthing.com/pricing) · [Official Quickstart Docs](https://docs.uploadthing.com/)
> - No credit card required for the Free Plan; great for quickly adding avatar, attachment, and image uploads to a Next.js SaaS.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Storage** | **2 GB** total storage (shared across all apps in the account) | [Pricing Comparison](https://uploadthing.com/pricing) |
| **Upload & Download Traffic** | **Unlimited uploads & downloads** (subject to fair use) | [Pricing Comparison](https://uploadthing.com/pricing) |
| **Audit Logs** | **7-day** retention | [Pricing Comparison](https://uploadthing.com/pricing) |
| **Core Features** | Custom file type & size validation, server-side webhook callbacks on upload completion, built-in Dropzone / Button React components | [Official Docs](https://docs.uploadthing.com/) |

---

## 2. Important Notes

1. **Public URLs by default on the Free Plan**: Private Files and custom region selection require upgrading to a paid plan (starting at $10/month with 100 GB storage). Never store confidential documents on the free tier.
2. **Comparison with R2 / B2**: UploadThing shines in Next.js integration speed (frontend & backend upload auth wired up in 10 minutes). If you need larger free storage (10 GB) and full custom domain control, check out [Cloudflare R2](./cloudflare.md) or [Backblaze B2](./backblaze.md).
