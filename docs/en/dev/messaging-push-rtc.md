# Zero-Cost Push Notifications, Real-Time Messaging & RTC Guide

> [中文](../../zh/dev/messaging-push-rtc.md) | **English**

Different scenarios impose completely different requirements on push notifications and real-time communication: some only need ops alerts delivered to your own phone, others need to notify tens of thousands of app users, and still others require real-time multiplayer collaboration or low-latency voice calls. This guide covers free picks across **5 major scenarios**, along with unified alert snippets and common pitfalls.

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

| Platform | Free Tier Highlights | Best Fit | Details |
| :--- | :--- | :--- | :--- |
| **Firebase Cloud Messaging (FCM)** | **100% free, unlimited messages** | Top choice for global Android, iOS (via APNs), and Web push | [google.md](../providers/google.md) |
| **OneSignal** | Web Push **10,000 subscribers/send** + 10,000 emails/mo; mobile push up to 1,000 MAU | Apps needing visual audience segmentation, scheduled journeys, and Web Push | [onesignal.md](../providers/onesignal.md) |
| **JPush (极光推送)** | Free tier: 10 broadcast messages/day, 600 API calls/min | Early-stage beta testing for Android apps in China without Google Play (note: free tier lacks OEM offline push channels) | [jpush.md](../providers/jpush.md) |

---

## 3. Scenario 2: SaaS In-App Notification Bell & Multi-Channel Orchestration

| Platform | Free Tier | Comparison & Recommendation | Details |
| :--- | :--- | :--- | :--- |
| **Novu** | **10,000 workflow triggers/mo**, 5 workflows, built-in `<Inbox />` component | Open-source and self-hostable; bring your own [Resend](../providers/resend.md)/[Brevo](../providers/brevo.md)—**top pick for indie developers** | [novu.md](../providers/novu.md) |
| **Knock** | **10,000 messages/mo** (counted per channel × user), 500 onboarding recipients | Very strong batching/digest and enterprise workflows, but paid Starter tier starts high ($250/mo) | [knock.md](../providers/knock.md) |

---

## 4. Scenario 3: Real-Time WebSockets, Collaboration & IoT (MQTT)

| Platform | Free Tier | Key Strengths | Details |
| :--- | :--- | :--- | :--- |
| **Ably** | **6M messages/mo**, 200 peak concurrent connections, 500 MAU | Globally distributed multi-region edge; supports **WebSocket / SSE / MQTT** (IoT-friendly) | [ably.md](../providers/ably.md) |
| **Pusher Channels** | **200k messages/day**, 100 concurrent connections | Minimal setup, great Presence channels (note: broadcasts count once per recipient) | [pusher.md](../providers/pusher.md) |
| **Cloudflare Durable Objects** | **100k requests/day** + 13,000 GB-s/day | Native WebSocket Hibernation (stays connected while sleeping); ideal for chatrooms and collaborative whiteboards | [cloudflare.md](../providers/cloudflare.md) |
| **Convex / Supabase Realtime** | Convex 1M function calls/mo; Supabase 2M messages/mo + 200 concurrent | Automatically pushes DB changes to the frontend, eliminating manual event broadcasting | [convex.md](../providers/convex.md) · [supabase.md](../providers/supabase.md) |

---

## 5. Scenario 4: Personal Ops Alerts, CI Broadcasts & Team Chat Bots

| Tool / Platform | Free Tier & Rate Limits | Best For | Details |
| :--- | :--- | :--- | :--- |
| **Bark** | Free public server (Docker self-hosting supported); 4 KB max APNs payload | **Solo iPhone / Mac developers**—one HTTP request delivers millisecond-level native notifications | [bark.md](../providers/bark.md) |
| **ntfy** | No signup needed for public topics; zero limits when self-hosted | **Cross-platform Android / iOS / Web** minimal alerts (self-host if sending from cloud functions to avoid shared-IP 429s) | [ntfy.md](../providers/ntfy.md) |
| **Telegram Bot API** | **Forever free, no monthly cap** (30 msg/s global, 20 msg/min per group) | Personal ChatOps and global project alerts (supports interactive approval buttons) | [telegram-bot.md](../providers/telegram-bot.md) |
| **Feishu / DingTalk / WeCom Bots** | Feishu 100 req/min; DingTalk 20 req/min; WeCom 20 msg/min | **Direct team group alerts in China** (**add local rate limiting for DingTalk—exceeding 20/min triggers a 10-minute ban**) | [feishu-dingtalk.md](../providers/feishu-dingtalk.md) |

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

## 6. Scenario 5: Real-Time Audio/Video (RTC), Voice AI Agents & Video Streaming

| Platform | Free Tier | Best Fit | Details |
| :--- | :--- | :--- | :--- |
| **Cloudflare Realtime** | Free ingress; SFU + TURN share **1,000 GB (1 TB)/mo** egress | Teams with custom signaling seeking the highest free WebRTC bandwidth | [cloudflare.md](../providers/cloudflare.md) |
| **LiveKit Cloud** | **5,000 WebRTC min + 1,000 AI Agent min + 50 GB + $2.50 inference credits** | Top choice for **real-time voice/video AI Agents** and open-source WebRTC rooms | [livekit.md](../providers/livekit.md) |
| **Agora (声网)** | **10,000 minutes/mo forever free** + 1M signaling messages | Reliable audio/video calls and interactive streaming across China and global networks | [agora.md](../providers/agora.md) |
| **Mux** | **10 VOD videos** + **100,000 minutes/mo** of 1080p adaptive streaming | Product demo videos and course VOD (skip managing FFmpeg transcoding yourself) | [mux.md](../providers/mux.md) |

---

## 7. Common Pitfalls to Avoid

1. **Deduplicate alerts to prevent notification storms**: During a server or API outage, hundreds of identical errors can fire within 10 seconds. Always deduplicate and batch by error fingerprint over a **1–5 minute window** before alerting, avoiding DingTalk 10-minute bans, Telegram 429s, or dropped APNs pushes.
2. **Reverse-proxying Telegram API from mainland China**: When hosts in China cannot reach `api.telegram.org`, deploy a minimal [Cloudflare Workers](../providers/cloudflare.md) pass-through proxy bound to your own custom domain.

---

## Related Guides
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost User Authentication (Auth) & Transactional Email Guide](./auth-and-email.md)
- [Scheduled Jobs (Cron), Async Queues & Automation Workflows Guide](./automation-cron-workflows.md)
