# Vercel 免费额度指南（Hobby Plan）

> **中文** | [English](../../en/providers/vercel.md)

[Vercel](https://vercel.com/) 是 Next.js 官方背后团队打造的现代前端与全栈部署平台。其 **Hobby 计划（$0/月）** 面向个人与非商用项目，原生集成 Git 自动部署、预览环境（Preview Deployments）、全球边缘网络与 **Fluid Compute** 无服务器计算。

> **说明**
> - 官方方案与限额：[Vercel Pricing](https://vercel.com/pricing) · [Hobby 计划说明](https://vercel.com/docs/plans/hobby) · [平台限制总览](https://vercel.com/docs/limits)
> - **绑卡与商用**：无需绑定信用卡即可注册；Hobby 计划**严格限定于个人、非商用用途**，商业站点或盈利项目必须升级至 Pro 计划（$20/用户/月起）。

---

## 1. 托管、网络与构建

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Fast Data Transfer（带宽）](https://vercel.com/docs/pricing/networking)** | **100 GB/月**（超额后不支持按量加购，可能触发暂停/限流） | [网络定价](https://vercel.com/docs/pricing/networking) |
| **[Edge Requests（边缘请求）](https://vercel.com/docs/pricing/networking)** | **100 万次/月** | [网络定价](https://vercel.com/docs/pricing/networking) |
| **[构建与部署（Builds）](https://vercel.com/docs/deployments/builds)** | 单次构建最长 **45 分钟**；月总计上限约 **100 小时**；**1 个并发构建**（队列执行）；每日最多 100 次部署 | [平台限制](https://vercel.com/docs/limits) |
| **项目与自定义域名** | 最多 **200 个项目**；每个项目支持自定义域名与自动 HTTPS 证书 | [Hobby 计划](https://vercel.com/docs/plans/hobby) |
| **[Image Optimization](https://vercel.com/docs/image-optimization)** | **5,000 次图像转换/月** | [图像优化定价](https://vercel.com/docs/image-optimization/limits-and-pricing) |

---

## 2. 无服务器计算（Functions & Fluid Compute）

Vercel Functions 默认运行在 **[Fluid Compute](https://vercel.com/docs/fluid-compute)** 架构上，仅针对真实 CPU 计算时间计费（等待数据库或外部 API 的 I/O 时间不消耗 Active CPU）。

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Vercel Functions 调用次数](https://vercel.com/docs/functions)** | **100 万次/月** | [Fluid Compute 定价](https://vercel.com/docs/fluid-compute/pricing) |
| **Active CPU 时间** | **4 CPU 小时/月**（不含 I/O 等待时间） | [Fluid Compute 定价](https://vercel.com/docs/fluid-compute/pricing) |
| **Provisioned Memory** | **360 GB-小时/月**（单函数最高 **2 GB RAM / 1 vCPU**） | [Fluid Compute 定价](https://vercel.com/docs/fluid-compute/pricing) |
| **单次最大执行时长** | 默认及上限最长 **300 秒（5 分钟）**（启用 Fluid Compute 时） | [函数时长配置](https://vercel.com/docs/functions/configuring-functions/duration) |
| **[Cron Jobs（定时任务）](https://vercel.com/docs/cron-jobs)** | 最多 **100 个**定时任务，但**每天最多触发 1 次**（无法在 Hobby 计划中配置高频分钟级任务） | [Cron Jobs 用量与定价](https://vercel.com/docs/cron-jobs/usage-and-pricing) |

---

## 3. 存储、配置与可观测性

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Vercel Blob](https://vercel.com/docs/vercel-blob)**（对象存储） | **1 GB/月** 存储；**10,000 次/月** 简单操作（读取等）；**2,000 次/月** 高级操作（`put`/`list`/`copy` 等）；**10 GB/月** 数据传输 | [Blob 用量与定价](https://vercel.com/docs/vercel-blob/usage-and-pricing) |
| **[Edge Config](https://vercel.com/docs/edge-config)** | 最多 **1 个**配置存储，大小上限 **8 KB**；**100,000 次读取/月** | [Edge Config 限制](https://vercel.com/docs/edge-config/edge-config-limits) |
| **[Web Analytics](https://vercel.com/docs/analytics)** | **50,000 次事件/月** | [Analytics 限制](https://vercel.com/docs/analytics/limits-and-pricing) |
| **[Speed Insights](https://vercel.com/docs/speed-insights)** | **10,000 条数据点/月** | [Speed Insights 限制](https://vercel.com/docs/speed-insights/limits-and-pricing) |

---

## 4. 使用注意事项

1. **禁止商用**：Hobby 计划仅限个人兴趣、开源演示与学习用途，公司官网、接单项目、带商业变现/广告/电商的站点均需使用 Pro 及以上套餐。
2. **数据库生态变化**：Vercel 已将原生数据库服务整合至 [Vercel Marketplace](https://vercel.com/marketplace)（如 Neon Postgres、Upstash Redis、Supabase 等），各数据库免费额度遵循对应第三方厂商规则。
3. **无超额计费保护**：Hobby 计划采用硬限额，用完额度不会自动扣款，但站点或函数可能会被暂停直至下个计费周期。
