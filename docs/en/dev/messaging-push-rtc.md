# Zero-Cost Push Notifications, Real-Time Messaging & RTC Guide

> [中文](../../zh/dev/messaging-push-rtc.md) | **English**

Different scenarios impose completely different requirements on push notifications and real-time communication: ops alerts to your own phone, notifications to tens of thousands of users, multiplayer collaboration, or low-latency voice AI agents. This guide compares options across **quotas, supported protocols, China accessibility, and card gates** with direct official links.

---

## 1. Push & Real-Time Communication Selection Map

```mermaid
flowchart TD
    MSG["What is your messaging / real-time requirement?"] --> PUSH["App / Browser Push"]
    MSG --> INBOX["SaaS In-App Inbox + Multi-Channel Orchestration"]
    MSG --> RT["WebSocket / Collaboration / IoT"]
    MSG --> ALERT["Ops Alerts / Bot Notifications"]
    MSG --> RTC["Real-Time Audio/Video / VOD Streaming"]

    PUSH --> FCM["Global Apps -> Firebase FCM (100% Free)"]
    PUSH --> OS["Web Push / Segmentation -> OneSignal (10k Subscribers)"]
    PUSH --> JP["Early-Stage China Apps -> JPush (Aurora Push)"]

    INBOX --> NOVU["Open-Source & Self-Hostable -> Novu (10k runs/mo)"]
    INBOX --> KNOCK["Enterprise Orchestration -> Knock (10k messages/mo)"]

    RT --> ABLY["Multi-Protocol / MQTT -> Ably (6M messages/mo)"]
    RT --> DO["Edge Chatrooms -> Cloudflare Durable Objects / Pusher"]

    ALERT --> SELF["Personal Devices -> Bark (iOS) / ntfy / Telegram Bot"]
    ALERT --> TEAM["China Team Chat -> Feishu (100/min) / DingTalk / WeCom"]

    RTC --> AI_RTC["Voice AI Agents -> LiveKit Cloud / Agora"]
    RTC --> VOD["Product Demo Videos -> Mux (10 videos / 100k min)"]
```

---

## 2. Scenario 1: Mobile App Push & Browser Web Push

| Platform | Free Tier Highlights | Supported Channels | Card / Gate Policy | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Firebase Cloud Messaging (FCM)** | **100% free, unlimited messages** | Android / iOS (APNs) / Web Push | No card (Android CN lacks GMS) | [Guide](../providers/google.md) · [Firebase Pricing](https://firebase.google.com/pricing) |
| **OneSignal** | Web Push **10,000 subscribers/send** + 10k emails/mo; Mobile 1,000 MAU | Web Push / iOS / Android / Email | No card; visual journeys & segments | [Guide](../providers/onesignal.md) · [Pricing](https://onesignal.com/pricing) |
| **JPush (极光推送)** | 10 broadcasts/day, 600 API calls/min | CN Android / iOS / HarmonyOS | KYC required; **no OEM offline channels on free tier** | [Guide](../providers/jpush.md) · [Site](https://www.jiguang.cn/push) |

---

## 3. Scenario 2: SaaS In-App Notification Bell & Orchestration

| Platform | Free Tier | Self-Hosting & Flexibility | Pricing Jump & Pick | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Novu** | **10,000 workflow triggers/mo**, 5 workflows, `<Inbox />` UI | **Open-source & self-hostable**; bring your own [Resend](../providers/resend.md)/[Brevo](../providers/brevo.md) | **Top pick for indie devs**; low paid entry | [Guide](../providers/novu.md) · [Pricing](https://novu.co/pricing) |
| **Knock** | **10,000 messages/mo** (channel × user), 500 recipients | Closed SaaS, top-tier batching/digests | Paid Starter jumps steeply to **$250/mo** | [Guide](../providers/knock.md) · [Pricing](https://knock.app/pricing) |

---

## 4. Scenario 3: Real-Time WebSockets, Collaboration & IoT (MQTT)

| Platform | Free Messages & Concurrency | Protocols & Key Strengths | Card & Billing Notes | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Ably** | **6M messages/mo**, 200 peak concurrent, 500 MAU | Multi-region global edge; **WebSocket / SSE / MQTT** | No card; hard stop or upgrade | [Guide](../providers/ably.md) · [Pricing](https://ably.com/pricing) |
| **Pusher Channels** | **200k messages/day**, 100 concurrent connections | Minimal setup, great Presence lists | No card; broadcasts count per recipient | [Guide](../providers/pusher.md) · [Pricing](https://pusher.com/channels/pricing/) |
| **Cloudflare Durable Objects** | **100k req/day** + 13,000 GB-s/day | Native **WebSocket Hibernation** (stays alive sleeping) | Free trial; Paid is $5/mo | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Convex / Supabase Realtime** | Convex: 1M calls/mo; Supabase: 2M msgs + 200 concurrent | DB changes push automatically to clients | Both card-free; Supabase 7-day idle pause | [Convex](../providers/convex.md) ([Pricing](https://www.convex.dev/pricing)) · [Supabase](../providers/supabase.md) |

---

## 5. Scenario 4: Personal Ops Alerts, CI Broadcasts & Team Chat Bots

| Tool / Platform | Free Tier & Rate Limits | Platforms & CN Direct Access | Highlights & Caveats | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Bark** | Free public server (Docker self-host OK); 4 KB APNs limit | **iOS / Mac** · Fast CN direct access | One HTTP call reaches native notification center | [Guide](../providers/bark.md) · [Site](https://bark.day.app/) |
| **ntfy** | No signup for public topics; unlimited self-hosted | **Android / iOS / Web** · Self-host in CN | Shared cloud-function IPs hit 429 on `ntfy.sh` | [Guide](../providers/ntfy.md) · [Site](https://ntfy.sh/) |
| **Telegram Bot API** | **Forever free, no monthly cap** (30 msg/s global, 20/min group) | Global cross-platform · Proxy in CN | Markdown & interactive approval buttons | [Guide](../providers/telegram-bot.md) · [Bot API](https://core.telegram.org/bots/api) |
| **Feishu / DingTalk / WeCom Bots** | Feishu 100/min; DingTalk 20/min; WeCom 20/min | **Best direct China team chat alerts** | **DingTalk >20/min triggers 10-min ban** | [Guide](../providers/feishu-dingtalk.md) · [Feishu Docs](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) |

### Minimal Multi-Channel Alert Commands Cheat Sheet
```bash
# 1. Bark (iOS)
curl -X POST "https://api.day.app/YOUR_BARK_KEY/" \
  -H "Content-Type: application/json" \
  -d '{"title":"Service Alert","body":"API 5xx Error","group":"prod","level":"timeSensitive"}'

# 2. ntfy (Android / iOS / Web — use a high-entropy random topic name)
curl -H "Title: Deployment Complete" -H "Priority: high" \
  -d "v1.2.0 is live" "https://ntfy.sh/my-secret-topic-9f8a2c"

# 3. Feishu Custom Bot
curl -X POST "https://open.feishu.cn/open-apis/bot/v2/hook/YOUR_HOOK_ID" \
  -H "Content-Type: application/json" \
  -d '{"msg_type":"text","content":{"text":"[Prod] Scheduled database backup succeeded"}}'
```

---

## 6. Scenario 5: Real-Time Audio/Video (RTC), Voice AI Agents & VOD Streaming

| Platform | Free Tier | AI Agent & Latency Fit | Card & Best Use Case | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Realtime** | Free ingress; SFU + TURN **1,000 GB (1 TB)/mo** egress | Global Anycast low-latency TURN/SFU | Base card-free; custom signaling teams | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/) |
| **LiveKit Cloud** | **5,000 WebRTC min + 1,000 AI Agent min + 50 GB + $2.50 credits** | **Open-source Agents SDK for voice AI** | Card-free; #1 pick for Voice AI Agents | [Guide](../providers/livekit.md) · [Pricing](https://livekit.io/pricing) |
| **Agora (声网)** | **10,000 minutes/mo forever free** + 1M signaling messages | Reliable across China & global networks | Free signup; CN KYC if domestic compliance needed | [Guide](../providers/agora.md) · [Pricing](https://www.agora.io/en/pricing/) ([Shengwang](https://www.shengwang.cn/)) |
| **Mux** | **10 VOD videos** + **100,000 minutes/mo** 1080p adaptive HLS | Auto multi-bitrate transcoding & analytics | Card-free; product demos & course VOD | [Guide](../providers/mux.md) · [Pricing](https://www.mux.com/pricing) |

---

## 7. Common Pitfalls to Avoid

1. **Deduplicate alerts to prevent notification storms**: During a server or API outage, hundreds of identical errors can fire within 10 seconds. Always deduplicate and batch by error fingerprint over a **1–5 minute window** before alerting, avoiding DingTalk 10-minute bans, Telegram 429s, or dropped APNs pushes.
2. **Reverse-proxying Telegram API from mainland China**: When hosts in China cannot reach `api.telegram.org`, deploy a minimal [Cloudflare Workers](../providers/cloudflare.md) pass-through proxy bound to your own custom domain.

---

## 8. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Official Docs |
| :--- | :--- | :--- | :--- |
| **Firebase / OneSignal / JPush** | [google.md](../providers/google.md) · [onesignal.md](../providers/onesignal.md) · [jpush.md](../providers/jpush.md) | [Firebase](https://firebase.google.com/pricing) · [OneSignal](https://onesignal.com/pricing) · [JPush](https://www.jiguang.cn/push) | [OneSignal Docs](https://documentation.onesignal.com/) · [JPush Docs](https://docs.jiguang.cn/jpush) |
| **Novu / Knock** | [novu.md](../providers/novu.md) · [knock.md](../providers/knock.md) | [Novu](https://novu.co/pricing) · [Knock](https://knock.app/pricing) | [Novu Docs](https://docs.novu.co/) · [Knock Docs](https://docs.knock.app/) |
| **Ably / Pusher** | [ably.md](../providers/ably.md) · [pusher.md](../providers/pusher.md) | [Ably](https://ably.com/pricing) · [Pusher](https://pusher.com/channels/pricing/) | [Ably Limits](https://ably.com/docs/platform/pricing/limits) · [Pusher Docs](https://pusher.com/docs/) |
| **Bark / ntfy / Telegram / Bots** | [bark.md](../providers/bark.md) · [ntfy.md](../providers/ntfy.md) · [telegram-bot.md](../providers/telegram-bot.md) · [feishu-dingtalk.md](../providers/feishu-dingtalk.md) | [Bark](https://bark.day.app/) · [ntfy](https://ntfy.sh/) · [TG Bot](https://core.telegram.org/bots/api) | [ntfy Docs](https://docs.ntfy.sh/) · [DingTalk](https://open.dingtalk.com/document/robots/custom-robot-access) · [WeCom](https://developer.work.weixin.qq.com/document/path/91770) |
| **LiveKit / Agora / Mux** | [livekit.md](../providers/livekit.md) · [agora.md](../providers/agora.md) · [mux.md](../providers/mux.md) | [LiveKit](https://livekit.io/pricing) · [Agora](https://www.agora.io/en/pricing/) · [Mux](https://www.mux.com/pricing) | [LiveKit Docs](https://docs.livekit.io/) · [Agora Pricing Docs](https://docs.agora.io/en/video-calling/overview/pricing) · [Mux Docs](https://www.mux.com/docs) |

---

## Related Guides
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost User Authentication (Auth) & Transactional Email Guide](./auth-and-email.md)
- [Scheduled Jobs (Cron), Async Queues & Automation Workflows Guide](./automation-cron-workflows.md)
