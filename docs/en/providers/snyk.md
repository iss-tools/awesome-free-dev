# Snyk Free Tier Guide (Free Plan)

> [中文](../../zh/providers/snyk.md) | **English**

[Snyk](https://snyk.io/) is a developer-first cloud-native application security scanning platform that integrates **open-source dependency vulnerability detection (SCA), static application security testing (SAST), Docker container image scanning, and IaC (Terraform/K8s) configuration auditing**, and can automatically open PRs to fix dependency vulnerabilities.

> **Notes**
> - Official pricing and docs: [Snyk Pricing](https://snyk.io/plans/) · [Official Usage Limits Docs](https://docs.snyk.io/)
> - No credit card required. The Free plan has no limit on the number of developers and is metered by the number of scan tests per product each month.

---

## 1. Free Plan Monthly Scan Quota Breakdown

| Scan Module | Free Quota / Month | Official Docs |
| :--- | :--- | :--- |
| **Snyk Open Source (Dependency Vulnerabilities / SCA)** | **200 tests/month** | [Plan Comparison](https://snyk.io/plans/) |
| **Snyk Code (Static Security Scanning / SAST)** | **100 tests/month** | [Plan Comparison](https://snyk.io/plans/) |
| **Snyk Container (Container Image Scanning)** | **100 tests/month** | [Plan Comparison](https://snyk.io/plans/) |
| **Snyk IaC (Infrastructure as Code Scanning)** | **300 tests/month** | [Plan Comparison](https://snyk.io/plans/) |
| **Active Monitored Projects** | Free tenants are limited to a small number of active monitored projects (e.g., 5 active projects) | [Limits Docs](https://docs.snyk.io/) |

---

## 2. Important Notes

1. **60-day inactivity cleanup policy**: Free tenants with no scans or login activity for over 60 days may be subject to account/data cleanup.
2. **Use with IDE plugins**: Install the Snyk plugin for VS Code or JetBrains to get real-time alerts on third-party dependency CVEs and insecure code snippets while coding.
