# Pusher Free Quota Guide (Sandbox Plan)

> [中文](../../zh/providers/pusher.md) | **English**

[Pusher](https://pusher.com/) is an established, fully managed real-time messaging platform offering two standalone products: **Channels** (real-time WebSocket pub/sub, Presence online status, and chat for web and mobile) and **Beams** (programmatic push notifications for iOS, Android, and Web).

> **Notes**
> - Official Pricing & Docs: [Channels Pricing](https://pusher.com/channels/pricing/) · [Beams Pricing](https://pusher.com/beams/pricing/) · [Official Developer Docs](https://pusher.com/docs/)
> - The free Sandbox plan requires no credit card and is ideal for adding real-time WebSocket push capabilities to stateless serverless architectures such as Vercel or Cloudflare.

---

## 1. Sandbox Free Plan Quotas

| Product | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Pusher Channels](https://pusher.com/channels/)** (Real-time WebSockets) | **200,000 messages/day** (~6 million/month); up to **100 concurrent connections**; unlimited channels (supports Private / Presence channels) | [Channels Pricing](https://pusher.com/channels/pricing/) |
| **[Pusher Beams](https://pusher.com/beams/)** (Mobile / Web Push) | Up to **1,000 subscribers (devices/users)**; unlimited push notifications | [Beams Pricing](https://pusher.com/beams/pricing/) |

---

## 2. Important Notes

1. **Broadcast Message Multiplier**: Pusher Channels counts both the API publish event and each delivery to subscribed clients—for example, broadcasting 1 message to 50 online users counts as **51 messages**. Keep the 200,000/day cap in mind for large-room broadcast scenarios.
2. **Comparison with Ably / Supabase Realtime**: If you need higher concurrency (200 concurrent connections) and stronger global active-active guarantees, compare with [Ably](./ably.md); if you already use Supabase, you can also use its built-in [Supabase Realtime](./supabase.md) with 200 concurrent connections.
