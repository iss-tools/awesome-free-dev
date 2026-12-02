# Auth0 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/auth0.md)

[Auth0](https://auth0.com/)（Okta 旗下）是企业级与全栈应用广泛使用的身份认证与授权平台（IDaaS），原生支持 OAuth 2.0 / OIDC、SAML、社交登录、无密码登录以及自定义认证流（Actions）。

> **说明**
> - 官方定价与文档：[Auth0 Pricing](https://auth0.com/pricing) · [官方开发者文档](https://auth0.com/docs)
> - 无需绑定信用卡，Free 计划即可支持最高 **25,000 MAU** 与基础企业级特性。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月活跃用户（MAU）** | 最多 **25,000 MAU**（含无密码登录与主流社交登录） | [定价](https://auth0.com/pricing) |
| **社交登录与无密码登录** | 支持不限数量的社交登录提供商（Google、GitHub、Apple 等）与密码/魔法链接登录 | [登录方式文档](https://auth0.com/docs/authenticate/identity-providers) |
| **企业级连接（Enterprise Connections）** | 免费包含 **1 个**企业级 SSO 连接（如 SAML / Microsoft Entra ID / Okta） | [定价](https://auth0.com/pricing) |
| **多租户组织（Organizations）** | 最多 **5 个** Organizations | [Organizations 文档](https://auth0.com/docs/manage-users/organizations) |
| **自定义域名（Custom Domains）** | 支持自定义认证域名（需验证信用卡，仍归属免费层范围） | [自定义域名文档](https://auth0.com/docs/customize/custom-domains) |
| **Management API 限速** | 约 **2 次请求/秒**（含突发缓冲）；日志保留 2 天 | [实体与限速文档](https://auth0.com/docs/troubleshoot/customer-support/operational-policies/entity-limit-policy) |

---

## 2. 使用注意事项

1. **与 Clerk 对比**：Auth0 免费层支持 1 个企业 SSO 与多语言全栈生态（后端微服务、移动端、传统 Web 均成熟）；若主打 Next.js 且追求 50,000 MRU 额度与极简预制 UI，可对比查看 [Clerk](./clerk.md)。
2. **M2M（机器对机器）Token 限额**：免费计划对 M2M Token 发放有月度上限（通常 1,000 次/月），内部高频微服务鉴权务必做好 Token 缓存复用。
