# Formspree Free Tier Guide (Free Plan)

> [中文](../../zh/providers/formspree.md) | **English**

[Formspree](https://formspree.io/) is the longest-standing **zero-backend HTML form forwarding service** for static sites (GitHub Pages, Cloudflare Pages, Astro, Hugo, Next.js static exports). Simply add `<form action="https://formspree.io/f/YOUR_ID" method="POST">` directly to your page to forward visitor messages straight to your inbox.

> **Notes**
> - Official Pricing & Docs: [Formspree Pricing](https://formspree.io/plans) · [Official Help Center](https://help.formspree.io/hc/en-us)
> - No credit card required; submissions pause once you exceed the limit without incurring charges.

---

## 1. Free Plan Quota Breakdown

| Category | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Form Submissions** | **50 submissions/month** (shared across all forms under the account) | [Pricing Comparison](https://formspree.io/plans) |
| **Forms & Projects** | **Unlimited** forms and projects; up to **2** notification email addresses | [Pricing Comparison](https://formspree.io/plans) |
| **Submission History** | Dashboard retains the last **30 days** of submission records | [Pricing Comparison](https://formspree.io/plans) |
| **Free Plan Restrictions** | No file uploads (0 GB), custom redirect pages, webhooks, or auto-reply emails | [Pricing Comparison](https://formspree.io/plans) |

---

## 2. Important Notes

1. **Higher Free Quota Alternative**: If 50 submissions/month is not enough, or if you need a free custom post-submission redirect page, consider [Web3Forms](./web3forms.md) first (**250 submissions/month** free and generates a key with no registration required).
2. **Enable Spam Protection**: Be sure to enable Formspree's built-in Honeypot hidden field or reCAPTCHA on your forms to prevent bots from exhausting your 50 monthly submissions.
