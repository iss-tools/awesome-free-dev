# Brevo Free Tier Guide (Free Plan)

> [中文](../../zh/providers/brevo.md) | **English**

[Brevo](https://www.brevo.com/) (formerly Sendinblue) is an all-in-one email delivery and marketing automation platform supporting both transactional emails (SMTP / REST API) and bulk marketing campaigns, offering a generous free tier of **300 emails/day (~9,000/month)**.

> **Notes**
> - Official pricing & docs: [Brevo Pricing](https://www.brevo.com/pricing/) · [Developer API Docs](https://developers.brevo.com/)
> - No credit card required; suitable for signup verification codes, order notifications, and small mailing lists.

---

## 1. Free Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Email Sending Quota** | **300 emails/day** (shared across transactional and marketing emails, ~**9,000 emails/month**; unused daily quota does not roll over) | [Pricing Comparison](https://www.brevo.com/pricing/) |
| **Contacts Storage** | Store up to **100,000** contacts | [Pricing Comparison](https://www.brevo.com/pricing/) |
| **Integration Methods** | Supports standard **SMTP relay**, **REST API**, Webhooks, and customizable email templates | [API Docs](https://developers.brevo.com/docs/getting-started) |
| **Automation Workflows** | Basic automation workflows for up to **2,000** contacts | [Pricing Comparison](https://www.brevo.com/pricing/) |
| **Team Seats** | **1** user seat | [Pricing Comparison](https://www.brevo.com/pricing/) |

---

## 2. Important Notes

1. **Footer Branding**: Marketing emails sent on the Free plan include a "Sent with Brevo" footer badge by default (removable on paid plans).
2. **Sender Domain Authentication**: Before going live, be sure to configure SPF, DKIM, and DMARC records for your custom domain to prevent emails from landing in spam.
3. **Complementary to Resend**: Compared to [Resend](./resend.md) (100 emails/day, 3,000/month), Brevo provides 3x the free daily sending volume and supports direct SMTP relay; choose Resend if you prefer React Email and a minimalist modern DX.
