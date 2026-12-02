# 定时任务（Cron）、异步队列与自动化工作流方案

> **中文** | [English](../../en/dev/automation-cron-workflows.md)

在无服务器架构（如 Vercel Hobby / Cloudflare Workers）中，最常见的两个瓶颈是**高频定时任务受限**与**长耗时任务容易触发函数超时**。本文按任务类型梳理免费选型、安全验签与死信监控落地模板。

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

## 2. 高频定时触发（Cron）免费方案

| 平台 | 免费触发能力 | 特点与适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **cron-job.org** | **100% 免费，支持每分钟 1 次**（单次超时 30 秒） | 外部定时调用任意 HTTP Webhook / API，弥补 Vercel Hobby 每天仅限 1 次 Cron 的短板 | [cron-job-org.md](../providers/cron-job-org.md) |
| **Upstash QStash** | 每天 **500 条消息**（支持 Cron 表达式 + 延时任务 + 自动重试 + 签名验签） | Serverless HTTP 消息队列与安全定时触发首选 | [upstash.md](../providers/upstash.md) |
| **Cloudflare Cron Triggers** | 共享 Workers 每日 10 万次请求额度 | 直接在 Cloudflare Workers 内触发定时脚本（零外部网络开销） | [cloudflare.md](../providers/cloudflare.md) |
| **GitHub Actions `schedule`** | **公开仓库无限免费**；私有仓库每月 2,000 分钟 | 定时运行 Python/Node 爬虫、数据库备份脚本、日报生成（高峰有几分钟漂移） | [github.md](../providers/github.md) |

---

## 3. 持久长任务与事件驱动工作流（突破函数超时）

| 平台 | 免费额度 | 架构差异与适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Trigger.dev** | 每月 **$5 免费算力**、20 并发、10 定时任务、**无执行超时上限** | 代码托管运行在 Trigger 云端容器，适合 AI Agent 多步长任务、视频/PDF 处理、重依赖任务 | [trigger-dev.md](../providers/trigger-dev.md) |
| **Inngest** | 每月 **50,000 次执行**、50 万事件、5 并发步骤 | 将步骤事件回调到你自己的 Next.js / Workers 接口执行，接入极简、支持断点重试与 `step.sleep` | [inngest.md](../providers/inngest.md) |
| **Cloudflare Workflows** | 共享 Workers 每日请求、1 GB-月状态存储、保留 3 天 | 已全面使用 Cloudflare Workers 生态时的原生持久化工作流 | [cloudflare.md](../providers/cloudflare.md) |

---

## 4. 消息队列与可视化 SaaS 自动化

| 类型 / 平台 | 免费额度 | 最佳用途 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **AWS SQS / SNS** | 永久免费各 **100 万次请求/月** | 标准云原生异步解耦、削峰填谷 | [aws.md](../providers/aws.md) |
| **Google Cloud Pub/Sub** | 永久免费 **10 GiB/月** 消息量 | 高吞吐分布式事件总线 | [google.md](../providers/google.md) |
| **Cloudflare Queues** | 每天 **10,000 次操作**（保留 24 小时） | Workers 生态轻量异步消费队列 | [cloudflare.md](../providers/cloudflare.md) |
| **Make（原 Integromat）** | 每月 **1,000 次操作**、2 条活跃场景 | 无代码串联 Notion / 飞书 / 邮件 / RSS / AI API | [make.md](../providers/make.md) |
| **Pipedream** | 每日免费积分，支持代码步骤 + Pipedream Connect OAuth | 需调用第三方 OAuth SaaS API 的轻量代码工作流 | [pipedream.md](../providers/pipedream.md) |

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

## 相关专题方案
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
