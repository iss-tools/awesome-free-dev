# Novu 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/novu.md)

[Novu](https://novu.co/) 是开源的现代**全渠道通知编排基础设施（Notification Infrastructure）**，通过一套统一 API 编排**站内信收件箱（`<Inbox />` 组件）、邮件、短信、移动端 Push 与 Slack/Discord 聊天推送**，并内置消息聚合（Digest）与用户通知偏好管理。

> **说明**
> - 官方定价与文档：[Novu Pricing](https://novu.co/pricing) · [官方开发者文档](https://docs.novu.co/)
> - 无需绑定信用卡即可使用云端 Free 计划，同时也提供开源版本支持 Docker 自托管。

---

## 1. Cloud Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **工作流触发次数（Workflow Runs）** | 每月 **10,000 次**触发 | [定价对比](https://novu.co/pricing) |
| **工作流数量（Workflows）** | 最多 **5 条**通知工作流 | [定价对比](https://novu.co/pricing) |
| **支持渠道** | 全部渠道免费开放（In-App 站内信、Email、SMS、Chat、Push；底层邮件/短信通道可绑定 [Resend](./resend.md) / [Brevo](./brevo.md) 等自有免费账号） | [渠道集成文档](https://docs.novu.co/platform/integrations/overview) |
| **环境与团队席位** | **2 个环境**（Dev + Prod）；最多 **3 名**团队成员 | [定价对比](https://novu.co/pricing) |
| **日志与活动流保留** | Activity Feed 保留 **24 小时** | [定价对比](https://novu.co/pricing) |

---

## 2. 使用注意事项

1. **开箱即用站内信铃铛**：Novu 提供 React / Vue / Web Components 预制 `<Inbox />` 通知铃铛组件，免去自己从零设计未读数、已读同步、实时推送和通知偏好设置表的成本。
2. **自带通道凭证（BYO Provider）**：Novu 本身负责通知路由、去重聚合与站内信存储，邮件与短信底层可直接对接你已有的免费 [Resend](./resend.md)、[Brevo](./brevo.md) 或 [Firebase FCM](https://firebase.google.com/docs/cloud-messaging)。
3. **超过 5 条工作流可自托管**：如果业务需要大量通知模板，可在自己的 VPS 上部署开源 [Novu Self-Hosted](https://docs.novu.co/community/self-hosting-novu/overview)。
