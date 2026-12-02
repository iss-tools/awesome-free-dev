# Zero-Cost Image Hosting, File Upload & Media Acceleration Guide

> [中文](../../zh/dev/free-image-hosting.md) | **English**

For personal blogs, documentation sites, or content-heavy SaaS products, images, videos, and user-uploaded attachments are often the fastest way to burn through free bandwidth. This guide compares **5 mainstream zero-cost image hosting and media solutions** and provides practical patterns for cache-based abuse protection, URL path rewriting, and presigned direct uploads.

---

## 1. Zero-Cost Media Delivery Architecture

```mermaid
flowchart LR
    UP["Client Upload (PicList / Presigned Direct Upload / UploadThing)"] --> BUCKET["Object Storage (Cloudflare R2 / Backblaze B2)"]
    BUCKET --> CDN["Cloudflare CDN Edge Caching (Cache Rules + WAF)"]
    CDN --> IMG["Visitor Browser (Cache Hits Consume Zero Class B Reads)"]
```

---

## 2. Comparison of Five Major Solutions

| Solution | Free Storage | Free Egress Bandwidth | Dynamic Cropping / Format Conversion | Card Required | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Cloudflare R2](../providers/cloudflare.md) + Custom Domain** | **10 GB/mo** | **Zero egress fees** (10M Class B reads/mo) | Pair with Cloudflare Images (5,000/mo) | Card required | Best overall experience; ideal for blog image hosting and commercial SaaS storage |
| **[Backblaze B2](../providers/backblaze.md) + [Cloudflare CDN](../providers/cloudflare.md)** | **10 GB forever** | **Zero egress fees** via Cloudflare Bandwidth Alliance | Requires frontend preprocessing or Cloudflare Workers | **No card required** | Top choice for zero-billing-risk image hosting without binding a card |
| **[UploadThing](../providers/uploadthing.md)** | **2 GB** | Unlimited uploads/downloads (fair use) | None (focused on type-safe uploads and callbacks) | **No card required** | Rapid integration of avatar and attachment uploads in Next.js / TypeScript full-stack apps |
| **[Cloudinary](../providers/cloudinary.md)** | 25 Credits pool (up to 25 GB) | Shared 25 Credits pool | **Strongest** (smart cropping, face centering, video transcoding, auto AVIF/WebP) | **No card required** | E-commerce, portfolios, user avatars, and heavy image-processing workloads |
| **[Sanity](../providers/sanity.md) Asset CDN** | **100 GB** | **100 GB/mo** | Built-in real-time resizing and cropping parameters | **No card required** | Hosting media alongside content on sites already using Sanity as their CMS |

> **Dedicated Solution for Demo Videos**: When you need to embed product demo videos or tutorial VOD streams, use **[Mux](../providers/mux.md)** directly (no card required; 10 free on-demand videos + 100,000 minutes/month of 1080p adaptive HLS playback).

---

## 3. Recommended Production Configurations

### Architecture A: Cloudflare R2 Aggressive Caching + WAF Abuse Protection
1. Create a bucket in Cloudflare R2 and bind a custom subdomain (e.g., `img.example.com`).
2. Create a **Cache Rule** for `img.example.com` (using content-hashed filenames for immutable long-term caching):
   - Match condition: `Hostname equals img.example.com`
   - Cache policy: `Eligible for cache` -> set Edge TTL to `1 month` (or `1 year`), and Browser TTL to `1 year`.
3. Create **WAF Custom Rules** (5 free rules): rate-limit abnormally high-frequency single-IP requests, or enable Referer hotlink protection on core image assets as needed.

> **Key Quota-Saving Principle**: Requests hitting the Cloudflare CDN edge cache **consume zero of your 10M monthly R2 Class B read operations**, simultaneously speeding up delivery and protecting against malicious traffic spikes that could incur charges.

### Architecture B: Backblaze B2 + Cloudflare (Card-Free Image Host URL Rewriting)
1. Create a Public Bucket in [Backblaze B2](../providers/backblaze.md) (for example, `my-blog-assets`) and note its Friendly URL hostname (e.g., `f005.backblazeb2.com`).
2. Add a CNAME record in Cloudflare DNS: `img.example.com -> f005.backblazeb2.com`, with **Proxied (orange cloud) enabled**.
3. Under Cloudflare **Rules -> Transform Rules -> Rewrite URL**, add a path rewrite rule to hide the B2 path prefix:
   ```text
   Match condition: (http.host eq "img.example.com")
   Dynamic path rewrite: concat("/file/my-blog-assets", http.request.uri.path)
   ```
4. Keep the default free limits under `Caps & Alerts` in the B2 console to guarantee zero risk of unexpected charges.

### Architecture C: Direct Client Uploads for Full-Stack Apps (Bypassing Serverless Memory Bottlenecks)
Neither Vercel Functions (4.5 MB request body limit) nor Cloudflare Workers are suited for proxying large file uploads. The standard pattern is generating an **S3 Presigned PUT URL** on the backend so the browser uploads directly to R2/B2:
```ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

// Issue a 5-minute presigned direct upload URL after backend authentication
export async function createUploadUrl(key: string, contentType: string) {
  const cmd = new PutObjectCommand({ Bucket: "my-bucket", Key: key, ContentType: contentType });
  return getSignedUrl(s3, cmd, { expiresIn: 300 });
}
```

---

## 4. General Optimization Tips

1. **Auto-compress to WebP / AVIF before upload**: Pair PicGo / PicList plugins or frontend `browser-image-compression` to compress and convert images to WebP before uploading (reducing size by 50%–70%), allowing 10 GB of space to easily hold tens of thousands of images.
2. **Never serve large videos or installers directly through a traditional image CDN**: Use an R2 custom domain directly or [GitHub Releases](../providers/github.md) for distributing large binaries.
3. **Cloudinary abuse prevention**: Always enable **Strict Transformations** on Cloudinary so only whitelisted named transformations are allowed, preventing attackers from crafting arbitrary width/height query strings to drain transformation credits.

---

## Related Guides
- [Zero-Cost Static Sites, Tech Blogs & Open-Source Docs](./static-site-blog.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Zero-Cost Push Notifications, Real-Time Messaging & RTC Guide](./messaging-push-rtc.md)
