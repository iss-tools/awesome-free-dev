# Cloudinary Free Tier Guide (Free Plan)

> [中文](../../zh/providers/cloudinary.md) | **English**

[Cloudinary](https://cloudinary.com/) is one of the world's most popular platforms for image and video hosting, real-time transformations, and optimization CDN. It supports URL-parameter-based cropping, face-detection centering, automatic WebP/AVIF conversion, watermarking, and video transcoding.

> **Notes**
> - Official pricing & docs: [Cloudinary Pricing](https://cloudinary.com/pricing) · [Credit Billing Docs](https://cloudinary.com/documentation/cloudinary_glossary#credit)
> - The Free plan requires no credit card and uses a **unified monthly Credit pool** flexibly allocated across storage, bandwidth, and transformations.

---

## 1. Monthly Free Credits Breakdown

The Free plan includes **25 Credits** per month. **1 Credit** equals any one of the following resources (freely mixable):

| Resource Dimension | 1 Credit Equivalent | If All 25 Credits Spent on One | Official Docs |
| :--- | :--- | :--- | :--- |
| **Image/Video Transformations** | **1,000** transformations | Up to **25,000/month** | [Pricing Comparison](https://cloudinary.com/pricing) |
| **Managed Storage** | **1 GB** storage | Up to **25 GB** | [Pricing Comparison](https://cloudinary.com/pricing) |
| **CDN Bandwidth** | **1 GB** bandwidth | Up to **25 GB/month** | [Pricing Comparison](https://cloudinary.com/pricing) |
| **Team Users** | Free plan includes up to **3** admin seats | — | [Pricing Comparison](https://cloudinary.com/pricing) |

---

## 2. Important Notes

1. **Rolling 30-Day Quota & Soft Limits**: The Free plan never triggers automatic overage bills; you receive email alerts as you approach or exceed 25 Credits, and sustained overages temporarily restrict media delivery until the next rolling cycle resets or you upgrade.
2. **Prevent Dynamic URL Transformation Abuse**: Avoid passing arbitrary user-controlled width/height parameters directly to Cloudinary URLs (to prevent attackers from exhausting transformation credits with arbitrary dimensions); enable **Strict Transformations** to allow only predefined sizes.
3. **Large File Upload Limits**: The Free plan enforces file size caps on individual uploads (typically 10 MB for images and 100 MB for videos).
