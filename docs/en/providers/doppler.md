# Doppler Free Tier Guide (Developer Plan)

> [中文](../../zh/providers/doppler.md) | **English**

[Doppler](https://www.doppler.com/) is an established Universal Secrets Manager known for its streamlined CLI and automatic multi-platform syncing, well suited for solo developers and small startups (up to 5 members) managing secrets across environments.

> **Notes**
> - Official Pricing & Docs: [Doppler Pricing](https://www.doppler.com/pricing) · [Official Limits Docs](https://docs.doppler.com/docs/start)
> - The **Developer free plan** requires no credit card.

---

## 1. Developer Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Team Members (Users)** | Up to **5 users** | [Pricing Page](https://www.doppler.com/pricing) |
| **Projects & Environments** | Up to **10 projects**; up to **4 environments** per project (e.g., Dev / Staging / Prod) | [Limits Docs](https://docs.doppler.com/docs/start) |
| **Syncs & Webhooks** | Up to **5** external platform Syncs (e.g., Vercel / GitHub Actions / Cloudflare) and **5** Webhooks | [Limits Docs](https://docs.doppler.com/docs/start) |
| **Logs & Rate Limits** | **3-day** activity audit log retention; API rate limit approx. 240 reads/minute | [Limits Docs](https://docs.doppler.com/docs/start) |

---

## 2. Important Notes

1. **Comparison with Infisical**: Doppler offers a clean UI and rock-solid out-of-the-box sync integrations, and its 5 free seats don't consume project quotas, though it caps at 10 projects and 5 Syncs. If you need unlimited projects or future self-hosting, compare with [Infisical](./infisical.md).
2. **Zero-`.env` injection locally and in CI**: Install the `doppler` CLI locally to inject environment variables via `doppler run -- npm run dev`, and use read-only Service Tokens in CI/CD to pull environment configs without committing plaintext secrets to Git.
3. **Upgrade threshold**: The paid Team plan is billed per seat (starting around $21/user/month), unlocking unlimited projects, unlimited syncs, and longer audit log retention.
