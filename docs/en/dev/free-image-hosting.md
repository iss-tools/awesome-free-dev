# Zero-Cost Image Hosting, File Upload & Media Acceleration Guide

> [中文](../../zh/dev/free-image-hosting.md) | **English**

For personal blogs, documentation sites, or content-heavy SaaS products, images, videos, and user-uploaded attachments are often the fastest way to burn through free bandwidth. This guide compares mainstream solutions across **storage & egress caps, on-the-fly transforms, custom domains & WAF protection, and card requirements**, paired with production caching and presigned upload recipes.

---

## 1. Zero-Cost Media Delivery Architecture

```mermaid
flowchart LR
    UP["Client Upload (PicList / Presigned Direct Upload / UploadThing)"] --> BUCKET["Object Storage (Cloudflare R2 / Backblaze B2)"]
    BUCKET --> CDN["Cloudflare CDN Edge Caching (Cache Rules + WAF)"]
    CDN --> IMG["Visitor Browser (Cache Hits Consume Zero Class B Reads)"]
```

---

## 2. Multi-Dimensional Comparison of 5 Media Solutions

| Solution | Free Storage & File Size Cap | Free Egress & Request Quota | On-the-Fly Cropping / Format | Custom Domain & Anti-Abuse WAF | Card Required | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare R2 + Custom Domain** | **10 GB/mo**; up to 5 TB via multipart S3 | **$0 egress** (10M Class B reads/mo) | Pair with Cloudflare Images (5k/mo) | **Native custom domain + free WAF rules** | Card required | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Backblaze B2 + Cloudflare CDN** | **10 GB forever**; S3-compatible | **$0 egress** via Bandwidth Alliance (2,500 Class B/day) | Frontend pre-processing or Workers | CNAME + Cloudflare Transform Rules URL rewrite | **No card** | [B2 Guide](../providers/backblaze.md) ([Pricing](https://www.backblaze.com/cloud-storage/pricing)) |
| **UploadThing** | **2 GB**; safe React/Next file router | Unlimited fair-use uploads/downloads | None (focused on type-safe uploads) | Built-in auth callbacks (free files public) | **No card** | [Guide](../providers/uploadthing.md) · [Pricing](https://uploadthing.com/pricing) |
| **Cloudinary** | 25 Credits pool (up to 25 GB); 10 MB free image cap | Shared 25 Credits pool | **Strongest** (smart crop, face focus, AVIF/WebP, video) | Strict Transformations allowlist protection | **No card** | [Guide](../providers/cloudinary.md) · [Pricing](https://cloudinary.com/pricing) |
| **Sanity Asset CDN** | **100 GB**; asset versioning included | **100 GB/mo** CDN traffic + 1M requests | Real-time resize, crop & WebP via query params | Managed global CDN & token access | **No card** | [Guide](../providers/sanity.md) · [Pricing](https://www.sanity.io/pricing) |

> **Dedicated Solution for Demo Videos**: When embedding product demos or VOD tutorials, use **[Mux](../providers/mux.md)** directly ([Pricing](https://www.mux.com/pricing), no card required; 10 free on-demand videos + 100,000 minutes/mo of 1080p adaptive HLS playback).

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
2. **Never serve large videos or installers directly through a traditional image CDN**: Use an R2 custom domain directly or [GitHub Releases](../providers/github.md) ([GitHub Docs](https://docs.github.com/)) for distributing large binaries.
3. **Cloudinary abuse prevention**: Always enable **Strict Transformations** on Cloudinary so only whitelisted named transformations are allowed, preventing attackers from crafting arbitrary width/height query strings to drain transformation credits.

---

## 5. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Docs & Billing Details |
| :--- | :--- | :--- | :--- |
| **Cloudflare R2** | [cloudflare.md](../providers/cloudflare.md) | [Developer Plans](https://www.cloudflare.com/plans/developer-platform/) | [Cloudflare Plans](https://www.cloudflare.com/plans/) |
| **Backblaze B2** | [backblaze.md](../providers/backblaze.md) | [Pricing](https://www.backblaze.com/cloud-storage/pricing) | [Transaction Pricing](https://www.backblaze.com/cloud-storage/transaction-pricing) |
| **UploadThing** | [uploadthing.md](../providers/uploadthing.md) | [Pricing](https://uploadthing.com/pricing) | [UploadThing Docs](https://docs.uploadthing.com/) |
| **Cloudinary** | [cloudinary.md](../providers/cloudinary.md) | [Pricing](https://cloudinary.com/pricing) | [Credits Glossary](https://cloudinary.com/documentation/cloudinary_glossary#credit) |
| **Sanity** | [sanity.md](../providers/sanity.md) | [Pricing](https://www.sanity.io/pricing) | [Technical Limits](https://www.sanity.io/docs/technical-limits) |
| **Mux** | [mux.md](../providers/mux.md) | [Pricing](https://www.mux.com/pricing) | [Mux Docs](https://www.mux.com/docs) |

---

## Related Guides
- [Zero-Cost Static Sites, Tech Blogs & Open-Source Docs](./static-site-blog.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Zero-Cost Push Notifications, Real-Time Messaging & RTC Guide](./messaging-push-rtc.md)
