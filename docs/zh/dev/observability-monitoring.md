# 免费日志、错误追踪、存活监控与可观测性方案

> **中文** | [English](../../en/dev/observability-monitoring.md)

线上项目最怕「挂了不知道、报错没现场、备份静默失败」。合理组合以下免费可观测性工具，从**数据保留期、团队席位、绑卡要求与超额保护**维度综合选型，即可零成本搭建出覆盖 **前端报错 + 后端日志 + 指标链路 + 公网探活 + Cron 心跳** 的企业级监控体系。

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

## 2. 五大监控维度多维选型矩阵

| 监控维度 | 首选免费厂商 | 核心免费额度 | 数据保留期与团队席位 | 绑卡与避坑点 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **前后端错误追踪 & 产品分析** | **PostHog** / **Sentry** | PostHog **100 万事件 + 10 万异常/月**；Sentry 5,000 错误 + 500 万 Spans | PostHog **不限团队成员**；Sentry 限 1 席位（90 天） | 均免绑卡；个人重 Source Map 选 Sentry，团队选 PostHog | [PostHog](../providers/posthog.md)（[定价](https://posthog.com/pricing)）· [Sentry](../providers/sentry.md)（[定价](https://sentry.io/pricing/)） |
| **海量应用日志（Logs）** | **Axiom** | **500 GB/月摄取**、25 GB 压缩存储、APL 查询 | 保留 **30 天**；不限用户数 | 免绑卡；限 3 个 Datasets，单 Dataset 最多 256 字段 | [详评](../providers/axiom.md) · [官方定价](https://axiom.co/pricing) |
| **全栈指标与链路（Metrics / Traces）** | **Grafana Cloud** | **10,000 活跃指标** + **50 GB 日志/追踪/剖析** + 500 VUh k6 | 指标/日志保留 **14 天**；限 3 名成员 | 免绑卡；切勿把 `user_id`/`request_id` 放 Prometheus Label | [详评](../providers/grafana-cloud.md) · [官方定价](https://grafana.com/pricing/) |
| **网站存活探活 & 公开状态页** | **Better Stack** / **UptimeRobot** | Better Stack 10 监控（3 分钟间隔 + Slack）；UptimeRobot **50 监控**（5 分钟） | Better Stack 带高颜值 Status Page；UptimeRobot 仅邮件 | 均免绑卡；站点少要告警渠道选 Better Stack | [Better Stack](../providers/better-stack.md)（[定价](https://betterstack.com/pricing)）· [UptimeRobot](../providers/uptimerobot.md) |
| **定时任务 / 备份心跳死信监控** | **Healthchecks.io** | **20 个监控项**，支持 Slack / Telegram / ntfy / 飞书钉钉 Webhook | 保留最近 **100 次 Ping 记录**；开源可自建 | 免绑卡；专治内网备份脚本静默崩溃 | [详评](../providers/healthchecks.md) · [官方定价](https://healthchecks.io/pricing/) |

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
      { source: "/ingest/:path*", destination: "https://us-assets.i.posthog.com/:path*" },
    ];
  },
};
```

---

## 5. 实战避坑要点

1. **日志分级上报**：生产环境默认仅上报 `WARN` / `ERROR` 与关键业务审计日志，避免高频 `DEBUG` 与 `/health` 探活日志刷爆 Axiom 字段数或 Grafana Cloud 50 GB 上限。
2. **公网探活避开唤醒休眠陷阱**：如果用 UptimeRobot 每 5 分钟探活 [Render Free](../providers/render.md) 或 [Fly.io](../providers/fly-io.md)，会阻止服务进入休眠，导致 750 小时或 $5 月度算力很快耗尽——仅对需要长期在线的核心服务配置高频探活。

---

## 6. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **PostHog** | [posthog.md](../providers/posthog.md) | [官网与定价](https://posthog.com/pricing) | [PostHog 文档](https://posthog.com/docs) |
| **Sentry** | [sentry.md](../providers/sentry.md) | [官网与定价](https://sentry.io/pricing/) | [Quotas 配额文档](https://docs.sentry.io/pricing/quotas/) |
| **Axiom** | [axiom.md](../providers/axiom.md) | [官网与定价](https://axiom.co/pricing) | [Limits 限额文档](https://axiom.co/docs/reference/limits) |
| **Grafana Cloud** | [grafana-cloud.md](../providers/grafana-cloud.md) | [官网与定价](https://grafana.com/pricing/) | [计费与额度控制](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/) |
| **Better Stack** | [better-stack.md](../providers/better-stack.md) | [官网与定价](https://betterstack.com/pricing) | [Uptime 产品文档](https://betterstack.com/docs/) |
| **UptimeRobot** | [uptimerobot.md](../providers/uptimerobot.md) | [官网与定价](https://uptimerobot.com/pricing/) | [帮助中心](https://uptimerobot.com/help/) |
| **Healthchecks.io** | [healthchecks.md](../providers/healthchecks.md) | [官网与定价](https://healthchecks.io/pricing/) | [官方文档](https://healthchecks.io/docs/) |

---

## 相关专题方案
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
- [定时任务（Cron）、异步队列与自动化工作流方案](./automation-cron-workflows.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
