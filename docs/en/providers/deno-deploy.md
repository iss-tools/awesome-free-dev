# Deno Deploy Free Tier Guide (Free Plan)

> [中文](../../zh/providers/deno-deploy.md) | **English**

[Deno Deploy](https://deno.com/deploy) is Deno's official globally distributed edge compute platform built on V8 Isolates. It runs TypeScript, JavaScript, and WebAssembly across dozens of global edge locations with zero cold starts, and comes with built-in Deno KV and Cron jobs.

> **Notes**
> - Official Pricing & Docs: [Deno Deploy Pricing](https://deno.com/deploy/pricing) · [Official Platform Docs](https://docs.deno.com/deploy/)
> - No credit card required; the Free plan enforces hard limits so you will never incur overage charges.

---

## 1. Free Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Inbound Requests** | **1,000,000 requests/month** | [Pricing & Limits](https://deno.com/deploy/pricing) |
| **Active CPU Time** | **10 hours/month** (counts only actual CPU execution time; waiting on external network I/O does not consume CPU time) | [Pricing & Limits](https://deno.com/deploy/pricing) |
| **Memory Time** | **150 GiB-hours/month** (default ~512–768 MB per app; automatically scales to zero when idle) | [Pricing & Limits](https://deno.com/deploy/pricing) |
| **Outbound Bandwidth (Egress)** | **20 GiB/month** | [Pricing & Limits](https://deno.com/deploy/pricing) |
| **Custom Domains** | Up to **5** custom domains (with automatic HTTPS certificates) | [Domain Configuration](https://docs.deno.com/deploy/reference/domains/) |
| **[Deno KV](https://docs.deno.com/deploy/kv/)** & **[Deno Cron](https://docs.deno.com/deploy/reference/cron/)** | Built-in distributed key-value store and edge cron jobs (zero-ops setup, called directly via standard Deno APIs) | [Deno KV Docs](https://docs.deno.com/deploy/kv/) |

---

## 2. Important Notes

1. **Native TypeScript & Web standards**: Push a GitHub repo for second-level deployment with no complex build setup, plus native compatibility with most npm packages and Node.js APIs.
2. **Active CPU advantage**: Because waiting on network I/O does not count against Active CPU, Deno Deploy excels at AI API proxies, webhook handlers, RSS aggregators, and lightweight SSR sites (such as Fresh, Hono, or Astro).
3. **Per-request limits**: Per-request CPU execution time and response body size are capped by the platform, making heavy computation or long-running media transcoding unsuitable for edge isolates.
