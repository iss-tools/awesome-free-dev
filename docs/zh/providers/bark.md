# Bark 免费额度指南（iOS 个人告警推送）

> **中文** | [English](../../en/providers/bark.md)

[Bark](https://bark.day.app/) 是开源免费的 **iOS 专属自定义推送工具**（支持 iPhone / iPad / macOS），安装 App 后只需发送一个简单的 HTTP `GET` 或 `POST` 请求，即可通过苹果官方 APNs 通道毫秒级推送告警到手机，无需注册任何第三方账号。

> **说明**
> - 官方文档与源码：[Bark 官方使用文档](https://bark.day.app/) · [GitHub（iOS 客户端）](https://github.com/Finb/Bark) · [GitHub（bark-server 服务端）](https://github.com/Finb/bark-server)
> - **绑卡与费用**：无需注册、无需绑卡，客户端与官方公共推送服务器均为**完全免费开源**，也支持一键 Docker 私有部署。

---

## 1. 免费能力与限制明细

| 维度 | 免费能力 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **推送费用与数量** | 官方公共服务器（`api.day.app`）**免费使用**，无商业套餐收费墙（合理个人使用，严禁高频刷屏） | [使用文档](https://bark.day.app/) |
| **单条消息大小（APNs 限制）** | 受苹果官方 APNs 协议限制，单条推送载荷上限约为 **4 KB** | [常见问题](https://bark.day.app/#/faq) |
| **通知增强特性** | 支持分组折叠、自定义铃声、重要警告（Critical Alert 穿透静音）、点击跳转 URL、一键复制内容、自定义图标与端到端加密推送 | [参数文档](https://bark.day.app/#/tutorial) |
| **自托管部署** | 可用 Docker 在自己的 VPS（如 [Oracle Cloud](./oracle.md)）或 Cloudflare Workers 上部署私有 `bark-server`，完全隔离隐私 | [部署文档](https://bark.day.app/#/deploy) |

---

## 2. 使用注意事项

1. **仅限苹果生态**：Bark 依赖 Apple APNs，仅支持 iOS / iPadOS / macOS；如果需要 Android + iOS 跨平台轻量推送，请配合或改用 [ntfy](./ntfy.md) 或 [Telegram Bot](./telegram-bot.md)。
2. **隐私安全建议**：使用官方公共服务器发送敏感验证码或服务器运维告警时，建议在 Bark App 内开启**推送加密（AES 端到端加密）**，或直接使用 Docker 自托管服务端。
3. **频率约束**：短时间高频轰炸推送可能触发苹果 APNs 限流或丢包，服务端监控告警建议先做去重与节流合并。
