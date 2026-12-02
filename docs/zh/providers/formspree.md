# Formspree 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/formspree.md)

[Formspree](https://formspree.io/) 是静态网站（GitHub Pages、Cloudflare Pages、Astro、Hugo、Next.js 静态导出）最老牌的**零后端 HTML 表单转发服务**，将 `<form action="https://formspree.io/f/你的ID" method="POST">` 直接写入页面即可把访客留言发送到邮箱。

> **说明**
> - 官方定价与文档：[Formspree Pricing](https://formspree.io/plans) · [官方帮助文档](https://help.formspree.io/hc/en-us)
> - 无需绑定信用卡，超额后暂停接收而不产生费用。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度表单提交数** | **50 次提交/月**（账号下所有表单共享） | [定价对比](https://formspree.io/plans) |
| **表单与项目数量** | **不限**表单与项目数；最多绑定 **2 个**接收通知邮箱 | [定价对比](https://formspree.io/plans) |
| **历史记录保留** | 后台展示最近 **30 天**提交记录 | [定价对比](https://formspree.io/plans) |
| **免费版限制** | 不支持文件上传（0 GB）、自定义跳转页、Webhook 与自动回复邮件 | [定价对比](https://formspree.io/plans) |

---

## 2. 使用注意事项

1. **更大免费额度替代**：如果 50 次/月不够用，或需要免费自定义提交成功跳转页，可优先对比 [Web3Forms](./web3forms.md)（免费 **250 次/月** 且免注册即可生成 Key）。
2. **开启垃圾邮件防护**：务必在表单中启用 Formspree 内置的 Honeypot 隐藏字段或 reCAPTCHA，防止机器人刷爆 50 次月度提交额度。
