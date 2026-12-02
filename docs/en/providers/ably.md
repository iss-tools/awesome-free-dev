# Ably Free Tier Guide (Free Package)

> [中文](../../zh/providers/ably.md) | **English**

[Ably](https://ably.com/) is a global edge Pub/Sub real-time messaging infrastructure built for high-reliability real-time collaboration, live chat, live dashboards, and AI streaming, with native support for WebSocket, SSE, MQTT, and message history rewind.

> **Note**
> - Official Pricing & Docs: [Ably Pricing](https://ably.com/pricing) · [Limits Documentation](https://ably.com/docs/platform/pricing/limits)
> - The Free package is permanently free with no credit card required, ideal for real-time chat, collaborative whiteboards, and multi-client state synchronization.

---

## 1. Free Package Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Messages** | **6,000,000 messages** per month | [Pricing & Packages](https://ably.com/pricing) |
| **Monthly Active Users (MAU)** | **500 MAU/month** | [Limits Docs](https://ably.com/docs/platform/pricing/limits) |
| **Peak Concurrent Connections** | Up to **200** concurrent connections (new connections beyond the limit are rejected until the count drops) | [Limits Docs](https://ably.com/docs/platform/pricing/limits) |
| **Peak Channels** | Up to **500** concurrent channels | [Limits Docs](https://ably.com/docs/platform/pricing/limits) |
| **Protocols & Integrations** | Supports WebSockets, SSE, MQTT, Webhooks, and real-time Presence | [Ably Docs](https://ably.com/docs) |

---

## 2. Important Notes

1. **Graceful Rate Limiting Instead of Overages**: On the Free package, reaching monthly message or rate thresholds triggers throttling/degradation protection rather than unexpected charges.
2. **Multi-Protocol Interoperability**: Ably natively supports the **MQTT protocol**, making it suitable not only for web/app real-time messaging, but also for zero-cost bidirectional messaging between IoT devices and your backend.
