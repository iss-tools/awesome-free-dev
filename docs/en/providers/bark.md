# Bark Free Tier Guide (iOS Personal Alert Push)

> [中文](../../zh/providers/bark.md) | **English**

[Bark](https://bark.day.app/) is an open-source, free **iOS-exclusive custom push notification tool** (supporting iPhone / iPad / macOS). After installing the app, you simply send an HTTP `GET` or `POST` request to push alerts to your phone in milliseconds via Apple's official APNs channel—no third-party account registration required.

> **Notes**
> - Official docs & source code: [Bark Official Docs](https://bark.day.app/) · [GitHub (iOS Client)](https://github.com/Finb/Bark) · [GitHub (bark-server)](https://github.com/Finb/bark-server)
> - **Credit Card & Pricing**: No registration or credit card required. Both the client and the official public push server are **completely free and open-source**, with one-click Docker self-hosting also supported.

---

## 1. Free Capabilities & Limits

| Dimension | Free Capabilities / Limits | Official Docs |
| :--- | :--- | :--- |
| **Push Cost & Volume** | Official public server (`api.day.app`) is **free to use** with no commercial paywalls (fair personal use; high-frequency spam is strictly prohibited) | [Usage Docs](https://bark.day.app/) |
| **Single Message Size (APNs Limit)** | Subject to Apple's APNs protocol, single push payload is capped at roughly **4 KB** | [FAQ](https://bark.day.app/#/faq) |
| **Notification Features** | Supports notification grouping, custom ringtones, Critical Alerts (bypass silent mode), click-to-open URLs, one-tap copy, custom icons, and end-to-end encrypted pushes | [Parameter Docs](https://bark.day.app/#/tutorial) |
| **Self-Hosting** | Can deploy a private `bark-server` via Docker on your own VPS (such as [Oracle Cloud](./oracle.md)) or Cloudflare Workers for full privacy isolation | [Deployment Docs](https://bark.day.app/#/deploy) |

---

## 2. Important Notes

1. **Apple Ecosystem Only**: Bark relies on Apple APNs and only supports iOS / iPadOS / macOS; if you need lightweight cross-platform push for Android + iOS, use [ntfy](./ntfy.md) or [Telegram Bot](./telegram-bot.md) alongside or instead.
2. **Privacy & Security**: When sending sensitive verification codes or ops alerts through the official public server, enable **Push Encryption (AES end-to-end encryption)** in the Bark app or self-host the server via Docker.
3. **Rate Constraints**: Bursting high-frequency notifications in a short period may trigger Apple APNs throttling or packet drops; server monitoring alerts should be deduplicated and throttled first.
