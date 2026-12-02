# Giscus Free Tier Guide (GitHub Discussions-Based Comment System)

> [中文](../../zh/providers/giscus.md) | **English**

[Giscus](https://giscus.app/) is the most popular **completely free, ad-free, zero-database open-source comment system** for personal tech blogs and open-source documentation sites (VitePress / Docusaurus / Astro / Hugo). It leverages **GitHub Discussions** directly under the hood to store comments and emoji reactions.

> **Notes**
> - Official Configurator & Source: [Giscus Configurator](https://giscus.app/zh-CN) · [GitHub Repository](https://github.com/giscus/giscus)
> - **Billing & Credit Card**: No credit card required, **100% free forever, no paid tiers, no backend server or database needed** (just a public GitHub repository).

---

## 1. Free Capabilities & Platform Limits

| Category | Free Capabilities / Platform Limits | Official Docs |
| :--- | :--- | :--- |
| **Cost & Comment Volume** | **Completely free with unlimited comments and site traffic** (backed by GitHub Discussions) | [Giscus Website](https://giscus.app/zh-CN) |
| **API Rate Limits** | Uses the GitHub GraphQL API under the hood, subject to standard GitHub rate limits (**5,000-point query quota** per hour per authenticated user/token—rarely hit by normal blogs) | [GitHub Source Docs](https://github.com/giscus/giscus) |
| **Categories & Threading** | Up to **25** Discussion categories per repository; supports single-level reply threading and native GitHub Reactions | [Giscus Website](https://giscus.app/zh-CN) |
| **Repository Visibility** | The linked GitHub repository **must be set to Public** with Discussions enabled so visitors can read comments without signing in | [Giscus Configurator](https://giscus.app/zh-CN) |

---

## 2. Important Notes

1. **Commenting Requires a GitHub Account**: Visitors can read comments without logging in, but posting comments or adding reactions requires signing in with a GitHub account—making it ideal for developer blogs and open-source docs (though the barrier may be high for non-technical general audiences).
2. **Custom Themes & Self-Hosting**: Includes built-in light/dark and popular documentation site themes, and also supports self-hosting your own Giscus instance.
