# Brevo 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/brevo.md)

[Brevo](https://www.brevo.com/)（原 Sendinblue）是一站式邮件发送与营销自动化平台，同时支持事务性邮件（SMTP / REST API）与群发营销邮件，免费版提供**每天 300 封（每月约 9,000 封）**的高额度。

> **说明**
> - 官方定价与文档：[Brevo Pricing](https://www.brevo.com/pricing/) · [开发者 API 文档](https://developers.brevo.com/)
> - 无需绑定信用卡，适合发送注册验证码、订单通知及小型邮件订阅列表。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **邮件发送额度** | **300 封/天**（事务性邮件与营销邮件共用，约合 **9,000 封/月**；当日未用完不累计结转） | [定价对比](https://www.brevo.com/pricing/) |
| **联系人存储（Contacts）** | 最多存储 **100,000 个**联系人 | [定价对比](https://www.brevo.com/pricing/) |
| **接入方式** | 同时支持标准 **SMTP 中继**与 **REST API**、Webhook 回调、可定制邮件模板 | [API 文档](https://developers.brevo.com/docs/getting-started) |
| **自动化工作流** | 支持最多 **2,000 个**联系人的基础自动化流程 | [定价对比](https://www.brevo.com/pricing/) |
| **团队席位** | **1 名**用户席位 | [定价对比](https://www.brevo.com/pricing/) |

---

## 2. 使用注意事项

1. **底部品牌标识**：Free 计划发送的营销邮件默认会附带 "Sent with Brevo" 底部标识（付费升级后可去除）。
2. **发件域名认证**：上线前务必配置自定义域名的 SPF、DKIM 与 DMARC 记录，以免邮件进入垃圾箱。
3. **与 Resend 互补**：相比 [Resend](./resend.md)（100 封/天、3,000 封/月），Brevo 的免费日发送量是其 3 倍且支持 SMTP 直连；若偏爱 React Email 与现代极简开发者体验则可选 Resend。
