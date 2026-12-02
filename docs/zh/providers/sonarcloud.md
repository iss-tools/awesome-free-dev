# SonarQube Cloud（原 SonarCloud）免费额度指南

> **中文** | [English](../../en/providers/sonarcloud.md)

[SonarQube Cloud](https://www.sonarsource.com/products/sonarqube/cloud/)（原 SonarCloud）是全球最主流的云端静态代码质量与安全漏洞（SAST）分析平台，支持 30+ 编程语言，自动在 GitHub / GitLab Pull Request 中评论潜在 Bug、代码异味（Code Smells）与安全热点。

> **说明**
> - 官方定价与文档：[SonarQube Cloud Pricing](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) · [官方文档](https://docs.sonarsource.com/sonarqube-cloud/)
> - **绑卡与商用**：无需绑定信用卡即可使用；开源公开仓库永久免费不限行数，私有仓库开放 **50,000 行代码免费额度**（支持小规模商业项目）。

---

## 1. Free 计划额度明细

| 仓库类型 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **公开开源仓库（Public Projects）** | **完全免费、不限代码行数（Unlimited LOC）** | [定价页面](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **私有仓库（Private Projects）** | 免费支持最高 **50,000 行代码（LOC）** | [定价页面](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **核心能力** | 支持 30+ 编程语言、自动 PR 质量门禁（Quality Gate）、主分支分析、基础 SAST 安全漏洞检测 | [官方文档](https://docs.sonarsource.com/sonarqube-cloud/) |

---

## 2. 使用注意事项

1. **免费扫描私有小项目**：过去 SonarCloud 仅对公开仓库免费，现已开放 5 万行私有代码免费额度，足以覆盖绝大多数中小型个人前后端私有项目。
2. **无缝接入 CI**：在 GitHub 市场安装 SonarQube Cloud App 并开启 Automatic Analysis，无需自己写复杂的 GitHub Actions 即可自动分析 JS/TS/Python 等语言 PR。
