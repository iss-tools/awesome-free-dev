# SonarQube Cloud (formerly SonarCloud) Free Tier Guide

> [中文](../../zh/providers/sonarcloud.md) | **English**

[SonarQube Cloud](https://www.sonarsource.com/products/sonarqube/cloud/) (formerly SonarCloud) is one of the world's most widely used cloud-based static code quality and security vulnerability (SAST) analysis platforms. It supports 30+ programming languages and automatically comments on potential bugs, code smells, and security hotspots directly in GitHub / GitLab Pull Requests.

> **Notes**
> - Official pricing and docs: [SonarQube Cloud Pricing](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) · [Official Docs](https://docs.sonarsource.com/sonarqube-cloud/)
> - **Card & Commercial Use**: No credit card required; open-source public repositories are permanently free with unlimited lines of code, and private repositories include **50,000 lines of code free** (small-scale commercial projects supported).

---

## 1. Free Plan Quota Breakdown

| Repository Type | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Public Open-Source Repositories (Public Projects)** | **Completely free, unlimited lines of code (Unlimited LOC)** | [Pricing Page](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **Private Repositories (Private Projects)** | Free for up to **50,000 lines of code (LOC)** | [Pricing Page](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **Core Capabilities** | Supports 30+ programming languages, automated PR Quality Gate, main branch analysis, and basic SAST security vulnerability detection | [Official Docs](https://docs.sonarsource.com/sonarqube-cloud/) |

---

## 2. Important Notes

1. **Free scanning for small private projects**: Previously, SonarCloud was only free for public repositories; it now includes a 50,000-LOC free quota for private code, which is enough to cover most small-to-medium personal frontend and backend private projects.
2. **Seamless CI integration**: Install the SonarQube Cloud App from the GitHub Marketplace and enable Automatic Analysis to automatically analyze PRs in JS/TS/Python and other languages without writing complex GitHub Actions workflows yourself.
