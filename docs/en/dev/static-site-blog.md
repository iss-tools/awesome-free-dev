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

## 2. Static Hosting Platforms Comparison

| Platform | Free Bandwidth & Traffic | Build Limits | Commercial Use | Best Fit | Details |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** | **Unlimited bandwidth & requests** | 500 builds/mo | Allowed | Best all-rounder: blogs, commercial landing pages, high-traffic docs | [cloudflare.md](../providers/cloudflare.md) |
| **Vercel (Hobby)** | 100 GB/mo | ~100 hrs/mo | **Strictly prohibited** | Personal portfolios, non-commercial Next.js showcases | [vercel.md](../providers/vercel.md) |
| **GitHub Pages** | 100 GB/mo soft limit | 10 builds/hr | Allowed (free for public repos) | Open-source docs, zero-config minimal personal blogs | [github.md](../providers/github.md) |
| **Tencent Cloud EdgeOne Pages** | **Unlimited bandwidth & requests** | Free-tier hosting | Personal / non-profit | ICP-filed domains targeting low-latency Mainland China access | [tencent-cloud.md](../providers/tencent-cloud.md) |
| **Netlify** | 300 shared Credits (20 Credits/GB) | Unlimited build minutes | Allowed | Sites relying on free Deploy Previews and built-in Forms | [netlify.md](../providers/netlify.md) |
| **Azure Static Web Apps** | 100 GB/mo | 12 builds/mo | Allowed | Teams already on Azure needing lightweight Functions API integration | [azure.md](../providers/azure.md) |

---

## 3. Backendless Widgets by Feature

| Need | Recommended Free Pick | Free Tier Highlights | Details |
| :--- | :--- | :--- | :--- |
| **Headless CMS** | **Sanity** (Top pick) / Contentful | Sanity: 20 free seats + 1M CDN requests + 100 GB storage/bandwidth | [sanity.md](../providers/sanity.md) · [contentful.md](../providers/contentful.md) |
| **Site-Wide Search** | **Algolia DocSearch** / Build | Free unlimited DocSearch for open-source tech docs; 10,000 searches/mo for general sites | [algolia.md](../providers/algolia.md) |
| **Article Comments** | **Giscus** | Powered by GitHub Discussions; 100% forever free & ad-free | [giscus.md](../providers/giscus.md) |
| **Contact / Feedback Forms** | **Web3Forms** / Formspree / Netlify Forms | Web3Forms: no signup, 250 submissions/mo + custom redirect; Formspree: 50/mo | [web3forms.md](../providers/web3forms.md) · [formspree.md](../providers/formspree.md) |
| **Traffic & Analytics** | **Cloudflare Web Analytics** / **PostHog** | Cloudflare: unlimited cookie-free privacy analytics; PostHog: 1M events/mo | [cloudflare.md](../providers/cloudflare.md) · [posthog.md](../providers/posthog.md) |
| **Demo Videos & Image Hosting** | **Cloudflare R2** / **Backblaze B2** + **Mux** | 10 GB zero-egress image hosting + Mux 10 free on-demand videos (100k min/mo) | [free-image-hosting.md](./free-image-hosting.md) · [mux.md](../providers/mux.md) |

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

## Related Guides
- [Zero-Cost Image Hosting & Media Acceleration Guide](./free-image-hosting.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
