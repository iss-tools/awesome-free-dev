# 消息推送、实时通信与音视频（RTC）零成本方案

> **中文** | [English](../../en/dev/messaging-push-rtc.md)

不同场景对「推送与实时通信」的要求截然不同：有的只需要运维告警发到自己手机，有的需要给上万 App 用户发通知，有的需要多人在线实时协作或低延迟语音通话。本文按 5 大细分场景给出免费选型、统一告警封装代码与避坑方案。

---

## 1. 推送与实时通信选型地图

```mermaid
flowchart TD
    MSG["你的消息 / 实时需求是什么？"] --> PUSH["App / 浏览器推送"]
    MSG --> INBOX["SaaS 站内信 + 多渠道编排"]
    MSG --> RT["WebSocket / 协作 / IoT"]
    MSG --> ALERT["运维告警 / 机器人通知"]
    MSG --> RTC["实时音视频 / 点播流"]

    PUSH --> FCM["海外 App → Firebase FCM (完全免费)"]
    PUSH --> OS["Web Push / 分群 → OneSignal (1万订阅)"]
    PUSH --> JP["国内初期 App → 极光推送 JPush"]

    INBOX --> NOVU["开源可自建 → Novu (1万次/月)"]
    INBOX --> KNOCK["企业级编排 → Knock (1万条/月)"]

    RT --> ABLY["多协议/MQTT → Ably (600万条/月)"]
    RT --> DO["边缘聊天室 → Cloudflare Durable Objects / Pusher"]

    ALERT --> SELF["个人手机 → Bark (iOS) / ntfy / Telegram Bot"]
    ALERT --> TEAM["国内团队群 → 飞书 (100/分) / 钉钉 / 企微"]

    RTC --> AI_RTC["语音 AI Agent → LiveKit Cloud / Agora"]
    RTC --> VOD["官网演示视频 → Mux (10视频/10万分钟)"]
```

---

## 2. 场景一：App 移动推送 & 浏览器 Web Push

| 平台 | 免费额度亮点 | 适用范围 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Firebase Cloud Messaging（FCM）** | **完全免费、不限消息条数** | 出海/海外 Android、iOS（经 APNs）与 Web 推送首选 | [google.md](../providers/google.md) |
| **OneSignal** | Web Push **10,000 订阅/次** + 邮件 10,000 封/月；移动推送限 1,000 MAU | 需要可视化分群、定时旅程与 Web Push 的应用 | [onesignal.md](../providers/onesignal.md) |
| **极光推送（JPush）** | 免费版每日 10 条全员广播、600 次/分钟 API | 国内无 Google Play 环境的 Android App 初期内测（注意免费版无系统厂商离线通道） | [jpush.md](../providers/jpush.md) |

---

## 3. 场景二：SaaS 站内信铃铛与多通道通知编排

| 平台 | 免费额度 | 选型对比 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Novu** | **10,000 次工作流触发/月**、5 条工作流、内置 `<Inbox />` 组件 | 开源可自托管、底层可自由绑定自有 [Resend](../providers/resend.md)/[Brevo](../providers/brevo.md)，**独立开发者首选** | [novu.md](../providers/novu.md) |
| **Knock** | **10,000 条消息/月**（按通道×用户计）、500 引导接收者 | 批处理合并与企业级流程极强，但付费 Starter 起步价高（$250/月） | [knock.md](../providers/knock.md) |

---

## 4. 场景三：实时 WebSocket、在线协作与 IoT（MQTT）

| 平台 | 免费额度 | 核心优势 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Ably** | **600 万条消息/月**、200 峰值并发连接、500 MAU | 全球多活边缘节点，同时支持 **WebSocket / SSE / MQTT**（IoT 友好） | [ably.md](../providers/ably.md) |
| **Pusher Channels** | **20 万条消息/天**、100 并发连接 | 接入极简、Presence 在线列表好用（注意广播按接收人数叠加计条） | [pusher.md](../providers/pusher.md) |
| **Cloudflare Durable Objects** | **10 万请求/天** + 13,000 GB-s/天 | 原生 WebSocket Hibernation（休眠不断连），极适合聊天室与协作白板 | [cloudflare.md](../providers/cloudflare.md) |
| **Convex / Supabase Realtime** | Convex 100 万调用/月；Supabase 200 万消息/月 + 200 并发 | 数据库变更直接自动推送前端，免去手写事件广播 | [convex.md](../providers/convex.md) · [supabase.md](../providers/supabase.md) |

---

## 5. 场景四：个人运维告警、CI 播报与团队群通知

| 工具 / 平台 | 免费额度与限频 | 最佳适用人群 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Bark** | 公共服务免费（支持 Docker 自建）；APNs 单条上限 4 KB | **iPhone / Mac 个人开发者**，一行 HTTP 请求毫秒级直达系统通知栏 | [bark.md](../providers/bark.md) |
| **ntfy** | 公开主题免注册收发；自托管零限额 | **Android / iOS / Web 跨平台**极简告警（云函数发通知建议自建防共享 IP 429） | [ntfy.md](../providers/ntfy.md) |
| **Telegram Bot API** | **永久免费不限月总量**（全局 30 条/秒、单群 20 条/分钟） | 个人 ChatOps 与出海项目告警（支持交互式按钮审批） | [telegram-bot.md](../providers/telegram-bot.md) |
| **飞书 / 钉钉 / 企业微信机器人** | 飞书 100 次/分钟；钉钉 20 次/分钟；企微 20 条/分钟 | **国内直连团队群告警**（**务必给钉钉加本地限流，超 20 条/分直接封 10 分钟**） | [feishu-dingtalk.md](../providers/feishu-dingtalk.md) |

### 极简多通道告警推送命令速查
```bash
# 1. Bark (iOS)
curl -X POST "https://api.day.app/YOUR_BARK_KEY/" \
  -H "Content-Type: application/json" \
  -d '{"title":"服务告警","body":"API 5xx 异常","group":"prod","level":"timeSensitive"}'

# 2. ntfy (Android / iOS / Web，建议主题名使用高强度随机串)
curl -H "Title: 部署完成" -H "Priority: high" \
  -d "v1.2.0 已上线" "https://ntfy.sh/my-secret-topic-9f8a2c"

# 3. 飞书自定义机器人
curl -X POST "https://open.feishu.cn/open-apis/bot/v2/hook/YOUR_HOOK_ID" \
  -H "Content-Type: application/json" \
  -d '{"msg_type":"text","content":{"text":"[Prod] 数据库定时备份成功"}}'
```

---

## 6. 场景五：实时音视频（RTC）、语音 AI Agent 与视频流媒体

| 平台 | 免费额度 | 适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare Realtime** | 入站免费，SFU + TURN 共享 **1,000 GB（1 TB）/月** 出站 | 已有自定义信令，追求最高免费 WebRTC 带宽 | [cloudflare.md](../providers/cloudflare.md) |
| **LiveKit Cloud** | **5,000 WebRTC 分钟 + 1,000 AI Agent 分钟 + 50 GB + $2.50 推理金** | **实时语音/视频 AI Agent** 与开源 WebRTC 会议室首选 | [livekit.md](../providers/livekit.md) |
| **Agora（声网）** | **每月 10,000 分钟永久免费** + 100 万信令消息 | 国内与出海混合网络下的稳定音视频通话与互动直播 | [agora.md](../providers/agora.md) |
| **Mux** | **10 个点播视频** + **100,000 分钟/月** 1080p 自适应流播放 | 官网产品演示视频、课程点播（免折腾 FFmpeg 转码） | [mux.md](../providers/mux.md) |

---

## 7. 避坑要点

1. **告警合并防风暴**：服务器或接口故障时极易在 10 秒内触发上百条同类报错，发送告警前务必按错误指纹做 **1–5 分钟去重合并**，防止触发钉钉 10 分钟封禁、Telegram 429 或 APNs 丢包。
2. **国内访问 Telegram API 反代**：国内主机调用 `api.telegram.org` 受限时，可部署一个极简 [Cloudflare Workers](../providers/cloudflare.md) 透传转发并绑定自有域名。

---

## 相关专题方案
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [用户认证（Auth）与事务性邮件零成本方案](./auth-and-email.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
