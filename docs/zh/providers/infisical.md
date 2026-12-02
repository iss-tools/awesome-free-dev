# Infisical 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/infisical.md)

[Infisical](https://infisical.com/) 是开源的现代环境变量与密钥管理平台（Secrets Management），可将 `.env` 配置集中加密托管并自动同步至 GitHub Actions、Vercel、Cloudflare、Docker 与 Kubernetes，同时支持零成本完整自托管。

> **说明**
> - 官方定价与文档：[Infisical Pricing](https://infisical.com/pricing) · [官方文档](https://infisical.com/docs/documentation/getting-started/introduction) · [GitHub 开源仓库](https://github.com/Infisical/infisical)
> - Cloud Free 计划无需绑定信用卡，开源核心（MIT 协议）自托管不限人数。

---

## 1. Cloud Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **身份数（Identities）** | 最多 **5 个身份**（人类用户与机器/CI 服务身份合计） | [定价对比](https://infisical.com/pricing) |
| **项目数量（Projects）** | **不限项目数量** | [定价对比](https://infisical.com/pricing) |
| **原生集成与安全特性** | 支持 100+ 平台同步集成、临时安全链接分享密钥、双因素认证（2FA）与 CLI 本地注入 | [集成文档](https://infisical.com/docs/integrations/overview) |
| **开源自托管** | 自建开源版**无用户数与项目数限制** | [自托管文档](https://infisical.com/docs/self-hosting/overview) |

---

## 2. 使用注意事项

1. **身份额度包含机器账号**：Cloud Free 的 5 个 Identities 包含人类成员与 Machine Identities（CI/CD 读取密钥用的机器凭据），规划团队与自动化流水线时需注意分配；如超过 5 个可部署自托管版。
2. **彻底告别群里发 `.env`**：配合 `infisical run -- npm run dev` 即可在本地零落盘注入开发环境变量。
