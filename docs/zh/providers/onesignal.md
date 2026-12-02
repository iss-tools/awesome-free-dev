# OneSignal 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/onesignal.md)

[OneSignal](https://onesignal.com/) 是全球最知名的跨平台用户消息触达平台之一，统一封装了 **iOS / Android 移动推送、Web Push 浏览器推送、应用内弹窗（In-App）与邮件触达**，并提供可视化人群分群与自动化旅程（Journeys）。

> **说明**
> - 官方定价与文档：[OneSignal Pricing](https://onesignal.com/pricing) · [官方开发者文档](https://documentation.onesignal.com/)
> - 无需绑定信用卡即可使用 Free 计划；注意移动端推送已引入 MAU 上限约束。

---

## 1. Free 计划额度明细

| 通道 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **Mobile Push & In-App（移动推送 / 应用内消息）** | 每组织限 **1,000 MAU 以内**（按近 30 天应用月活跃用户计，超限后移动推送与应用内消息会暂停，需升级套餐） | [定价对比](https://onesignal.com/pricing) |
| **Web Push（浏览器推送）** | 每次推送最多覆盖 **10,000 名订阅者**（不受移动端 MAU 上限影响） | [Web Push 文档](https://documentation.onesignal.com/docs/web-push-quickstart) |
| **Email（邮件触达）** | 每月 **10,000 封**免费邮件发送 | [定价对比](https://onesignal.com/pricing) |
| **自动化旅程与分群** | 最多 **3 条**活跃 Journeys（不限步骤）；**6 个**数据标签（Data Tags）与 **6 个**用户分群（Segments） | [定价对比](https://onesignal.com/pricing) |

---

## 2. 使用注意事项

1. **移动端超出 1,000 MAU 替代方案**：若纯海外移动 App 用户量超过 1,000 MAU 且仅需基础推送能力，可直接接入完全免费不限量的 [Firebase Cloud Messaging（FCM）](https://firebase.google.com/docs/cloud-messaging)（参考 [Google 指南](./google.md)）配合 Apple APNs。
2. **Web Push 性价比突出**：免费版单次可覆盖 10,000 名 Web 订阅者且免费送 10,000 封/月邮件，对 Web 应用与内容站仍非常友好。
