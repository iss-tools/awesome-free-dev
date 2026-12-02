# Clerk 免费额度指南（Hobby / Free Plan）

> **中文** | [English](../../en/providers/clerk.md)

[Clerk](https://clerk.com/) 是面向现代全栈应用（尤其是 Next.js / React / Remix）的开箱即用用户认证与权限管理平台，提供精美的预制登录组件、社交登录与多租户组织管理。

> **说明**
> - 官方定价与文档：[Clerk Pricing](https://clerk.com/pricing) · [官方开发者文档](https://clerk.com/docs)
> - **绑卡与超额**：无需绑定信用卡即可开通免费层；采用硬上限保护（超额不扣费），已将免费额度提升至 **50,000 MRU**（按「月留存用户」计费，对注册后不再回访的一次性用户更友好）。

---

## 1. Free（Hobby）计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月留存用户（MRU）** | 每个应用最高 **50,000 MRU**（硬上限；注册后 24 小时内未再次回访的用户通常不计入 MRU） | [定价](https://clerk.com/pricing) |
| **应用数量** | **不限**应用数量（无限开发环境与生产环境实例） | [定价](https://clerk.com/pricing) |
| **登录方式** | 邮箱密码、邮箱验证码、魔法链接，以及主流社交登录（Google、GitHub 等，免费版通常限制社交登录提供商数量） | [认证方式文档](https://clerk.com/docs/authentication/overview) |
| **后台成员（Dashboard Seats）** | 最多 **3 名**团队成员 | [定价](https://clerk.com/pricing) |
| **预制 UI 组件** | 完整支持 `<SignIn />`、`<SignUp />`、`<UserButton />` 等开箱即用组件 | [UI 组件文档](https://clerk.com/docs/components/overview) |
| **审计 / 活动日志保留** | 保留 **1 天** | [定价](https://clerk.com/pricing) |

---

## 2. 使用注意事项与免费版限制

1. **品牌标识不可移除**：登录页面与组件底部会显示 "Secured by Clerk" 标识。
2. **高级安全功能受限**：免费版不支持多因素认证（MFA）、Passkeys、企业级 SSO（SAML）以及自定义域名邮件发件人高级配置。
3. **升级门槛**：Pro 计划从 **$25/月**起，可移除品牌标识、解锁 MFA / Passkeys 并按超额 MRU 弹性计费。
