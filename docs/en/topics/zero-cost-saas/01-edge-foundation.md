---
title: "Part 1: Domain, DNS, Edge Hosting & Anti-Abuse Baseline"
description: "Step one of launching a commercial-ready zero-cost SaaS: setting up Cloudflare DNS, Pages, Workers, and Turnstile as your resilient edge entry."
pubDate: 2026-11-28
category: "Cloud & Deployment"
tags: ["Cloudflare", "SaaS", "Serverless", "Full-Stack"]
topic: "zero-cost-saas"
topicTitle: "Building a Commercial Zero-Cost SaaS from Scratch"
topicDescription: "A step-by-step series showing indie developers how to combine free cloud tiers from edge foundation and data layers to production observability."
topicOrder: 1
---

# Part 1: Domain, DNS, Edge Hosting & Anti-Abuse Baseline

> [中文](../../../zh/topics/zero-cost-saas/01-edge-foundation.md) | **English**

Before writing business logic, configuring **DNS, HTTPS, edge hosting, CAPTCHA, and rate limiting** upfront prevents 80% of later migration pain and surprise overage bills.

---

## Core Layer Picks

- **DNS & Security**: [Cloudflare](../../providers/cloudflare.md) (unlimited CDN + free Turnstile CAPTCHA).
- **Frontend & Edge API**: [Cloudflare Pages & Workers](../../providers/cloudflare.md) (commercial-ready, 100k req/day free, $5/mo paid upgrade).
- **Rate-Limiting Cache**: [Upstash Redis](../../providers/upstash.md) (REST-native, protects auth & email endpoints).

For the full blueprint overview, refer to our [Zero-Cost Full-Stack Architecture Guide](../../dev/zero-cost-fullstack.md).
