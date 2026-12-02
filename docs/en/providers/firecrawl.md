# Firecrawl Free Tier Guide (Free Plan)

> [中文](../../zh/providers/firecrawl.md) | **English**

[Firecrawl](https://www.firecrawl.dev/) is an open-source web scraping and full-site crawling API built for AI and LLM data pipelines, turning dynamically rendered (JavaScript/SPA) pages into clean **Markdown** or extracting structured data via JSON Schema.

> **Notes**
> - Official Pricing & Docs: [Firecrawl Pricing](https://www.firecrawl.dev/pricing) · [Official Docs](https://docs.firecrawl.dev/) · [GitHub Open-Source Repo](https://github.com/mendableai/firecrawl)
> - No credit card required to sign up for the Free plan; you can also self-host the open-source edition.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Free Credits** | **1,000 Credits/month** (check your dashboard's current plan page for whether credits refresh monthly or act as a one-time pool) | [Pricing Page](https://www.firecrawl.dev/pricing) |
| **Credit Consumption Rules** | Single-page `Scrape` and full-site `Crawl`: **1 Credit / page**; `Map`: **1 Credit / call**; `Search`: **2 Credits / 10 results**; JSON structured extraction consumes extra credits | [Pricing & Credits](https://www.firecrawl.dev/pricing) |
| **Concurrency & Rate Limits** | Up to **2 concurrent requests** on the free tier; approx. **10 requests/minute** per endpoint | [Rate Limits Docs](https://docs.firecrawl.dev/rate-limits) |

---

## 2. Important Notes

1. **Use full-site `crawl` carefully**: `crawl` recursively fetches subpages across an entire website. Without a `limit` parameter, a single crawl can wipe out all your free Credits at once—always specify `limit` and an `includePaths` allowlist.
2. **Prefer Jina Reader for simple single pages**: For standard articles without aggressive anti-bot protection, use [Jina AI Reader](./jina-ai.md) (10 million free tokens) first, and save Firecrawl credits for complex pages requiring browser rendering or structured extraction.
