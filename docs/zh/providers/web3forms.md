# Web3Forms 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/web3forms.md)

[Web3Forms](https://web3forms.com/) 是轻量级无后端静态站点表单接收服务，主打**无需登录建库、输入邮箱即领 Access Key**，直接将静态网页联系表单转发至你的收件箱，免费额度高达 **250 次/月**。

> **说明**
> - 官方定价与文档：[Web3Forms Pricing](https://web3forms.com/pricing) · [官方接入文档](https://docs.web3forms.com/)
> - 无需绑定信用卡，支持直接嵌入任何静态 HTML、React、Vue 或 Astro 站点。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度表单提交数** | **250 次提交/月**（不限表单数与 Access Key 数） | [定价页面](https://web3forms.com/pricing) |
| **绑定域名数** | **不限域名**（合理使用范围） | [定价页面](https://web3forms.com/pricing) |
| **防垃圾邮件与自定义跳转** | 免费支持基础垃圾过滤、Honeypot 字段、**hCaptcha** 验证与**自定义提交成功跳转页** | [官方文档](https://docs.web3forms.com/) |
| **免费版限制** | 文件附件上传、Slack/Discord Webhook 推送、自动回复邮件与 Turnstile 集成需升级 Pro | [定价页面](https://web3forms.com/pricing) |

---

## 2. 使用注意事项

1. **隐私友好设计**：Web3Forms 定位为轻量转发层，免费基础模式不会长期留存你的访客表单正文，收到即直接转发至你的邮箱。
2. **与 Formspree / Netlify Forms 对比**：静态站部署在 Netlify 可直接免费用 [Netlify Forms](./netlify.md)；部署在 GitHub Pages / Cloudflare Pages / Vercel 时，Web3Forms 的 250 次/月免费额度比 [Formspree](./formspree.md)（50 次/月）更宽裕。
