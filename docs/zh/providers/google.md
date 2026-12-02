# Google 免费额度指南（GCP / Firebase / Gemini）

> **中文** | [English](../../en/providers/google.md)

Google 面向开发者的免费资源主要分布在 **[Google Cloud（GCP）](https://cloud.google.com/free)**、**[Firebase](https://firebase.google.com/pricing)**、**[Gemini API / Google AI Studio](https://ai.google.dev/)** 与 **[Google Colab](https://colab.research.google.com/)** 四大体系中，适合构建全栈应用、无服务器服务与 AI 原型。

> **说明**
> - 官方免费方案总览：[Google Cloud Free Program](https://cloud.google.com/free) · [Always Free 细则](https://cloud.google.com/free/docs/free-cloud-features) · [Firebase 定价](https://firebase.google.com/pricing) · [Gemini API 定价](https://ai.google.dev/gemini-api/docs/pricing)
> - **绑卡要求**：GCP Always Free 需绑定信用卡开通结算账号；Firebase Spark 计划、Google AI Studio（Gemini API 免费层）与 Google Colab **无需绑卡**即可直接使用。
> - 新注册 GCP 账号通常可获 **90 天 $300 试用赠金**（注意：该赠金通常不适用于独立计费的 Gemini API）。下表重点列出**长期有效（Always Free / Spark / Free Tier）**的免费额度。

---

## 1. Google Cloud（Always Free 永久免费）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Compute Engine](https://cloud.google.com/compute)** | 每月 1 台非抢占式 `e2-micro` VM（仅限美国特定区域：`us-west1`、`us-central1`、`us-east1`）；**30 GB** 标准持久磁盘；**1 GB/月** 北美出站流量（不含中国与澳大利亚） | [免费细则](https://cloud.google.com/free/docs/free-cloud-features#compute) |
| **[Cloud Run](https://cloud.google.com/run)** | **200 万次请求/月**；**360,000 GiB-秒** 内存；**180,000 vCPU-秒** 计算；**1 GB/月** 北美出站流量 | [定价](https://cloud.google.com/run/pricing) |
| **[Cloud Run Functions](https://cloud.google.com/functions)** | **200 万次调用/月**；**400,000 GB-秒** 内存；**200,000 GHz-秒** 计算；5 GB 出站流量 | [定价](https://cloud.google.com/functions/pricing) |
| **[Cloud Storage](https://cloud.google.com/storage)** | **5 GB-月** 标准区域存储（限美国特定区域）；5,000 次 A 类操作、50,000 次 B 类操作/月；**5 GB/月** 出站流量 | [定价](https://cloud.google.com/storage/pricing) |
| **[BigQuery](https://cloud.google.com/bigquery)** | 每月 **1 TiB** 查询扫描量；**10 GiB** 活跃存储 | [定价](https://cloud.google.com/bigquery/pricing) |
| **[Cloud Firestore](https://cloud.google.com/firestore)** | **1 GiB** 存储；**50,000 次读取/天**；**20,000 次写入/天**；**20,000 次删除/天**；**10 GiB/月** 出站流量 | [定价](https://cloud.google.com/firestore/pricing) |
| **[Cloud Pub/Sub](https://cloud.google.com/pubsub)** | 每月 **10 GiB** 消息数据量 | [定价](https://cloud.google.com/pubsub/pricing) |
| **[Cloud Build](https://cloud.google.com/build)** | 每天 **120 构建分钟**（或每月 2,500 构建分钟，`e2-standard-2` 机型） | [定价](https://cloud.google.com/build/pricing) |
| **[Secret Manager](https://cloud.google.com/secret-manager)** | **6 个**活跃 Secret 版本；10,000 次访问操作/月 | [定价](https://cloud.google.com/secret-manager/pricing) |

---

## 2. Firebase（Spark 免费计划）

Spark 计划采用**硬限额**机制（超额后停止服务而不自动扣费）；若需使用 Cloud Functions 或新版 Cloud Storage 桶则需升级为按量付费的 Blaze 计划（Blaze 仍保留相同免费基础额度）。

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Firebase Hosting](https://firebase.google.com/docs/hosting)** | **10 GB** 存储空间；**360 MB/天** 数据传输；免费自定义域名与 SSL | [定价](https://firebase.google.com/pricing) |
| **[Firebase Authentication](https://firebase.google.com/docs/auth)** | 邮箱/密码、匿名、主流社交登录等免费最高 **50,000 MAU**（手机短信验证有独立配额与地区限制） | [定价](https://firebase.google.com/pricing) |
| **[Firebase Cloud Messaging（FCM）](https://firebase.google.com/docs/cloud-messaging)** | **完全免费且不限消息数量**，支持 Android / iOS / Web 跨平台官方系统级推送通道 | [FCM 文档](https://firebase.google.com/docs/cloud-messaging) |
| **[Cloud Firestore](https://firebase.google.com/docs/firestore)** | **1 GiB** 存储；**50,000 读取 / 20,000 写入 / 20,000 删除（每天）**；10 GiB/月出站 | [配额说明](https://firebase.google.com/docs/firestore/quotas) |
| **[Realtime Database](https://firebase.google.com/docs/database)** | **1 GB** 存储；**10 GB/月** 下载流量；最多 **100 个并发连接** | [定价](https://firebase.google.com/pricing) |

---

## 3. AI 与开发工具（Gemini API / AI Studio / Colab）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Gemini API](https://ai.google.dev/gemini-api/docs)**（通过 [Google AI Studio](https://aistudio.google.com/)） | 提供免费层（Free Tier），支持 Flash / Flash-Lite 等主力模型在限速内免费调用（具体 RPM / TPM / RPD 随模型动态调整） | [定价与限速](https://ai.google.dev/gemini-api/docs/pricing) · [速率限制](https://ai.google.dev/gemini-api/docs/rate-limits) |
| **[Google Colab](https://colab.research.google.com/)** | 免费云端 Jupyter Notebook 环境，提供动态配额的 CPU 与免费 GPU（如 T4）计算资源，长时间空闲会回收会话 | [常见问题](https://research.google.com/colaboratory/faq.html) |

---

## 4. 使用注意事项

1. **区域限制**：GCP 的 Compute Engine `e2-micro` 和 Cloud Storage 免费额度严格限定在**特定美国区域**（如 `us-central1`、`us-west1`、`us-east1`），选错区域会产生费用。
2. **数据隐私提醒（Gemini API Free Tier）**：通过 Gemini API 免费层发送的提示词与数据**可能会被 Google 用于模型改进**（除非在 EEA/UK 等特定合规区域或升级至付费层）。处理敏感业务数据时请勿使用免费层。
3. **账单与告警**：GCP Always Free 需绑定结算账号，强烈建议在 [Cloud Billing Budgets](https://cloud.google.com/billing/docs/how-to/budgets) 中设置预算告警，防止出站流量或误选配置导致意外扣费。
