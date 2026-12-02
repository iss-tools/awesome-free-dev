# Codecov Free Tier Guide (Free Plan)

> [中文](../../zh/providers/codecov.md) | **English**

[Codecov](https://about.codecov.io/) (by Sentry) is a widely used **unit test code coverage reporting and PR feedback tool** for both open-source and commercial projects, automatically generating line-by-line coverage diffs and badges on every pull request.

> **Notes**
> - Official pricing & docs: [Codecov Pricing](https://about.codecov.io/pricing/) · [Official Docs](https://docs.codecov.com/)
> - **Credit Card & Commercial Use**: No credit card required; free forever for public open-source projects, and free for private repositories in **small teams of up to 5 users** (commercial use allowed).

---

## 1. Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Repositories** | **Unlimited public and private repositories** | [Pricing Comparison](https://about.codecov.io/pricing/) |
| **Team Size Limit** | Unlimited contributors for public open-source repos; free for **up to 5 committers (Users)** on private repos | [Pricing Comparison](https://about.codecov.io/pricing/) |
| **Core Features** | GitHub / GitLab / Bitbucket PR coverage comments, coverage badges, CI/CD integration (supports all languages via LCOV / Cobertura / JaCoCo, etc.) | [Quick Start Docs](https://docs.codecov.com/docs/quick-start) |

---

## 2. Important Notes

1. **Tokenless Uploads for Public Repos (Some Scenarios)**: Use the official `codecov/codecov-action` in GitHub Actions to upload coverage in a few lines of YAML (configuring `CODECOV_TOKEN` is still recommended for private repos or high-frequency OSS repos to avoid rate limits).
2. **Open-Source Self-Hosted Option**: Codecov also offers an open-source self-hosted version via Docker Compose for internal deployment by larger teams.
