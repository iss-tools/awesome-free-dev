# Web3Forms Free Tier Guide (Free Plan)

> [中文](../../zh/providers/web3forms.md) | **English**

[Web3Forms](https://web3forms.com/) is a lightweight, backend-free form submission service for static sites. Its signature workflow requires **no login or database setup—just enter your email to get an Access Key** and forward static contact forms straight to your inbox, with a generous free quota of **250 submissions/month**.

> **Notes**
> - Official pricing & docs: [Web3Forms Pricing](https://web3forms.com/pricing) · [Official Integration Docs](https://docs.web3forms.com/)
> - No credit card required; embeds directly into any static HTML, React, Vue, or Astro site.

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Form Submissions** | **250 submissions/month** (unlimited forms and Access Keys) | [Pricing](https://web3forms.com/pricing) |
| **Domains** | **Unlimited domains** (subject to fair use) | [Pricing](https://web3forms.com/pricing) |
| **Spam Protection & Redirects** | Free support for basic spam filtering, Honeypot fields, **hCaptcha**, and **custom success redirect pages** | [Official Docs](https://docs.web3forms.com/) |
| **Free Plan Limitations** | File attachments, Slack/Discord webhooks, auto-responder emails, and Cloudflare Turnstile require upgrading to Pro | [Pricing](https://web3forms.com/pricing) |

---

## 2. Important Notes

1. **Privacy-friendly design**: Web3Forms acts as a lightweight forwarding layer; in basic free mode it does not retain visitor form payloads long-term and forwards submissions directly to your email.
2. **Comparison with Formspree / Netlify Forms**: If your static site is hosted on Netlify, you can use [Netlify Forms](./netlify.md) for free out of the box. For sites deployed on GitHub Pages, Cloudflare Pages, or Vercel, Web3Forms' 250 submissions/month free quota is more generous than [Formspree](./formspree.md) (50 submissions/month).
