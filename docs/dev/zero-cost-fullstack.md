# 零成本全栈 Web 应用架构选型指南

针对不同业务阶段与合规需求，本文整理了 **4 套经过实践验证的零成本全栈组合方案**，所有组件均基于 [厂商免费额度库](../providers/) 中的长期免费额度构建。

---

## 方案一：个人作品 / 非商用 MVP 极速组合（开发体验最优）

适合开源项目演示、黑客松、个人效率工具与验证期原型（**注意：Vercel Hobby 禁止商业盈利**）。

| 架构层 | 推荐选型 | 免费额度亮点 | 避坑提示 |
| :--- | :--- | :--- | :--- |
| **前端与全栈 API** | [Vercel](../providers/vercel.md) | 100 GB 带宽 + Fluid Compute 100 万次调用 | 严格禁止商用 |
| **主数据库** | [Neon](../providers/neon.md) 或 [Turso](../providers/turso.md) | Neon 100 CU-小时无删库风险；Turso 5 亿行读无冷启动 | 避免使用 Render 30 天过期库 |
| **用户认证** | [Clerk](../providers/clerk.md) | 50,000 MRU，Next.js 几分钟接入 | 带 Clerk 底部标识，无 MFA |
| **缓存、限流与定时任务** | [Upstash](../providers/upstash.md) | Redis 50 万次命令/月 + QStash 500 条消息/天 | 弥补 Vercel Hobby 每天 1 次 Cron 限制 |
| **异步长任务** | [Inngest](../providers/inngest.md) | 50,000 次执行/月，断点重试 | 合并 `step.run` 粒度省额度 |
| **事务性邮件** | [Resend](../providers/resend.md) | 3,000 封/月，兼容 React Email | 每日 100 封硬上限 |
| **分析、回放与报错** | [PostHog](../providers/posthog.md) + [Better Stack](../providers/better-stack.md) | 100 万事件 + 10 万报错 + 10 个存活监控 | PostHog 建议配反代防广告拦截 |

---

## 方案二：可商用、低封控风险的边缘全栈组合（强烈推荐）

适合准备开启收费的独立开发 SaaS、工具站与出海应用——核心特点是**允许商用、零出站流量费、平滑升级成本极低**。

| 架构层 | 推荐选型 | 免费额度亮点 | 升级门槛 |
| :--- | :--- | :--- | :--- |
| **DNS / CDN / 防护** | [Cloudflare](../providers/cloudflare.md) | 不限流量 CDN、DDoS 防护、Turnstile 人机验证 | Free 足够长期使用 |
| **前端与接口计算** | [Cloudflare Pages & Workers](../providers/cloudflare.md) | 静态不限流 + Workers 10 万次/天 | Paid 仅 $5/月 |
| **数据库与对象存储** | [Cloudflare D1 + R2](../providers/cloudflare.md)（或 [Turso](../providers/turso.md)） | D1 5 GB / 500 万行读每天；R2 10 GB 免出站费 | R2 需监控用量防刷 |
| **用户认证** | [Auth0](../providers/auth0.md) 或自建 Better Auth（存 D1/Neon） | Auth0 25,000 MAU 且含 1 个企业 SSO | 自建认证无席位上限 |
| **邮件发送** | [Brevo](../providers/brevo.md) 或 [Resend](../providers/resend.md) | Brevo 300 封/天（约 9,000 封/月） | 务必配置 SPF/DKIM/DMARC |
| **内容管理（CMS）** | [Sanity](../providers/sanity.md) | 100 万 CDN 请求 + 100 GB 存储/流量 | 开启 `useCdn: true` |

---

## 方案三：国内访问友好组合

面向中国内地访客时，海外直连存在较高延迟或波动，推荐如下搭配：

- **已备案域名**：[腾讯云 EdgeOne 免费版](../providers/tencent-cloud.md)（国内边缘加速 + Pages） + [阿里云函数计算 FC](../providers/aliyun.md)（每月 100 万次常态免费） + [硅基流动](../providers/siliconflow.md) / [阿里云百炼](../providers/aliyun.md)（国内直连 AI API）。
- **未备案域名（全球/亚太加速）**：[Cloudflare Pages](../providers/cloudflare.md) 或 [阿里云 ESA 国际站](../providers/aliyun.md) / [Zeabur 亚太节点](../providers/zeabur.md)。

---

## 方案四：传统容器 / 全栈自托管组合

如果你偏好 Docker Compose、Go / Java / Python 长连接后端，或希望完全掌控数据库与定时任务：

- **计算主机**：[Oracle Cloud ARM VM](../providers/oracle.md)（10 TB/月出站流量 + 200 GB 块存储），或按需自动启停的 [Fly.io](../providers/fly-io.md) / [Google Cloud Run](../providers/google.md) / [Azure Container Apps](../providers/azure.md)。
- **内网穿透与运维**：公网 Web 暴露用 [Cloudflare Tunnel](../providers/cloudflare.md)，私密 SSH / 数据库管理用 [Tailscale](../providers/tailscale.md)。
- **全栈监控告警**：主机与容器指标/日志推送至 [Grafana Cloud](../providers/grafana-cloud.md)（50 GB 日志 + 10k 指标），公网探活与状态页交给 [Better Stack](../providers/better-stack.md)。

---

## 通用避坑清单

1. **区分「硬限额」与「按量超额」**：对支持超额计费的服务（Cloudflare R2、AWS、GCP、Azure、Fly.io、阿里云百炼），开通第一天就应配置**预算告警**或**用完即停**开关。
2. **警惕数据库休眠策略**：[Supabase](../providers/supabase.md) 与 [Appwrite](../providers/appwrite.md) 连续 7 天无活动会暂停；[Render Free Postgres](../providers/render.md) 30 天后会过期删除；长期无人值守项目优先选用 [Neon](../providers/neon.md)、[Turso](../providers/turso.md) 或 [Cloudflare D1](../providers/cloudflare.md)。
3. **分离静态大文件与主站带宽**：图片、视频、安装包切勿直接走 Vercel（100 GB）或 Netlify（20 Credits/GB）带宽，应统一托管到免出站费的对象存储方案（详见 [零成本图床与媒体加速方案](./free-image-hosting.md)）。
