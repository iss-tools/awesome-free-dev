# Infisical Free Tier Guide (Free Plan)

> [中文](../../zh/providers/infisical.md) | **English**

[Infisical](https://infisical.com/) is an open-source, modern environment variable and secrets management platform that centrally encrypts `.env` configurations and automatically syncs them to GitHub Actions, Vercel, Cloudflare, Docker, and Kubernetes—with full zero-cost self-hosting support.

> **Notes**
> - Official Pricing & Docs: [Infisical Pricing](https://infisical.com/pricing) · [Official Docs](https://infisical.com/docs/documentation/getting-started/introduction) · [GitHub Repository](https://github.com/Infisical/infisical)
> - The Cloud Free plan requires no credit card, and the open-source core (MIT license) allows unlimited users when self-hosted.

---

## 1. Cloud Free Plan Quota Breakdown

| Category | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Identities** | Up to **5 identities** (combined total of human users and machine/CI service identities) | [Pricing Comparison](https://infisical.com/pricing) |
| **Projects** | **Unlimited projects** | [Pricing Comparison](https://infisical.com/pricing) |
| **Native Integrations & Security** | Supports 100+ platform sync integrations, temporary secure secret-sharing links, two-factor authentication (2FA), and CLI local injection | [Integrations Docs](https://infisical.com/docs/integrations/overview) |
| **Open-Source Self-Hosting** | Self-hosted open-source edition has **no user or project limits** | [Self-Hosting Docs](https://infisical.com/docs/self-hosting/overview) |

---

## 2. Important Notes

1. **Identity Quota Includes Machine Accounts**: Cloud Free's 5 Identities cover both human members and Machine Identities (credentials used by CI/CD pipelines to fetch secrets). Plan your team and automation allocation accordingly, or deploy the self-hosted edition if you need more than 5.
2. **Stop Sharing `.env` Files in Chat**: Run `infisical run -- npm run dev` to inject development environment variables directly in memory without writing plaintext files to disk.
