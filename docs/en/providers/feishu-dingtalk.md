# Feishu / DingTalk / WeCom Bot Free Push Guide

> [中文](../../zh/providers/feishu-dingtalk.md) | **English**

For developers and teams in Mainland China, **Feishu, DingTalk, and WeCom** "Custom Group Bots (Webhooks)" are the most reliable, zero-latency (direct domestic connectivity), and **completely free** solution for alert notifications, CI/CD build announcements, and business message delivery.

> **Notes**
> - Official Docs: [Feishu Custom Bot](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) · [DingTalk Custom Bot](https://open.dingtalk.com/document/robots/custom-robot-access) · [WeCom Group Bot](https://developer.work.weixin.qq.com/document/path/91770)
> - **Card & Integration**: No credit card or extra fees required (simply create a free organization/group) and send rich-text cards directly via HTTP `POST` to the Webhook URL.

---

## 1. Free Rate-Limit Comparison Across the Three Platforms

| Platform | Per-Bot Rate Limit | Over-Limit Behavior / Penalty | Rich Content & Security Verification | Official Docs |
| :--- | :--- | :--- | :--- | :--- |
| **[Feishu](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot)** | **100 calls/minute** per bot, and no more than **5 calls/second** | Returns `HTTP 429` (with `x-ogw-ratelimit-reset` header indicating wait seconds) | Interactive message cards (Card JSON), keyword / IP allowlist / signature verification | [Feishu Docs](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) |
| **[DingTalk](https://open.dingtalk.com/document/robots/custom-robot-access)** | **20 calls/minute** per bot per group | **Blocks/throttles sending for 10 minutes upon exceeding** (very strict!) | Markdown, ActionCard, FeedCard; keyword / HMAC signature / IP allowlist | [DingTalk Docs](https://open.dingtalk.com/document/robots/custom-robot-access) |
| **[WeCom](https://developer.work.weixin.qq.com/document/path/91770)** | **20 messages/minute** per bot | Intercepted by rate control with a rate-limit error code | Text, Markdown, news/image cards, files, and template cards | [WeCom Docs](https://developer.work.weixin.qq.com/document/path/91770) |

---

## 2. Important Notes

1. **Avoid DingTalk's harsh 20/min penalty**: Exceeding 20 messages within 1 minute on DingTalk triggers a **10-minute ban**, which can drop critical follow-up alerts during an incident storm. Add a client-side token bucket rate limiter, batch/deduplicate similar alerts, or rotate across multiple bots in the group.
2. **Avoid top-of-the-hour spikes on Feishu**: Feishu's official docs specifically advise against firing scheduled daily reports concurrently right at the top or bottom of the hour (e.g., `09:00`, `18:00`). Add a random jitter of a few dozen seconds to avoid platform-wide throttling.
3. **Deliver directly to personal WeChat**: With the **WeChat plugin** enabled for a WeCom group or custom app, messages are pushed straight to the "WeCom" notification feed inside personal WeChat—allowing you to receive server alerts without installing the standalone WeCom app.
