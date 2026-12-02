# Appwrite Cloud Free Tier Guide (Free Plan)

> [中文](../../zh/providers/appwrite.md) | **English**

[Appwrite](https://appwrite.io/) is an open-source full-stack Backend-as-a-Service (BaaS) platform offering an all-in-one backend suite similar to Firebase / Supabase, covering user authentication, document/relational databases, file storage, cloud functions, real-time subscriptions, and multi-language SDKs (Web, Flutter, iOS, Android, etc.).

> **Note**
> - Official Pricing & Docs: [Appwrite Pricing](https://appwrite.io/pricing) · [Developer Documentation](https://appwrite.io/docs)
> - The Free plan requires no credit card, making it great for personal full-stack projects and cross-platform mobile apps; full Docker self-hosting is also supported.

---

## 1. Free Plan Quota Details

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Projects** | Up to **2** projects per organization | [Pricing](https://appwrite.io/pricing) |
| **[Authentication](https://appwrite.io/docs/products/auth)** | **75,000 MAU** (Monthly Active Users); supports email, OAuth social login, anonymous login, and team permissions | [Auth Docs](https://appwrite.io/docs/products/auth) |
| **[Databases](https://appwrite.io/docs/products/databases)** | **500,000 reads** and **250,000 writes** per month | [Databases Docs](https://appwrite.io/docs/products/databases) |
| **[Storage](https://appwrite.io/docs/products/storage)** | **2 GB** storage space (includes built-in image preview and cropping) | [Storage Docs](https://appwrite.io/docs/products/storage) |
| **[Functions](https://appwrite.io/docs/products/functions)** | Up to **2** functions per project; **750,000** executions per month; supports Node.js, Python, Dart, Go, PHP, and other runtimes | [Functions Docs](https://appwrite.io/docs/products/functions) |
| **[Realtime](https://appwrite.io/docs/apis/realtime)** | **2,000,000 messages/month**; up to **250** concurrent connections | [Realtime Docs](https://appwrite.io/docs/apis/realtime) |
| **Bandwidth** | **5 GB/month** | [Pricing](https://appwrite.io/pricing) |

---

## 2. Important Notes

1. **Auto-Pause After 7 Days of Inactivity**: Similar to Supabase, projects on the Free plan are automatically paused after **7 consecutive days with no activity**, requiring you to log in to the console to manually wake them up.
2. **Hard Limits, No Unexpected Bills**: Once any resource limit is hit, the project is temporarily frozen until the next billing cycle or until you manually upgrade to the Pro plan (starting at $25/month)—no unexpected charges occur.
3. **Zero-Lock-In Migration to Self-Hosting**: Because Appwrite's core is completely open-source, you can migrate your growing project to your own VPS (such as [Oracle Cloud](./oracle.md)) anytime.
