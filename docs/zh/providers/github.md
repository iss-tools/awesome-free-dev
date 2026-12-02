# GitHub 免费额度指南（GitHub Free）

> **中文** | [English](../../en/providers/github.md)

[GitHub](https://github.com/) 不仅是全球最大的代码托管平台，其 **GitHub Free** 计划还附带了非常可观的 CI/CD（Actions）、静态网站托管（Pages）、云端开发环境（Codespaces）与 AI 辅助编程（Copilot Free）免费额度。

> **说明**
> - 官方方案对比：[GitHub Pricing](https://github.com/pricing) · [GitHub Docs](https://docs.github.com/)
> - **绑卡与商用**：无需绑定信用卡即可注册并使用全部免费额度（支持商用私有项目）；开源（Public）仓库在 Actions 与 Pages 上享有**完全免费且不限额**的优待。

---

## 1. 代码托管、静态站点与制品库

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **Git 仓库与协作** | **无限**公开与私有仓库；**无限**协作者（Collaborators） | [GitHub 方案说明](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) |
| **[GitHub Pages](https://pages.github.com/)** | **公开仓库免费**托管静态站点（支持自定义域名与自动 HTTPS）；软限制单站点 1 GB、每月 100 GB 带宽、每小时 10 次构建（私有仓库发布需 Pro 及以上） | [Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) |
| **[GitHub Packages](https://github.com/features/packages)** | 私有包 **500 MB** 存储空间；每月 **1 GB** 流量（公开包免费） | [Packages 计费](https://docs.github.com/en/billing/concepts/product-billing/github-packages) |

---

## 2. CI/CD、云端 IDE 与 AI 编程

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[GitHub Actions](https://github.com/features/actions)** | **公开仓库：标准托管 Runner 完全免费不限时**；**私有仓库：每月 2,000 分钟**（以 Linux 计；Windows 2 倍扣减、macOS 10 倍扣减）+ **500 MB** 产物存储 | [Actions 计费](https://docs.github.com/en/billing/concepts/product-billing/github-actions) |
| **[GitHub Codespaces](https://github.com/features/codespaces)** | 个人账号每月免费 **120 核小时**（例如 2 核机器可运行 **60 小时/月**）+ **15 GB-月** 存储空间 | [Codespaces 计费](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) |
| **[GitHub Copilot Free](https://github.com/features/copilot)** | 面向个人开发者提供免费入门层，包含基础代码补全与对话额度（高级模型与 Agent 模式受限于月度 AI Credits / 配额） | [Copilot 方案](https://github.com/features/copilot/plans) |

---

## 3. 学生专属福利（GitHub Education）

在校学生通过 [GitHub Education（Student Developer Pack）](https://education.github.com/pack) 认证后，可额外免费获得：
- **GitHub Pro**（含私有仓库 GitHub Pages、3,000 分钟/月 Actions、180 核小时 Codespaces）
- **GitHub Copilot Pro** 免费使用权
- 以及多家合作厂商（域名、云服务、JetBrains IDE 等）的长期学生优惠礼包。

---

## 4. 使用注意事项

1. **Codespaces 闲置存储也计费**：即使 Codespace 处于停止状态，只要未删除，其占用的磁盘空间仍会持续计入每月 15 GB 免费存储额度，用完建议及时清理。
2. **Actions 私有仓库系统倍率**：私有仓库若在 workflow 中使用 `macos-latest`，每跑 1 分钟会扣除 10 分钟免费额度，优先选用 `ubuntu-latest` 最省额度。
3. **服务变更说明**：早期的独立服务 GitHub Models 已于 2026 年 7 月下线，相关 AI 体验已整合至 GitHub Copilot 与 Azure AI Foundry。
