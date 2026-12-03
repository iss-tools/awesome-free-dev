# 消息推送、实时通信与音视频（RTC）零成本方案

> **中文** | [English](../../en/dev/messaging-push-rtc.md)

不同场景对「推送与实时通信」的要求截然不同：有的只需要运维告警发到自己手机，有的需要给上万 App 用户发通知，有的需要多人在线实时协作或低延迟语音通话。本文从**配额与并发、支持协议/平台、国内可用性与绑卡要求**等维度按 5 大细分场景给出选型对比与官方直达链接。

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

| 平台 | 免费额度亮点 | 支持通道与协议 | 绑卡/门槛限制 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Firebase Cloud Messaging（FCM）** | **完全免费、不限消息条数** | Android / iOS（APNs）/ Web Push | 免绑卡（国内 Android 无 GMS 不可达） | [详评](../providers/google.md) · [Firebase 定价](https://firebase.google.com/pricing) |
| **OneSignal** | Web Push **10,000 订阅/次** + 邮件 10,000 封/月；App 限 1,000 MAU | Web Push / iOS / Android / Email | 免绑卡；含分群与定时旅程 | [详评](../providers/onesignal.md) · [官方定价](https://onesignal.com/pricing) |
| **极光推送（JPush）** | 免费版每日 10 条全员广播、600 次/分钟 API | 国内 Android / iOS / 鸿蒙基础通道 | 需企业/个人实名；免费版**不含厂商离线通道** | [详评](../providers/jpush.md) · [官网](https://www.jiguang.cn/push) |

---

## 3. 场景二：SaaS 站内信铃铛与多通道通知编排

| 平台 | 免费额度 | 开源与自托管能力 | 升级门槛与对比 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Novu** | **10,000 次工作流触发/月**、5 条工作流、内置 `<Inbox />` | **开源可自托管**；自由接入自有 [Resend](../providers/resend.md)/[Brevo](../providers/brevo.md) | **独立开发者首选**；付费门槛低 | [详评](../providers/novu.md) · [官方定价](https://novu.co/pricing) |
| **Knock** | **10,000 条消息/月**（按通道×用户计）、500 接收者 | 闭源 SaaS，批处理合并极强 | 付费 Starter 起步价高（**$250/月**） | [详评](../providers/knock.md) · [官方定价](https://knock.app/pricing) |

---

## 4. 场景三：实时 WebSocket、在线协作与 IoT（MQTT）

| 平台 | 免费消息与并发额度 | 支持协议与核心优势 | 绑卡与计费注意 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Ably** | **600 万条消息/月**、200 峰值并发、500 MAU | 全球多活边缘节点；支持 **WebSocket / SSE / MQTT** | 免绑卡；超额硬停或升级 | [详评](../providers/ably.md) · [官方定价](https://ably.com/pricing) |
| **Pusher Channels** | **20 万条消息/天**、100 并发连接 | 接入极简、Presence 在线列表完善 | 免绑卡；注意广播按接收人数叠加计条 | [详评](../providers/pusher.md) · [官方定价](https://pusher.com/channels/pricing/) |
| **Cloudflare Durable Objects** | **10 万请求/天** + 13,000 GB-s/天 | 原生 **WebSocket Hibernation（休眠不断连）** | 免费层可试用；Paid 需 $5/月 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **Convex / Supabase Realtime** | Convex 100 万调用/月；Supabase 200 万消息 + 200 并发 | 数据库变更自动实时推送前端，免维护广播层 | 均免绑卡；Supabase 注意 7 天暂停 | [Convex](../providers/convex.md)（[定价](https://www.convex.dev/pricing)）· [Supabase](../providers/supabase.md) |

---

## 5. 场景四：个人运维告警、CI 播报与团队群通知

| 工具 / 平台 | 免费额度与限频 | 平台与国内直连可用性 | 核心特点与注意 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Bark** | 公共服务免费（支持 Docker 自建）；APNs 单条上限 4 KB | **iOS / Mac 专用** · 国内直连极快 | 一行 HTTP 请求毫秒级直达系统通知栏 | [详评](../providers/bark.md) · [官网](https://bark.day.app/) |
| **ntfy** | 公开主题免注册收发；自托管零限额 | **Android / iOS / Web 全平台** · 国内建议自建 | 公共服云函数发送易遇共享 IP 429 限流 | [详评](../providers/ntfy.md) · [官网](https://ntfy.sh/) |
| **Telegram Bot API** | **永久免费不限月总量**（全局 30 条/秒、单群 20/分） | 国际全端 · **国内主机需反代** | 支持 Markdown 与交互式按钮审批 | [详评](../providers/telegram-bot.md) · [Bot API 文档](https://core.telegram.org/bots/api) |
| **飞书 / 钉钉 / 企业微信机器人** | 飞书 100 次/分；钉钉 20 次/分；企微 20 条/分 | **国内直连团队群首选** | **钉钉超 20 条/分直接封禁 10 分钟** | [详评](../providers/feishu-dingtalk.md) · [飞书文档](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) |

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

| 平台 | 免费额度 | AI Agent / 延迟特性 | 绑卡与适用场景 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Realtime** | 入站免费，SFU + TURN 共享 **1,000 GB（1 TB）/月** 出站 | 全球 Anycast 低延迟 TURN/SFU | 基础免卡；已有自建信令最高带宽 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/) |
| **LiveKit Cloud** | **5,000 WebRTC 分钟 + 1,000 AI Agent 分钟 + 50 GB + $2.50 推理金** | **开源 Agents SDK 原生语音对话** | 免绑卡；AI 语音 Agent 首选 | [详评](../providers/livekit.md) · [官方定价](https://livekit.io/pricing) |
| **Agora（声网）** | **每月 10,000 分钟永久免费** + 100 万信令消息 | 支持国内+出海混合低延迟网络 | 注册免费可用；国内合规需注意实名 | [详评](../providers/agora.md) · [定价](https://www.agora.io/en/pricing/)（[声网](https://www.shengwang.cn/)） |
| **Mux** | **10 个点播视频** + **100,000 分钟/月** 1080p 自适应 HLS | 自动多码率转码与播放统计 | 免绑卡；产品演示视频/课程点播首选 | [详评](../providers/mux.md) · [官方定价](https://www.mux.com/pricing) |

---

## 7. 避坑要点

1. **告警合并防风暴**：服务器或接口故障时极易在 10 秒内触发上百条同类报错，发送告警前务必按错误指纹做 **1–5 分钟去重合并**，防止触发钉钉 10 分钟封禁、Telegram 429 或 APNs 丢包。
2. **国内访问 Telegram API 反代**：国内主机调用 `api.telegram.org` 受限时，可部署一个极简 [Cloudflare Workers](../providers/cloudflare.md) 透传转发并绑定自有域名。

---

## 8. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **Firebase / OneSignal / 极光** | [google.md](../providers/google.md) · [onesignal.md](../providers/onesignal.md) · [jpush.md](../providers/jpush.md) | [Firebase](https://firebase.google.com/pricing) · [OneSignal](https://onesignal.com/pricing) · [极光](https://www.jiguang.cn/push) | [OneSignal 文档](https://documentation.onesignal.com/) · [极光文档](https://docs.jiguang.cn/jpush) |
| **Novu / Knock** | [novu.md](../providers/novu.md) · [knock.md](../providers/knock.md) | [Novu](https://novu.co/pricing) · [Knock](https://knock.app/pricing) | [Novu 文档](https://docs.novu.co/) · [Knock 文档](https://docs.knock.app/) |
| **Ably / Pusher** | [ably.md](../providers/ably.md) · [pusher.md](../providers/pusher.md) | [Ably](https://ably.com/pricing) · [Pusher](https://pusher.com/channels/pricing/) | [Ably 限额](https://ably.com/docs/platform/pricing/limits) · [Pusher 文档](https://pusher.com/docs/) |
| **Bark / ntfy / Telegram / 飞书钉钉** | [bark.md](../providers/bark.md) · [ntfy.md](../providers/ntfy.md) · [telegram-bot.md](../providers/telegram-bot.md) · [feishu-dingtalk.md](../providers/feishu-dingtalk.md) | [Bark](https://bark.day.app/) · [ntfy](https://ntfy.sh/) · [TG Bot](https://core.telegram.org/bots/api) | [ntfy 文档](https://docs.ntfy.sh/) · [钉钉机器人](https://open.dingtalk.com/document/robots/custom-robot-access) · [企微机器人](https://developer.work.weixin.qq.com/document/path/91770) |
| **LiveKit / Agora / Mux** | [livekit.md](../providers/livekit.md) · [agora.md](../providers/agora.md) · [mux.md](../providers/mux.md) | [LiveKit](https://livekit.io/pricing) · [Agora](https://www.agora.io/en/pricing/) · [Mux](https://www.mux.com/pricing) | [LiveKit 文档](https://docs.livekit.io/) · [Agora 定价文档](https://docs.agora.io/en/video-calling/overview/pricing) · [Mux 文档](https://www.mux.com/docs) |

---

## 相关专题方案
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [用户认证（Auth）与事务性邮件零成本方案](./auth-and-email.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
