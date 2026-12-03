# Zero-Cost Static Sites, Tech Blogs & Open-Source Docs Guide

> [中文](../../zh/dev/static-site-blog.md) | **English**

Pairing static site generators (SSGs such as Astro, VitePress, Docusaurus, Hugo, Hexo, and Next.js Static Export) with modern edge hosting and backendless widgets makes it effortless to run a **100% free, globally fast, zero-maintenance** blog, portfolio, product landing page, or open-source documentation site.

---

## 1. End-to-End Backendless Static Site Architecture

```mermaid
flowchart LR
    GIT["GitHub / GitLab Repo"] --> BUILD["CI Auto-Build (Pages / Actions)"]
    CMS["Sanity / Contentful CMS"] -.Webhook triggers rebuild.-> BUILD
    BUILD --> CDN["Edge Static Hosting (Cloudflare Pages / EdgeOne / GitHub Pages)"]
    CDN --> USER["Visitor Browser"]
    USER --> SEARCH["Full-Text Search (Algolia DocSearch)"]
    USER --> COMMENT["Comments (Giscus)"]
    USER --> FORM["Contact Forms (Web3Forms / Formspree)"]
    USER --> IMG["Images & Video (R2 / B2 / Mux)"]
```

---

## 2. Multi-Dimensional Hosting Platforms Comparison

| Platform | Free Bandwidth & Traffic | Build & Concurrency Limits | Dynamic Extensions (SSR / Functions) | Commercial & Card Policy | Best Fit | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** | **Unlimited bandwidth & requests** | 500 builds/mo, 1 concurrent build | Native Pages Functions / Workers (100k req/day) | **Commercial OK** · No card | Best all-rounder: blogs, SaaS landing pages, high-traffic docs | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Vercel (Hobby)** | 100 GB/mo | ~100 hrs/mo | Fluid Compute 1M invocations/mo | **Strictly non-commercial** · No card | Personal portfolios, non-commercial Next.js showcases | [Guide](../providers/vercel.md) · [Pricing](https://vercel.com/pricing) |
| **GitHub Pages** | 100 GB/mo soft limit | 10 builds/hr, 1 GB site cap | Pure static (pair with Actions) | Free & commercial for public repos · No card | Open-source docs, zero-config personal blogs | [Guide](../providers/github.md) · [Pricing](https://github.com/pricing) |
| **Tencent Cloud EdgeOne Pages** | **Unlimited bandwidth & requests** | Free-tier hosting | Edge functions supported (plan-based) | Personal/non-profit · **KYC / ICP for CN nodes** | ICP-filed domains targeting Mainland China latency | [Guide](../providers/tencent-cloud.md) · [EdgeOne](https://edgeone.ai/) |
| **Netlify** | 300 shared Credits (20 Credits/GB) | Prod deploy costs 15 Credits; Previews free | Functions + Built-in Forms | Commercial OK · No card | Sites relying on Deploy Previews & built-in Forms | [Guide](../providers/netlify.md) · [Pricing](https://www.netlify.com/pricing/) |
| **Azure Static Web Apps** | 100 GB/mo | 12 builds/mo (up to 10 apps) | Integrated Azure Functions (1M req/mo) | Commercial OK · **Card required** (Student no-card) | Teams already on Azure needing Functions APIs | [Guide](../providers/azure.md) · [Pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/static/) |

---

## 3. Backendless Widgets by Feature

| Need | Recommended Free Pick | Free Tier Highlights | Card / Gate | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Headless CMS** | **Sanity** (Top pick) / Contentful | Sanity: 20 free seats + 1M CDN requests + 100 GB storage/bandwidth | No card | [Sanity](../providers/sanity.md) ([Pricing](https://www.sanity.io/pricing)) · [Contentful](../providers/contentful.md) ([Pricing](https://www.contentful.com/pricing/)) |
| **Site-Wide Search** | **Algolia DocSearch** / Build | Free unlimited DocSearch for open-source docs; 10k searches/mo for general sites | Open-source approval for DocSearch | [Algolia](../providers/algolia.md) · [DocSearch](https://docsearch.algolia.com/) |
| **Article Comments** | **Giscus** | Powered by GitHub Discussions; 100% forever free & ad-free | No card (GitHub login to comment) | [Giscus](../providers/giscus.md) · [Official Site](https://giscus.app/) |
| **Contact / Feedback Forms** | **Web3Forms** / Formspree | Web3Forms: no signup, 250 submissions/mo; Formspree: 50/mo | No card | [Web3Forms](../providers/web3forms.md) ([Pricing](https://web3forms.com/pricing)) · [Formspree](../providers/formspree.md) ([Plans](https://formspree.io/plans)) |
| **Traffic & Analytics** | **Cloudflare Web Analytics** / **PostHog** | Cloudflare: unlimited cookie-free analytics; PostHog: 1M events/mo | No card | [Cloudflare](../providers/cloudflare.md) · [PostHog](../providers/posthog.md) ([Pricing](https://posthog.com/pricing)) |
| **Demo Videos & Image Hosting** | **Cloudflare R2** / **Backblaze B2** + **Mux** | 10 GB zero-egress image hosting + Mux 10 free videos (100k min/mo) | Card for R2; B2 & Mux card-free | [Image Hosting](./free-image-hosting.md) · [Mux](../providers/mux.md) ([Pricing](https://www.mux.com/pricing)) |

---

## 4. Production-Ready Code Snippets

### A. Backendless Contact Form (Web3Forms + Honeypot Spam Protection)
```html
<form action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
  <!-- Hidden honeypot field to trap bots -->
  <input type="checkbox" name="botcheck" style="display: none;" />
  <input type="text" name="name" placeholder="Your Name" required />
  <input type="email" name="email" placeholder="Your Email" required />
  <textarea name="message" placeholder="Your Message" required></textarea>
  <input type="hidden" name="redirect" value="https://yourdomain.com/thanks" />
  <button type="submit">Send Message</button>
</form>
```

### B. Auto-Deploy Open-Source Docs to Cloudflare Pages (GitHub Actions)
When your repository uses multi-step builds (or needs to bypass Pages' free concurrent build limits), compile in [GitHub Actions](../providers/github.md) and push the output via `wrangler`:
```yaml
name: Deploy to Cloudflare Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci && npm run build
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=my-docs
```

---

## 5. Recommended Combos & Key Pitfalls

- **Minimalist Tech Blog**: `Astro / Hugo` + [GitHub](../providers/github.md) + [Cloudflare Pages](../providers/cloudflare.md) + [Giscus](../providers/giscus.md) + [Backblaze B2 Image Hosting](../providers/backblaze.md).
- **Official Open-Source Docs**: `VitePress / Docusaurus` + [GitHub Actions](../providers/github.md) + [Cloudflare Pages](../providers/cloudflare.md) + [Algolia DocSearch](../providers/algolia.md).
- **Commercial Product / Marketing Landing Page**: `Astro / Next.js` + [Cloudflare Pages](../providers/cloudflare.md) + [Sanity CMS](../providers/sanity.md) (always enable `useCdn: true`) + [Web3Forms](../providers/web3forms.md) + [PostHog](../providers/posthog.md) + [Mux](../providers/mux.md).

**Key Pitfalls**:
1. **Don't Let High-Res Images Drain Your Bandwidth**: When hosting on Vercel, Netlify, or GitHub Pages, offload large images to [Zero-Cost Image Hosting](./free-image-hosting.md).
2. **Always Protect Static Forms Against Spam**: Enable both Honeypot fields and hCaptcha / Cloudflare Turnstile so bots don't burn through your monthly submission quota.
3. **Debounce Search Inputs**: When using Algolia Build's free tier, add a `300ms` debounce on the frontend so each keystroke doesn't consume a search credit.

---

## 6. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Official Docs |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | [cloudflare.md](../providers/cloudflare.md) | [Plans](https://www.cloudflare.com/plans/) | [Developer Platform](https://www.cloudflare.com/plans/developer-platform/) |
| **Vercel** | [vercel.md](../providers/vercel.md) | [Pricing](https://vercel.com/pricing) | [Hobby Plan Docs](https://vercel.com/docs/plans/hobby) |
| **GitHub** | [github.md](../providers/github.md) | [Pricing](https://github.com/pricing) | [GitHub Docs](https://docs.github.com/) |
| **Netlify** | [netlify.md](../providers/netlify.md) | [Pricing](https://www.netlify.com/pricing/) | [Credits Billing Docs](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **Tencent Cloud EdgeOne** | [tencent-cloud.md](../providers/tencent-cloud.md) | [EdgeOne](https://edgeone.ai/) | [Tencent Cloud Free](https://cloud.tencent.com/act/free) |
| **Azure Static Web Apps** | [azure.md](../providers/azure.md) | [Pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/static/) | [Overview](https://azure.microsoft.com/en-us/products/app-service/static) |
| **Sanity / Contentful** | [sanity.md](../providers/sanity.md) · [contentful.md](../providers/contentful.md) | [Sanity](https://www.sanity.io/pricing) · [Contentful](https://www.contentful.com/pricing/) | [Sanity Limits](https://www.sanity.io/docs/technical-limits) · [Contentful Limits](https://www.contentful.com/developers/docs/technical-limits/) |
| **Algolia / Giscus** | [algolia.md](../providers/algolia.md) · [giscus.md](../providers/giscus.md) | [Algolia](https://www.algolia.com/pricing/) · [Giscus](https://giscus.app/) | [DocSearch](https://docsearch.algolia.com/) · [Giscus GitHub](https://github.com/giscus/giscus) |
| **Web3Forms / Formspree / Mux** | [web3forms.md](../providers/web3forms.md) · [formspree.md](../providers/formspree.md) · [mux.md](../providers/mux.md) | [Web3Forms](https://web3forms.com/pricing) · [Formspree](https://formspree.io/plans) · [Mux](https://www.mux.com/pricing) | [Web3Forms Docs](https://docs.web3forms.com/) · [Mux Docs](https://www.mux.com/docs) |

---

## Related Guides
- [Zero-Cost Image Hosting & Media Acceleration Guide](./free-image-hosting.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
