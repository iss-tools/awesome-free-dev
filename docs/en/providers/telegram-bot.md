# Telegram Bot API Free Tier Guide

> [中文](../../zh/providers/telegram-bot.md) | **English**

[Telegram Bot API](https://core.telegram.org/bots/api) is one of the most widely used **completely free, zero-business-verification** two-way messaging and alert notification channels for developers. Simply chat with `@BotFather` for 30 seconds to create a bot and obtain a Token, then use standard HTTP APIs to push text, Markdown, images, files, and even interactive approval buttons.

> **Notes**
> - Official docs: [Telegram Bot API Docs](https://core.telegram.org/bots/api) · [Bot FAQ & Rate Limits](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this)
> - **Completely free, no monthly message cap, and no credit card required**, subject only to official anti-spam rate limits.

---

## 1. Free Rate Limits & Specifications

| Dimension | Free Quota / Rate Limit Rules | Official Docs |
| :--- | :--- | :--- |
| **Global Cross-Chat Send Rate** | Up to **30 messages/second** (across different users/chats; expandable to 1,000 messages/second via paid Telegram Stars broadcasts) | [Bot FAQ Rate Limits](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **Single Private Chat Rate Limit** | Recommended max **1 message/second** (short bursts slightly above this are tolerated, but sustained high frequency triggers throttling) | [Bot FAQ Rate Limits](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **Single Group / Supergroup Rate Limit** | Up to **20 messages/minute** in the same group | [Bot FAQ Rate Limits](https://core.telegram.org/bots/faq#my-bot-is-hitting-limits-how-do-i-avoid-this) |
| **Message & Attachment Limits** | Up to **4,096 characters** per text message; max **50 MB** per direct file upload via the official API (expandable to 2 GB via a self-hosted Local Bot API Server) | [Bot API Docs](https://core.telegram.org/bots/api) |

---

## 2. Important Notes

1. **Handle `429` retry headers**: Exceeding rate limits returns `HTTP 429 Too Many Requests`, with `parameters.retry_after` in the JSON response body specifying the exact number of seconds to wait before retrying.
2. **Network access from mainland China**: Direct access to `api.telegram.org` is restricted from mainland China. If your server is hosted domestically, you can deploy a minimal reverse proxy using [Cloudflare Workers](./cloudflare.md) (just a few lines of code, with 100,000 free requests/day).
3. **Supports two-way interaction**: Unlike one-way webhooks, Telegram Bots support Inline Keyboard buttons (such as "Approve Deploy / Restart / Mute Alert"), making it easy to build a personal ChatOps control panel when combined with webhooks.
