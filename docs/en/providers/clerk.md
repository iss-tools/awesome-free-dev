# Clerk Free Tier Guide (Hobby / Free Plan)

> [中文](../../zh/providers/clerk.md) | **English**

[Clerk](https://clerk.com/) is an out-of-the-box user authentication and permissions platform tailored for modern full-stack apps (especially Next.js / React / Remix), featuring polished prebuilt sign-in components, social logins, and multi-tenant organization management.

> **Notes**
> - Official pricing & docs: [Clerk Pricing](https://clerk.com/pricing) · [Official Developer Docs](https://clerk.com/docs)
> - **Credit Card & Overages**: No credit card required for the free tier; uses a hard cap (no overage charges) and has increased the free limit to **50,000 MRU** (billed by Monthly Retained Users, which is friendlier toward one-time signups who never return).

---

## 1. Free (Hobby) Plan Quota Breakdown

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Retained Users (MRU)** | Up to **50,000 MRU** per app (hard cap; users who do not return within 24 hours after signup typically do not count toward MRU) | [Pricing](https://clerk.com/pricing) |
| **Applications** | **Unlimited** applications (unlimited development and production instances) | [Pricing](https://clerk.com/pricing) |
| **Authentication Methods** | Email/password, email OTP, magic links, and major social logins (Google, GitHub, etc.; free plan typically limits the number of social providers) | [Auth Methods Docs](https://clerk.com/docs/authentication/overview) |
| **Dashboard Seats** | Up to **3** team members | [Pricing](https://clerk.com/pricing) |
| **Prebuilt UI Components** | Full support for drop-in components like `<SignIn />`, `<SignUp />`, `<UserButton />`, etc. | [UI Components Docs](https://clerk.com/docs/components/overview) |
| **Audit / Activity Log Retention** | **1 day** retention | [Pricing](https://clerk.com/pricing) |

---

## 2. Important Notes & Free Tier Limits

1. **Non-Removable Branding**: Sign-in pages and components display a "Secured by Clerk" badge at the bottom.
2. **Advanced Security Restrictions**: The free tier does not include MFA, Passkeys, enterprise SSO (SAML), or advanced custom-domain email sender settings.
3. **Upgrade Threshold**: The Pro plan starts at **$25/month**, removing branding, unlocking MFA / Passkeys, and enabling pay-as-you-go pricing for additional MRUs.
