# 零成本全栈 Web 应用架构选型指南

> **中文** | [English](../../en/dev/zero-cost-fullstack.md)

针对不同业务阶段与合规需求，本文整理了 **4 套经过实践验证的零成本全栈组合方案**、跨方案选型对比矩阵、架构流量拓扑以及从 **$0 平滑过渡到 $5–$25/月** 的演进路线，所有组件均基于 [厂商免费额度库](../providers/) 构建并附带官方定价直链。

---

## 1. 典型零成本全栈请求拓扑

```mermaid
flowchart LR
    U["用户浏览器 / App"] --> CF["Cloudflare DNS / CDN / Turnstile"]
    CF --> WEB["前端与 API (Cloudflare Pages / Vercel)"]
    WEB --> AUTH["身份认证 (Clerk / Auth0)"]
    WEB --> DB["主数据库 (Neon / Turso / D1)"]
    WEB --> CACHE["缓存与限流 (Upstash Redis)"]
    WEB --> OBJ["文件与媒体 (R2 / Backblaze B2 / UploadThing)"]
    WEB --> JOB["异步任务与邮件 (Inngest / Trigger.dev + Resend)"]
    WEB --> OBS["监控与日志 (PostHog + Axiom + Better Stack)"]
```

---

## 2. 四套全栈方案横向选型矩阵

| 对比维度 | 方案一：非商用 MVP 极速组合 | 方案二：可商用边缘全栈（推荐） | 方案三：国内访问友好组合 | 方案四：容器 / VPS 自托管 |
| :--- | :--- | :--- | :--- | :--- |
| **商业用途许可** | **禁止商用**（受 Vercel Hobby 约束） | **允许商用**（全栈服务均无非商用限制） | **允许商用**（需按规完成备案与实名） | **允许商用**（自托管或合规云底座） |
| **绑卡 / 实名要求** | 大多免绑卡（R2 除外） | Cloudflare R2 需绑卡，其余多免卡 | 腾讯云 / 阿里云**必须实名认证** | Oracle / GCP / Azure / Fly 需绑卡 |
| **国内直连体验** | 一般（Vercel 海外节点波动） | 较优（Cloudflare Pages；大陆无备案加速弱） | **极佳**（EdgeOne + 函数计算内地节点） | 一般（海外机房延迟较高） |
| **冷启动 / 休眠风险** | 低（Neon 毫秒级唤醒，无 7 天停机） | **极低**（Workers / D1 / Turso 零冷启动） | 低（FC 常态化冷启动毫秒至秒级） | 中（Fly/Cloud Run 缩容至 0 有冷启动） |
| **迁移难度** | 极低（标准 Postgres / Next.js） | 低–中（Workers/D1 需留意适配器） | 低（标准容器 / HTTP 函数） | **极低**（标准 Docker Compose） |
| **平滑升级起步价** | Vercel Pro **$20/月** | Workers Paid **$5/月** | 按量或资源包按需购买 | Fly/Zeabur/VPS **$5/月** |

---

## 3. 四套场景化全栈蓝图

### 方案一：个人作品 / 非商用 MVP 极速组合（开发体验最优）

适合开源项目演示、黑客松、个人效率工具与验证期原型（**注意：Vercel Hobby 严格禁止商业盈利**）。

| 架构层 | 推荐选型 | 免费额度亮点 | 绑卡与商用限制 | 避坑提示 | 详评与官方链接 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **前端与全栈 API** | **Vercel** | 100 GB 带宽 + Fluid Compute 100 万次调用 | 免绑卡；**禁止商用** | 硬限额超额暂停，不扣费 | [站内详评](../providers/vercel.md) · [官网](https://vercel.com/pricing) |
| **主数据库** | **Neon** / **Turso** | Neon 100 CU-小时；Turso 5 亿行读无冷启动 | 均免绑卡，可商用 | 避免使用 Render 30 天过期库 | [Neon](../providers/neon.md)（[官网](https://neon.com/pricing)）· [Turso](../providers/turso.md)（[官网](https://turso.tech/pricing)） |
| **用户认证** | **Clerk** | 50,000 MRU，Next.js 几分钟接入 | 免绑卡，可商用 | 免费版带底部标识，无 MFA | [站内详评](../providers/clerk.md) · [官网](https://clerk.com/pricing) |
| **文件上传与存储** | **UploadThing** / **Backblaze B2** | UploadThing 2 GB 极速接入；B2 10 GB | 均免绑卡 | UploadThing 免费版文件默认公开 | [UploadThing](../providers/uploadthing.md)（[官网](https://uploadthing.com/pricing)）· [B2](../providers/backblaze.md) |
| **缓存与轻量定时** | **Upstash** | Redis 50 万次命令/月 + QStash 500 条/天 | 免绑卡 | 弥补 Vercel Hobby 每天 1 次 Cron 限制 | [站内详评](../providers/upstash.md) · [官网](https://upstash.com/pricing) |
| **异步长任务** | **Inngest** / **Trigger.dev** | Inngest 5 万次执行/月；Trigger.dev $5/月 | 免绑卡 | 合并 `step.run` 粒度省额度 | [Inngest](../providers/inngest.md) · [Trigger.dev](../providers/trigger-dev.md) |
| **事务性邮件** | **Resend** | 3,000 封/月，原生兼容 React Email | 免绑卡 | 每日 100 封硬上限 | [站内详评](../providers/resend.md) · [官网](https://resend.com/pricing) |
| **分析、日志与监控** | **PostHog** + **Axiom** + **Better Stack** | 100 万事件 + 500 GB 日志 + 10 探活 | 免绑卡 | PostHog 建议配反代防广告拦截 | [PostHog](../providers/posthog.md) · [Axiom](../providers/axiom.md) · [Better Stack](../providers/better-stack.md) |

### 方案二：可商用、低封控风险的边缘全栈组合（强烈推荐）

适合准备开启收费的独立开发 SaaS、出海工具站与商业应用——核心特点是**允许商用、零出站流量费、平滑升级成本极低**。

| 架构层 | 推荐选型 | 免费额度亮点 | 绑卡要求 | 升级门槛 | 详评与官方链接 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DNS / CDN / 防护** | **Cloudflare** | 不限流量 CDN、DDoS 防护、Turnstile 验证 | 基础版免绑卡 | Free 足够长期使用 | [站内详评](../providers/cloudflare.md) · [官网](https://www.cloudflare.com/plans/) |
| **前端与接口计算** | **Cloudflare Pages & Workers** | 静态不限流 + Workers 10 万次/天 | 免绑卡 | Workers Paid 仅 $5/月 | [站内详评](../providers/cloudflare.md) · [定价](https://www.cloudflare.com/plans/developer-platform/) |
| **数据库与对象存储** | **D1 + R2**（或 **TiDB** / **Turso**） | D1 5 GB / 500 万行读每天；R2 10 GB 免出站费 | R2 需绑卡；TiDB/Turso 免卡 | R2 需配强缓存防刷 | [Cloudflare](../providers/cloudflare.md) · [TiDB](../providers/tidb-cloud.md) |
| **用户认证** | **Auth0**（或自建 Better Auth） | Auth0 25,000 MAU 且含 1 个企业 SSO | 免绑卡 | 自建认证零 MAU 账单 | [站内详评](../providers/auth0.md) · [官网](https://auth0.com/pricing) |
| **邮件发送** | **Brevo** 或 **Resend** | Brevo 300 封/天（约 9,000 封/月） | 免绑卡 | 务必配 SPF/DKIM/DMARC | [Brevo](../providers/brevo.md)（[官网](https://www.brevo.com/pricing/)） |
| **内容管理（CMS）** | **Sanity** | 100 万 CDN 请求 + 100 GB 存储/流量 | 免绑卡 | 开启 `useCdn: true` | [站内详评](../providers/sanity.md) · [官网](https://www.sanity.io/pricing) |

### 方案三：国内访问友好组合

面向中国内地访客时，海外直连延迟高且易波动，推荐如下搭配：

- **已备案域名**：[腾讯云 EdgeOne 免费版](../providers/tencent-cloud.md)（[官网](https://edgeone.ai/)，国内边缘加速 + Pages） + [阿里云函数计算 FC](../providers/aliyun.md)（[免费中心](https://free.aliyun.com/)，每月 100 万次常态免费） + [硅基流动](../providers/siliconflow.md)（[文档](https://docs.siliconflow.cn/docs/userguide/introduction)）/ [智谱 BigModel](../providers/zhipu-bigmodel.md)（[官网](https://open.bigmodel.cn/)）/ [阿里云百炼](../providers/aliyun.md)（[控制台](https://bailian.console.aliyun.com/)）。
- **未备案域名（全球/亚太加速）**：[Cloudflare Pages](../providers/cloudflare.md) 或 [阿里云 ESA 国际站](../providers/aliyun.md) / [Zeabur 亚太节点](../providers/zeabur.md)（[官网](https://zeabur.com/pricing)）。

### 方案四：传统容器 / 全栈自托管组合

偏好 Docker Compose、Go / Java / Python 长连接后端，或希望完全掌控数据库与后台任务的开发者：

- **计算主机**：[Oracle Cloud ARM VM](../providers/oracle.md)（[官网](https://www.oracle.com/cloud/free/)，10 TB/月出站流量 + 200 GB 块存储），或按需自动启停的 [Fly.io](../providers/fly-io.md)（[定价](https://fly.io/pricing)）/ [Google Cloud Run](../providers/google.md)（[免费套餐](https://cloud.google.com/free)）/ [Azure Container Apps](../providers/azure.md)（[官网](https://azure.microsoft.com/en-us/pricing/free-services)）。
- **内网穿透与运维**：公网 Web 暴露用 [Cloudflare Tunnel](../providers/cloudflare.md)，私密 SSH / 数据库管理用 [Tailscale](../providers/tailscale.md)（[官网](https://tailscale.com/pricing)）。
- **全栈监控告警**：指标/日志推送至 [Grafana Cloud](../providers/grafana-cloud.md)（[定价](https://grafana.com/pricing/)），公网探活交给 [Better Stack](../providers/better-stack.md) / [UptimeRobot](../providers/uptimerobot.md)（[官网](https://uptimerobot.com/pricing/)），备份心跳交给 [Healthchecks.io](../providers/healthchecks.md)（[官网](https://healthchecks.io/pricing/)）。

---

## 4. 从 $0 到商业化的平滑升级路径

很多项目在验证成功后，其实只需花极少预算就能解决 90% 的瓶颈：

1. **阶段 1（$0/月 · 验证期）**：完全采用上述方案一或方案二，验证留存与付费意愿。
2. **阶段 2（$5/月 · 首批付费用户）**：优先购买 **[Cloudflare Workers Paid ($5/月)](../providers/cloudflare.md)**（直接解锁千万级请求、250 亿行 D1 读与长 CPU 时间），或 **[Railway Hobby / Zeabur Dev ($5/月)](../providers/railway.md)** 保证后端常驻不休眠。
3. **阶段 3（$20–$30/月 · 稳定营收期）**：按瓶颈精准加购——Next.js 商业托管升 Vercel Pro ($20/月)，或 Postgres 数据库升 Neon / Supabase 付费层，开启每日自动快照备份与高并发连接池。

---

## 5. 通用避坑清单

1. **区分「硬限额」与「按量超额」**：对支持超额计费的服务（Cloudflare R2、AWS、GCP、Azure、Fly.io、阿里云百炼），开通第一天就应配置**预算告警**或**用完即停**开关。
2. **警惕数据库休眠策略**：[Supabase](../providers/supabase.md) 与 [Appwrite](../providers/appwrite.md) 连续 7 天无活动会暂停；[Render Free Postgres](../providers/render.md) 30 天后会过期删除；长期无人值守项目优先选用 [Neon](../providers/neon.md)、[Turso](../providers/turso.md)、[TiDB Cloud](../providers/tidb-cloud.md) 或 [Cloudflare D1](../providers/cloudflare.md)。
3. **分离静态大文件与主站带宽**：图片、视频、安装包切勿直接走 Vercel（100 GB）或 Netlify（20 Credits/GB）带宽，应统一托管到免出站费的对象存储方案。

---

## 6. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | [cloudflare.md](../providers/cloudflare.md) | [官网与定价](https://www.cloudflare.com/plans/) | [Developer Platform](https://www.cloudflare.com/plans/developer-platform/) |
| **Vercel** | [vercel.md](../providers/vercel.md) | [官网与定价](https://vercel.com/pricing) | [Hobby 文档](https://vercel.com/docs/plans/hobby) |
| **Neon** | [neon.md](../providers/neon.md) | [官网与定价](https://neon.com/pricing) | [Plans 文档](https://neon.com/docs/introduction/plans) |
| **Turso** | [turso.md](../providers/turso.md) | [官网与定价](https://turso.tech/pricing) | [官方文档](https://docs.turso.tech/introduction) |
| **TiDB Cloud** | [tidb-cloud.md](../providers/tidb-cloud.md) | [官网与定价](https://www.pingcap.com/tidb-cloud-pricing-details/) | [集群档位文档](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **Clerk / Auth0** | [clerk.md](../providers/clerk.md) · [auth0.md](../providers/auth0.md) | [Clerk 定价](https://clerk.com/pricing) · [Auth0 定价](https://auth0.com/pricing) | [Clerk 文档](https://clerk.com/docs) · [Auth0 文档](https://auth0.com/docs) |
| **Upstash / Inngest / Trigger.dev** | [upstash.md](../providers/upstash.md) · [inngest.md](../providers/inngest.md) · [trigger-dev.md](../providers/trigger-dev.md) | [Upstash](https://upstash.com/pricing) · [Inngest](https://www.inngest.com/pricing) · [Trigger.dev](https://trigger.dev/pricing) | [Upstash 文档](https://upstash.com/docs/introduction) · [Trigger 限额](https://trigger.dev/docs/limits) |
| **Resend / Brevo** | [resend.md](../providers/resend.md) · [brevo.md](../providers/brevo.md) | [Resend](https://resend.com/pricing) · [Brevo](https://www.brevo.com/pricing/) | [Resend 文档](https://resend.com/docs/introduction) · [Brevo 文档](https://developers.brevo.com/) |
| **PostHog / Axiom / Better Stack** | [posthog.md](../providers/posthog.md) · [axiom.md](../providers/axiom.md) · [better-stack.md](../providers/better-stack.md) | [PostHog](https://posthog.com/pricing) · [Axiom](https://axiom.co/pricing) · [Better Stack](https://betterstack.com/pricing) | [PostHog 文档](https://posthog.com/docs) · [Axiom 限额](https://axiom.co/docs/reference/limits) |
| **腾讯云 / 阿里云 / Oracle / Fly.io** | [tencent-cloud.md](../providers/tencent-cloud.md) · [aliyun.md](../providers/aliyun.md) · [oracle.md](../providers/oracle.md) · [fly-io.md](../providers/fly-io.md) | [EdgeOne](https://edgeone.ai/) · [阿里云免费](https://free.aliyun.com/) · [OCI](https://www.oracle.com/cloud/free/) · [Fly](https://fly.io/pricing) | [OCI Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Fly 定价文档](https://fly.io/docs/about/pricing/) |

---

## 相关专题方案
- [免费云数据库与缓存选型方案](./database-selection.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [零成本图床与媒体加速方案指南](./free-image-hosting.md)
- [用户认证（Auth）与事务性邮件零成本方案](./auth-and-email.md)
