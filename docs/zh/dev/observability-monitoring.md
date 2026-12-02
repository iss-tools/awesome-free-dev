# 免费日志、错误追踪、存活监控与可观测性方案

> **中文** | [English](../../en/dev/observability-monitoring.md)

线上项目最怕「挂了不知道、报错没现场、备份静默失败」。合理组合以下免费可观测性工具，可以零成本搭建出覆盖 **前端报错 + 后端日志 + 指标链路 + 公网探活 + Cron 心跳** 的企业级监控体系。

---

## 1. 全栈零成本可观测性拓扑

```mermaid
flowchart LR
    FE["前端浏览器"] --> PH["PostHog / Sentry (错误堆栈 + 回放 + 分析)"]
    API["Serverless / 后端服务"] --> AX["Axiom (500 GB/月 日志持久检索)"]
    VPS["VPS / Docker 主机 (Grafana Alloy)"] --> GC["Grafana Cloud (10k 指标 + 50 GB 日志/链路)"]
    CRON["定时备份 / 批处理脚本"] --> HC["Healthchecks.io (20 个死信心跳)"]
    EXT["公网健康检查"] --> UP["Better Stack / UptimeRobot (状态页 + 探活)"]

    AX & GC & HC & UP --> NOTIFY["告警触达 (Bark / Telegram / 飞书 / 邮件)"]
```

---

## 2. 五大监控维度选型矩阵

| 监控维度 | 首选免费厂商 | 核心免费额度 | 关键避坑点 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **前后端错误追踪（Error Tracking）** | **PostHog** / **Sentry** | PostHog **10 万异常/月**（不限团队人数）；Sentry 5,000 错误 + 500 万 Spans（限 1 人） | 独立开发重 Source Map 堆栈选 Sentry；多人团队选 PostHog | [posthog.md](../providers/posthog.md) · [sentry.md](../providers/sentry.md) |
| **海量应用日志（Logs）** | **Axiom** | **500 GB/月摄取**、30 天保留、25 GB 存储、APL 查询 | 限 3 个 Datasets、单 Dataset 最多 256 个字段 | [axiom.md](../providers/axiom.md) |
| **全栈指标与链路（Metrics / Traces）** | **Grafana Cloud** | **10,000 活跃指标序列** + **50 GB 日志** + **50 GB 追踪** + **50 GB 剖析**（14 天） | 切勿把 `user_id` / `request_id` 写入 Prometheus Label 导致基数爆炸 | [grafana-cloud.md](../providers/grafana-cloud.md) |
| **网站存活探活 & 公开状态页** | **Better Stack** / **UptimeRobot** | Better Stack 10 监控点（3 分钟间隔 + Slack）；UptimeRobot **50 监控点**（5 分钟间隔，仅邮件） | 站点少要颜值与 Slack 告警选 Better Stack；站点多选 UptimeRobot | [better-stack.md](../providers/better-stack.md) · [uptimerobot.md](../providers/uptimerobot.md) |
| **定时任务 / 备份心跳死信监控** | **Healthchecks.io** | **20 个监控项**、免费支持 Slack / Telegram / ntfy / 飞书钉钉 Webhook | 专门监控内网备份脚本静默崩溃（被动等 Ping） | [healthchecks.md](../providers/healthchecks.md) |

---

## 3. 两套黄金零成本监控组合

### 组合 A：现代 Serverless / Web SaaS 监控套件
- **用户分析 + 会话回放 + 错误追踪**：[PostHog](../providers/posthog.md)（100 万事件 + 5,000 回放 + 10 万报错，不限成员）。
- **Vercel / Cloudflare 持久化日志**：[Axiom](../providers/axiom.md)（500 GB/月 + 30 天历史）。
- **外网存活探测 + 公开 Status Page**：[Better Stack](../providers/better-stack.md)（异常自动推 Slack / 邮件）。

### 组合 B：自托管 VPS / Docker / 微服务全栈监控套件
- **主机指标 + Docker 日志 + OTLP 链路**：在 [Oracle Cloud ARM VM](../providers/oracle.md) 部署轻量 **Grafana Alloy**，直推 [Grafana Cloud](../providers/grafana-cloud.md)（免自建 Prometheus + Loki 吃内存）。
- **数据库备份与 Cron 心跳监控**：脚本末尾 `curl` 上报 [Healthchecks.io](../providers/healthchecks.md)，超时未报立即推 [Bark](../providers/bark.md) / [Telegram Bot](../providers/telegram-bot.md) / [飞书机器人](../providers/feishu-dingtalk.md)。
- **批量站点存活巡检**：[UptimeRobot](../providers/uptimerobot.md)（最多挂 50 个域名/端口）。

---

## 4. 关键省额度配置片段

### A. Sentry 省额度采样配置（守住 50 次/月会话回放）
```ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,          // 仅采样 10% 性能链路
  replaysSessionSampleRate: 0,    // 正常访问不录屏，彻底省掉免费 50 次回放额度
  replaysOnErrorSampleRate: 1.0,  // 仅当发生报错时录制现场回放
});
```

### B. Next.js 为 PostHog 配置同域反代（防广告拦截器屏蔽）
在 `next.config.ts` 中添加 Rewrites，前端 SDK 的 `api_host` 指向 `/ingest` 即可绕过绝大多数广告屏蔽规则：
```ts
export default {
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
};
```

---

## 5. 实战避坑要点

1. **日志分级上报**：生产环境默认仅上报 `WARN` / `ERROR` 与关键业务审计日志，避免高频 `DEBUG` 与 `/health` 探活日志刷爆 Axiom 字段数或 Grafana Cloud 50 GB 上限。
2. **公网探活避开唤醒休眠陷阱**：如果用 UptimeRobot 每 5 分钟探活 [Render Free](../providers/render.md) 或 [Fly.io](../providers/fly-io.md)，会阻止服务进入休眠，导致 750 小时或 $5 月度算力很快耗尽——仅对需要长期在线的核心服务配置高频探活。

---

## 相关专题方案
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
