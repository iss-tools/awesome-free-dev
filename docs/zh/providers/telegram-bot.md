# Telegram Bot API 免费额度指南

> **中文** | [English](../../en/providers/telegram-bot.md)

[Telegram Bot API](https://core.telegram.org/bots/api) 是全球开发者使用最广泛的**完全免费、免企业资质审核**的双向消息与告警推送渠道。只需与 `@BotFather` 对话 30 秒创建机器人拿到 Token，即可通过标准 HTTP API 推送文字、Markdown、图片、文件甚至交互式审批按钮。

> **说明**
> - 官方文档：[Telegram Bot API 文档](https://core.telegram.org/bots/api) · [Bot FAQ 与限速说明](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this)
> - **完全免费、无月度总条数上限、无需绑定信用卡**，仅受官方防刷频控约束。

---

## 1. 免费频控与规格明细

| 维度 | 免费额度 / 限速规则 | 官方文档 |
| :--- | :--- | :--- |
| **全局跨会话发送速率** | 最高 **30 条消息/秒**（面向不同用户/会话；开启 Telegram Stars 付费广播可扩展至 1,000 条/秒） | [Bot FAQ 限速](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **单个私聊会话限速** | 建议不超过 **1 条消息/秒**（短时突发允许少量超速，持续高频会触发限流） | [Bot FAQ 限速](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **单个群组 / 超级群限速** | 同一群组最高 **20 条消息/分钟** | [Bot FAQ 限速](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **单条消息与附件上限** | 单条文本最多 **4,096 字符**；通过官方 API 直接上传单文件上限 **50 MB**（通过自建 Local Bot API Server 可放宽至 2 GB） | [Bot API 文档](https://core.telegram.org/bots/api) |

---

## 2. 使用注意事项

1. **处理 `429` 重试头**：超过频控会返回 `HTTP 429 Too Many Requests`，响应体 JSON 中的 `parameters.retry_after` 字段会明确告知需要等待的秒数，按此退避即可。
2. **国内网络访问**：中国内地直连 `api.telegram.org` 受限；如果服务器位于国内，可通过 [Cloudflare Workers](./cloudflare.md) 搭建极简反代转发（仅几行代码，每日享 10 万次免费请求）。
3. **支持双向交互**：相比纯单向 Webhook，Telegram Bot 可直接挂接 Inline Keyboard 按钮（如“同意部署 / 一键重启 / 静音告警”），配合 Webhook 轻松打造个人 ChatOps 控制台。
