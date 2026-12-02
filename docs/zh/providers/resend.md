# Resend 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/resend.md)

[Resend](https://resend.com/) 是专为开发者设计的现代邮件发送 API 平台，支持与 [React Email](https://react.email/) 无缝集成，配置简单、送达率高，非常适合事务性邮件（注册验证、重置密码、系统通知）和小型 Newsletter。

> **说明**
> - 官方定价与文档：[Resend Pricing](https://resend.com/pricing) · [官方开发者文档](https://resend.com/docs/introduction)
> - Free 计划无需绑卡，采用**硬限额**（超额后接口直接返回错误，不会产生额外扣费）。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月发送量** | **3,000 封邮件/月** | [定价](https://resend.com/pricing) |
| **日发送上限** | **100 封邮件/天**（硬上限，超额请求直接失败，不会排队延迟发送） | [定价](https://resend.com/pricing) · [速率限制](https://resend.com/docs/api-reference/introduction#rate-limit) |
| **自定义发件域名** | 最多 **3 个**自定义域名（含 SPF / DKIM DNS 配置校验） | [域名文档](https://resend.com/docs/dashboard/domains/introduction) |
| **营销联系人（Broadcasts / Contacts）** | 最多 **1,000 个**联系人与 **3 个**分组（Segments） | [定价](https://resend.com/pricing) |
| **数据与日志保留** | **30 天**（或按最新套餐保留周期，详见官网） | [定价](https://resend.com/pricing) |
| **API 速率限制** | 默认约 **2 次请求/秒**（支持 Batch 批量发送 API） | [API 文档](https://resend.com/docs/api-reference/introduction) |

---

## 2. 使用注意事项

1. **每日 100 封硬上限**：虽然月额度为 3,000 封，但受限于每日 100 封硬上限，不适合一次性群发几百封邮件的活动；如遇突发流量，建议在业务层加队列控制或升级至 Pro 计划（$20/月，50,000 封/月且无每日上限）。
2. **自定义域名必配**：未绑定自己域名时，使用测试域名 `onboarding@resend.dev` 只能向账号注册邮箱本人发信；上线前务必完成自定义域名的 DNS 验证。
