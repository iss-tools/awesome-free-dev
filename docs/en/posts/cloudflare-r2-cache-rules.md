---
title: "Cloudflare R2 + Edge Caching in Practice: Keeping Object Storage at $0"
description: "How R2 Class B read quotas actually work and a 3-step Cache Rules + WAF rate-limiting setup to stop scrapers from triggering overage bills."
pubDate: 2026-11-24
category: "Cloud & Deployment"
tags: ["Cloudflare", "R2", "CDN", "Zero Egress", "Security"]
featured: true
---

# Cloudflare R2 + Edge Caching in Practice: Keeping Object Storage at $0

[Cloudflare R2](../providers/cloudflare.md) offers 10 GB/month of storage with zero egress fees, yet many developers overlook its **10M Class B read operations/month** cap. Without proper CDN edge caching, aggressive scrapers can still push you into pay-as-you-go billing.

---

## Core Rule: Keep Traffic at the CDN Edge

When serving R2 via a custom domain (e.g., `assets.example.com`):

- **Cache MISS**: Hits R2 origin and consumes 1 Class B operation.
- **Cache HIT**: Served directly from Cloudflare's edge cache—**0 Class B operations consumed**.

---

## 3-Step Production Setup

1. **Content-hash every filename**: Name uploaded assets with a short hash (e.g., `banner-9f8a2c1d.webp`) so files are safely immutable.
2. **Add an aggressive Cache Rule**: Set `Edge TTL = 1 month` and `Browser TTL = 1 year` for `assets.example.com`.
3. **Apply a free WAF rate-limit rule**: Block single-IP scraping bursts, and review our [Zero-Cost Image Hosting Guide](../dev/free-image-hosting.md) for card-free Backblaze B2 alternatives.
