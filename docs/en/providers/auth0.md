# Auth0 Free Tier Guide (Free Plan)

> [中文](../../zh/providers/auth0.md) | **English**

[Auth0](https://auth0.com/) (by Okta) is a widely adopted enterprise and full-stack identity authentication and authorization platform (IDaaS), with native support for OAuth 2.0 / OIDC, SAML, social login, passwordless authentication, and customizable authentication flows (Actions).

> **Note**
> - Official Pricing & Docs: [Auth0 Pricing](https://auth0.com/pricing) · [Developer Documentation](https://auth0.com/docs)
> - No credit card required; the Free plan supports up to **25,000 MAU** along with foundational enterprise features.

---

## 1. Free Plan Quota Details

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Active Users (MAU)** | Up to **25,000 MAU** (including passwordless and mainstream social logins) | [Pricing](https://auth0.com/pricing) |
| **Social & Passwordless Login** | Unlimited social identity providers (Google, GitHub, Apple, etc.) and password/magic-link login | [Identity Providers Docs](https://auth0.com/docs/authenticate/identity-providers) |
| **Enterprise Connections** | Includes **1** free enterprise SSO connection (e.g., SAML / Microsoft Entra ID / Okta) | [Pricing](https://auth0.com/pricing) |
| **Organizations (Multi-Tenancy)** | Up to **5** Organizations | [Organizations Docs](https://auth0.com/docs/manage-users/organizations) |
| **Custom Domains** | Supports custom authentication domains (requires credit card verification, still covered under the Free tier) | [Custom Domains Docs](https://auth0.com/docs/customize/custom-domains) |
| **Management API Rate Limit** | Approx. **2 requests/second** (with burst allowance); 2-day log retention | [Entity Limit Policy Docs](https://auth0.com/docs/troubleshoot/customer-support/operational-policies/entity-limit-policy) |

---

## 2. Important Notes

1. **Comparison with Clerk**: Auth0's free tier includes 1 enterprise SSO connection and a mature multi-language full-stack ecosystem (backend microservices, mobile, and traditional web). If you are building primarily with Next.js and want a 50,000 MRU quota with minimal pre-built UI, compare with [Clerk](./clerk.md).
2. **M2M (Machine-to-Machine) Token Limits**: The Free plan has a monthly cap on M2M token issuance (typically 1,000 tokens/month). Be sure to cache and reuse tokens for high-frequency internal microservice authentication.
