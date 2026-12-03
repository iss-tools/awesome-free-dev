# 定时任务（Cron）、异步队列与自动化工作流方案

> **中文** | [English](../../en/dev/automation-cron-workflows.md)

在无服务器架构（如 Vercel Hobby / Cloudflare Workers）中，最常见的两个瓶颈是**高频定时任务受限**与**长耗时任务容易触发函数超时**。本文从**调度精度、最长运行时长、重跑与并发配额、绑卡要求**等维度梳理免费选型、安全验签与死信监控落地模板。

---

## 1. 异步与定时任务选型决策图

```mermaid
flowchart TD
    TASK["你的后台任务是什么类型？"] --> CRON["简单定时触发 (分钟级/小时级)"]
    TASK --> LONG["多步骤长耗时 / AI Agent 后台任务"]
    TASK --> QUEUE["高并发异步削峰解耦队列"]
    TASK --> NOCODE["跨 SaaS 可视化数据串联"]

    CRON --> HTTP_CRON["HTTP 接口 → cron-job.org / Upstash QStash / Cloudflare Cron"]
    CRON --> SCRIPT_CRON["脚本/备份 → GitHub Actions schedule + Healthchecks.io"]

    LONG --> CODE_HOST["无超时云端跑重依赖 → Trigger.dev ($5/月)"]
    LONG --> EDGE_STEP["回调自有 Next.js/Workers 拆步 → Inngest / Cloudflare Workflows"]

    QUEUE --> CLOUD_Q["AWS SQS (100万/月) / GCP Pub/Sub / Cloudflare Queues"]
    NOCODE --> SAAS_AUTO["Make (1,000次/月) / Pipedream / 自建 n8n"]
```

---

## 2. 高频定时触发（Cron）多维对比

| 平台 | 免费触发额度 | 最小调度精度与超时限制 | 安全校验与绑卡 | 适用场景 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **cron-job.org** | **100% 免费**，最多 60 个任务 | **每分钟 1 次**；单次 HTTP 超时 **30 秒** | 自定义 Header 鉴权 · **免绑卡** | 外部定时敲任意 Webhook，弥补 Vercel Hobby 1 次/天限制 | [详评](../providers/cron-job-org.md) · [官网](https://cron-job.org/en/) |
| **Upstash QStash** | 每天 **500 条消息** | Cron + 精准延时任务 + 自动重试 | 原生 `Upstash-Signature` 验签 · **免绑卡** | Serverless HTTP 安全定时与异步投递 | [详评](../providers/upstash.md) · [官方定价](https://upstash.com/pricing) |
| **Cloudflare Cron Triggers** | 共享 Workers 每日 10 万次请求 | 分钟级 Cron 表达式；共享 Workers CPU 限制 | 内部触发无需公网鉴权 · **免绑卡** | 直接在 Workers 内触发定时清洗与缓存预热 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **GitHub Actions `schedule`** | **公开库无限**；私有库 2,000 分钟/月 | 最小 5 分钟（高峰有 3–15 分钟漂移）；**单 Job 6 小时** | 原生 GitHub Secrets · **免绑卡** | 定时 Python/Node 爬虫、数据库备份、静态站点定时重建 | [详评](../providers/github.md) · [官方定价](https://github.com/pricing) |

---

## 3. 持久长任务与事件驱动工作流（突破函数超时）

| 平台 | 免费额度 | 并发与超时上限 | 执行架构与绑卡 | 适用场景 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Trigger.dev** | 每月 **$5 免费算力**，10 定时任务 | **20 并发**、**无单任务执行超时上限** | 代码运行在 Trigger 云端托管容器 · **免绑卡** | AI Agent 多步长任务、视频/PDF 处理、重依赖后台任务 | [详评](../providers/trigger-dev.md) · [官方定价](https://trigger.dev/pricing) |
| **Inngest** | 每月 **50,000 次执行**、50 万事件 | **5 并发步骤**、单步受你自有端点超时限制 | 步骤回调到你自己的 Next.js/Workers 接口 · **免绑卡** | 接入极简、支持 `step.sleep` 与断点重试 | [详评](../providers/inngest.md) · [官方定价](https://www.inngest.com/pricing) |
| **Cloudflare Workflows** | 共享 Workers 请求、1 GB-月状态存储 | 单实例可等待/休眠数天至数周（历史保留 3 天） | Workers 生态原生持久化编排 · **免绑卡** | 已深度使用 Cloudflare Workers 栈的多步持久任务 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |

---

## 4. 消息队列与可视化 SaaS 自动化

| 类型 / 平台 | 免费额度 | 保留期 / 运行限制 | 绑卡与最佳用途 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **AWS SQS / SNS** | 永久免费各 **100 万次请求/月** | SQS 消息最长保留 14 天 | 需绑卡；标准云原生异步削峰解耦 | [详评](../providers/aws.md) · [AWS Free](https://aws.amazon.com/free/) |
| **Google Cloud Pub/Sub** | 永久免费 **10 GiB/月** 消息量 | 消息保留最长 7 天 | 需绑卡；高吞吐分布式事件总线 | [详评](../providers/google.md) · [GCP Free](https://cloud.google.com/free) |
| **Cloudflare Queues** | 每天 **10,000 次操作** | 队列保留 24 小时 | 免绑卡；Workers 生态轻量消费队列 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **Make（原 Integromat）** | 每月 **1,000 次操作**、2 条活跃场景 | 最短间隔 15 分钟 | 免绑卡；无代码串联 Notion / 飞书 / 邮件 / RSS | [详评](../providers/make.md) · [官方定价](https://www.make.com/en/pricing) |
| **Pipedream** | 每日免费积分、支持 Pipedream Connect OAuth | 3 个活跃工作流 | 免绑卡；快速调用第三方 OAuth SaaS API | [详评](../providers/pipedream.md) · [官方定价](https://pipedream.com/pricing) |

---

## 5. 实战模板：安全 Cron 鉴权 + 死信心跳封装

### A. Serverless Cron 接口统一鉴权（防外部恶意触发）
```ts
export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  // 执行定时业务逻辑...
  return Response.json({ ok: true });
}
```

### B. Linux 定时脚本接入 Healthchecks.io（记录耗时与异常状态）
```bash
#!/usr/bin/env bash
set -euo pipefail
PING_URL="https://hc-ping.com/YOUR-UUID"

curl -fsS -m 10 --retry 3 "${PING_URL}/start" > /dev/null
if /usr/local/bin/run-nightly-job.sh; then
  curl -fsS -m 10 --retry 3 "${PING_URL}" > /dev/null
else
  curl -fsS -m 10 --retry 3 "${PING_URL}/fail" > /dev/null
  exit 1
fi
```

---

## 6. 避坑建议

1. **所有 HTTP Cron 接口必须加鉴权**：无论使用 cron-job.org 还是 QStash，服务端接口都必须校验 `Bearer Token` 或 QStash 请求签名（`Upstash-Signature`）。
2. **Inngest 合理合并 Step 粒度**：每个 `step.run` 均消耗 1 次 Execution 额度，循环处理数百条数据时建议按批次合并执行，避免耗尽 5 万次/月配额。
3. **重度可视化工作流可自建 n8n**：如果 Make 的 1,000 次/月不够用，可在免费 [Oracle Cloud ARM VM](../providers/oracle.md) 上用 Docker 自建开源 **n8n**，彻底告别按次计费。

---

## 7. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档与限额 |
| :--- | :--- | :--- | :--- |
| **cron-job.org** | [cron-job-org.md](../providers/cron-job-org.md) | [官网](https://cron-job.org/en/) | [官方文档](https://docs.cron-job.org/) |
| **Upstash QStash** | [upstash.md](../providers/upstash.md) | [官网与定价](https://upstash.com/pricing) | [Upstash 文档](https://upstash.com/docs/introduction) |
| **Trigger.dev / Inngest** | [trigger-dev.md](../providers/trigger-dev.md) · [inngest.md](../providers/inngest.md) | [Trigger.dev](https://trigger.dev/pricing) · [Inngest](https://www.inngest.com/pricing) | [Trigger 限额](https://trigger.dev/docs/limits) · [Inngest 限额](https://www.inngest.com/docs/usage-limits/inngest) |
| **Cloudflare / GitHub** | [cloudflare.md](../providers/cloudflare.md) · [github.md](../providers/github.md) | [Cloudflare](https://www.cloudflare.com/plans/developer-platform/) · [GitHub](https://github.com/pricing) | [GitHub 文档](https://docs.github.com/) |
| **Make / Pipedream** | [make.md](../providers/make.md) · [pipedream.md](../providers/pipedream.md) | [Make](https://www.make.com/en/pricing) · [Pipedream](https://pipedream.com/pricing) | [Make 帮助](https://www.make.com/en/help/home) · [Pipedream 限额](https://pipedream.com/docs/limits/) |

---

## 相关专题方案
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
