# Algolia Free Tier Guide (Build Plan)

> [中文](../../zh/providers/algolia.md) | **English**

[Algolia](https://www.algolia.com/) is a leading hosted full-text search engine delivering millisecond latency, typo tolerance, faceting, and ready-to-use InstantSearch UI components—widely used for documentation sites, blogs, and e-commerce search.

> **Note**
> - Official Pricing & Docs: [Algolia Pricing](https://www.algolia.com/pricing/) · [Developer Documentation](https://www.algolia.com/doc/)
> - The **Build plan is permanently free** (no credit card required, enforced via hard limits). Open-source documentation sites can also apply for the completely free **[Algolia DocSearch](https://docsearch.algolia.com/)** program.

---

## 1. Build Free Plan Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Search Requests** | **10,000 requests/month** | [Pricing Comparison](https://www.algolia.com/pricing/) |
| **Records** | **50,000 records** (max total index storage **1 GB**, up to 10 indices) | [Pricing Comparison](https://www.algolia.com/pricing/) |
| **AI Recommend** | **5,000 requests/month** | [Pricing Comparison](https://www.algolia.com/pricing/) |
| **Crawler** | **5,000** crawled pages per month | [Pricing Comparison](https://www.algolia.com/pricing/) |
| **Open-Source Docs Free Track (DocSearch)** | Eligible public technical documentation sites for open-source projects can join DocSearch for free, with official managed periodic crawling exempt from standard Build plan limits | [DocSearch Website](https://docsearch.algolia.com/) |

---

## 2. Important Notes

1. **Debounce Inputs to Save Requests**: Triggering a search on every keystroke rapidly consumes the 10,000 requests/month quota. Add a `200–300ms` debounce to your frontend search box, or only trigger queries on Enter or after at least 2 characters are typed.
2. **Attribution Requirement**: Using the Build free plan or DocSearch requires displaying the official "Search by Algolia" logo in the search box.
