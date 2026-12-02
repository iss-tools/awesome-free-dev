# GitHub Free Tier Guide (GitHub Free)

> [中文](../../zh/providers/github.md) | **English**

[GitHub](https://github.com/) is not only the world's largest code hosting platform, its **GitHub Free** plan also includes generous free quotas for CI/CD (Actions), static site hosting (Pages), cloud development environments (Codespaces), and AI-assisted coding (Copilot Free).

> **Notes**
> - Official Plan Comparison: [GitHub Pricing](https://github.com/pricing) · [GitHub Docs](https://docs.github.com/)
> - **Billing & Commercial Use**: No credit card required to sign up and use all free quotas (private commercial projects are allowed); public open-source repositories receive **completely free, unlimited** benefits on Actions and Pages.

---

## 1. Code Hosting, Static Sites & Package Registries

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Git Repositories & Collaboration** | **Unlimited** public and private repositories; **unlimited** collaborators | [GitHub's Plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) |
| **[GitHub Pages](https://pages.github.com/)** | **Free static site hosting for public repositories** (with custom domains and automatic HTTPS); soft limits of 1 GB per site, 100 GB bandwidth/month, and 10 builds/hour (publishing from private repos requires Pro or above) | [Pages Limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) |
| **[GitHub Packages](https://github.com/features/packages)** | **500 MB** storage and **1 GB/month** data transfer for private packages (free for public packages) | [Packages Billing](https://docs.github.com/en/billing/concepts/product-billing/github-packages) |

---

## 2. CI/CD, Cloud IDE & AI Coding

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[GitHub Actions](https://github.com/features/actions)** | **Public repos: standard hosted runners are completely free and unlimited**; **Private repos: 2,000 minutes/month** (counted in Linux minutes; Windows consumes 2x, macOS consumes 10x) + **500 MB** artifact storage | [Actions Billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) |
| **[GitHub Codespaces](https://github.com/features/codespaces)** | **120 core hours/month** for personal accounts (e.g., **60 hours/month** on a 2-core machine) + **15 GB-month** storage | [Codespaces Billing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) |
| **[GitHub Copilot Free](https://github.com/features/copilot)** | Free entry tier for individual developers, including basic code completion and chat quotas (advanced models and Agent mode are subject to monthly AI Credits / quotas) | [Copilot Plans](https://github.com/features/copilot/plans) |

---

## 3. Student Benefits (GitHub Education)

Verified students through the [GitHub Education (Student Developer Pack)](https://education.github.com/pack) receive additional free benefits:
- **GitHub Pro** (including GitHub Pages for private repos, 3,000 Actions minutes/month, and 180 core hours of Codespaces)
- Free access to **GitHub Copilot Pro**
- Long-term student discount bundles from partner vendors (domains, cloud services, JetBrains IDEs, etc.).

---

## 4. Important Notes

1. **Idle Codespaces Storage Still Counts**: Even when a Codespace is stopped, its disk usage continues counting toward your 15 GB monthly free storage quota until deleted—clean up unused Codespaces promptly.
2. **Actions OS Multipliers for Private Repos**: Using `macos-latest` in a private repository workflow deducts 10 minutes per 1 minute of runtime; prefer `ubuntu-latest` to conserve your quota.
3. **Service Change Notice**: The earlier standalone GitHub Models service was retired in July 2026, with its AI capabilities consolidated into GitHub Copilot and Azure AI Foundry.
