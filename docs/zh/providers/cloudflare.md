# Cloudflare 免费额度指南

> **中文** | [English](../../en/providers/cloudflare.md)

[Cloudflare](https://www.cloudflare.com/) 提供了业内覆盖面最广的免费套餐之一，涵盖 CDN/DNS、安全防护、无服务器计算、存储数据库、AI 推理与零信任网络，且绝大多数开发者产品均**免收出站流量费（Egress 免费）**。

> **说明**
> - 官方定价与方案总览：[通用方案](https://www.cloudflare.com/plans/) · [开发者平台方案](https://www.cloudflare.com/plans/developer-platform/) · [Zero Trust 方案](https://www.cloudflare.com/plans/zero-trust-services/)
> - 按日计算的免费额度通常于 **UTC 00:00**（北京时间 08:00）重置。
> - 额度与规则可能随官方调整，使用前请以各服务对应的官方文档为准。

---

## 1. 基础网络与安全

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[DNS](https://developers.cloudflare.com/dns/) & [CDN](https://developers.cloudflare.com/cache/)** | 全球边缘节点加速与权威 DNS；不限流量（受限于服务条款，主要面向网页与静态资源，不适合大规模纯视频/大文件分发） | [DNS](https://developers.cloudflare.com/dns/) · [Cache](https://developers.cloudflare.com/cache/) |
| **[DDoS 防护](https://developers.cloudflare.com/ddos-protection/)** | L3/L4/L7 不限流量的自动 DDoS 缓解 | [DDoS 文档](https://developers.cloudflare.com/ddos-protection/) |
| **[SSL/TLS](https://developers.cloudflare.com/ssl/)** | 免费通用证书（Universal SSL）与源站证书（最长 15 年有效期） | [SSL/TLS 文档](https://developers.cloudflare.com/ssl/) |
| **[WAF 自定义规则](https://developers.cloudflare.com/waf/custom-rules/)** | 每个域名 **5 条**自定义规则（支持 `Block`、`Managed Challenge`、`Skip` 等；不支持正则 `matches`） | [WAF 规则文档](https://developers.cloudflare.com/waf/custom-rules/) |
| **[Turnstile](https://developers.cloudflare.com/turnstile/)**（人机验证） | **不限验证次数**；每账号最多 20 个 Widget，每个 Widget 最多 10 个域名；7 天分析数据回溯 | [套餐说明](https://developers.cloudflare.com/turnstile/plans/) |
| **[Web Analytics](https://developers.cloudflare.com/web-analytics/)** | 免费隐私友好型流量统计（不限站点与访问量；免费版不支持自定义排除/包含规则） | [限制说明](https://developers.cloudflare.com/web-analytics/limits/) |

---

## 2. 计算与站点托管

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Cloudflare Pages](https://developers.cloudflare.com/pages/)** | **静态资源不限流量、不限请求数**；**500 次构建/月**；单次部署最多 20,000 个文件，单文件最大 25 MiB | [限制说明](https://developers.cloudflare.com/pages/platform/limits/) |
| **[Workers](https://developers.cloudflare.com/workers/) / Pages Functions** | **100,000 次请求/天**；单次请求 **10 ms CPU 时间**；128 MB 内存；单次最多 50 个外部子请求；最多 100 个脚本 | [定价](https://developers.cloudflare.com/workers/platform/pricing/) · [限制](https://developers.cloudflare.com/workers/platform/limits/) |
| **[Durable Objects](https://developers.cloudflare.com/durable-objects/)** | **100,000 次请求/天**；**13,000 GB-s 计算时长/天**（SQLite 后端） | [定价](https://developers.cloudflare.com/durable-objects/platform/pricing/) · [限制](https://developers.cloudflare.com/durable-objects/platform/limits/) |
| **[Workflows](https://developers.cloudflare.com/workflows/)** | 共享 Workers 每日请求额度；**1 GB-月**状态存储；实例状态保留 **3 天**；单步 10 ms CPU 时间 | [定价](https://developers.cloudflare.com/workflows/reference/pricing/) · [限制](https://developers.cloudflare.com/workflows/reference/limits/) |
| **[Browser Run](https://developers.cloudflare.com/browser-run/)**（原 Browser Rendering） | 无头浏览器运行 **10 分钟/天**；最多 **3 个并发浏览器** | [定价](https://developers.cloudflare.com/browser-run/pricing/) · [限制](https://developers.cloudflare.com/browser-run/limits/) |

---

## 3. 存储、数据库与消息队列

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[R2](https://developers.cloudflare.com/r2/)**（对象存储） | **10 GB/月** 标准存储；**100 万次/月** A 类操作（写入/列出等）；**1,000 万次/月** B 类操作（读取等）；**出站流量免费** | [定价](https://developers.cloudflare.com/r2/pricing/) · [限制](https://developers.cloudflare.com/r2/platform/limits/) |
| **[D1](https://developers.cloudflare.com/d1/)**（SQLite 数据库） | **500 万行读取/天**；**10 万行写入/天**；账号总存储 **5 GB**（单库最大 500 MB，最多 10 个库） | [定价](https://developers.cloudflare.com/d1/platform/pricing/) · [限制](https://developers.cloudflare.com/d1/platform/limits/) |
| **[Workers KV](https://developers.cloudflare.com/kv/)**（键值存储） | **100,000 次读取/天**；写入 / 删除 / 列出各 **1,000 次/天**；**1 GB** 存储；最多 1,000 个命名空间 | [定价](https://developers.cloudflare.com/kv/platform/pricing/) · [限制](https://developers.cloudflare.com/kv/platform/limits/) |
| **[Queues](https://developers.cloudflare.com/queues/)**（消息队列） | **10,000 次操作/天**（读写删合计）；单条消息最大 128 KB；消息保留固定 **24 小时**；最多 10,000 个队列 | [定价](https://developers.cloudflare.com/queues/platform/pricing/) · [限制](https://developers.cloudflare.com/queues/platform/limits/) |
| **[Hyperdrive](https://developers.cloudflare.com/hyperdrive/)**（数据库加速） | **100,000 次查询/天**；最多配置 10 个数据库；源库最大连接池 20 | [定价](https://developers.cloudflare.com/hyperdrive/platform/pricing/) · [限制](https://developers.cloudflare.com/hyperdrive/platform/limits/) |
| **[Vectorize](https://developers.cloudflare.com/vectorize/)**（向量数据库） | **3,000 万查询维度/月**；**500 万存储维度**；最多 100 个索引；出站流量免费 | [定价](https://developers.cloudflare.com/vectorize/platform/pricing/) · [限制](https://developers.cloudflare.com/vectorize/platform/limits/) |

---

## 4. AI 服务

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Workers AI](https://developers.cloudflare.com/workers-ai/)** | **10,000 Neurons/天**（支持开源文本生成、Embedding、图像生成、语音识别等模型推理） | [定价](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [限制](https://developers.cloudflare.com/workers-ai/platform/limits/) |
| **[AI Gateway](https://developers.cloudflare.com/ai-gateway/)** | 缓存、限流、分析功能免费；最多 **10 个网关**；免费计划总计存储 **100,000 条日志**；单次可缓存请求最大 25 MB | [定价](https://developers.cloudflare.com/ai-gateway/reference/pricing/) · [限制](https://developers.cloudflare.com/ai-gateway/reference/limits/) |

---

## 5. 零信任与内网穿透

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Zero Trust](https://developers.cloudflare.com/cloudflare-one/)**（Access / Gateway） | 最多 **50 个用户免费**；包含 WARP 客户端、身份认证访问控制（ZTNA）、DNS/HTTP 安全过滤（SWG）；日志保留 **24 小时** | [方案对比](https://www.cloudflare.com/plans/zero-trust-services/) · [账号限制](https://developers.cloudflare.com/cloudflare-one/account-limits/) |
| **[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)** | 免费内网穿透（无需公网 IP 或开放端口）；每账号最多 **1,000 个 Tunnel**、50,000 条路由、单 Tunnel 最多 25 副本 | [Tunnel 文档](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) · [账号限制](https://developers.cloudflare.com/cloudflare-one/account-limits/) |

---

## 6. 邮件、音视频与图像处理

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Email Routing / Email Service](https://developers.cloudflare.com/email-service/)** | **不限**入站邮件数与转发规则；单封最大 25 MiB；支持配合 Email Workers 处理（免费计划发信仅限发往账号内已验证的目标地址） | [限制说明](https://developers.cloudflare.com/email-service/platform/limits/) |
| **[Realtime（WebRTC SFU / TURN）](https://developers.cloudflare.com/realtime/)** | 入站流量全免；SFU 与托管 TURN 共享每月 **1,000 GB（1 TB）** 免费出站流量（超额 $0.05/GB） | [Realtime 定价](https://developers.cloudflare.com/realtime/pricing/) |
| **[Images](https://developers.cloudflare.com/images/)**（图像转换） | 每月 **5,000 次唯一转换**（支持对 R2 或外部源图片做裁剪、缩放、格式转换；超额后拒绝新转换而不自动扣费；托管存储需付费） | [定价](https://developers.cloudflare.com/images/pricing/) · [转换文档](https://developers.cloudflare.com/images/optimization/transformations/url/) |

---

## 7. 使用注意事项

1. **绑卡验证要求**：R2、Zero Trust、Queues 等部分产品即使只使用免费额度，也需要先绑定信用卡或 PayPal 完成账号验证（未超额不会扣费）。
2. **超额计费行为差异**：
   - **硬限额（不自动扣费）**：Workers、D1、KV、Browser Run、Images 免费转换等在达到限额后会直接返回限流或报错，不会产生意外账单。
   - **按量计费（需留意用量）**：**R2** 开通后若超出每月免费额度会自动按量计费，建议在公开访问场景下配合 CDN 缓存或限流规则使用。
3. **平滑升级门槛**：若个人或小型项目超出免费额度，[Workers Paid 套餐](https://developers.cloudflare.com/workers/platform/pricing/)为 **$5/月** 起，同时大幅提升 Workers、D1、KV、Durable Objects、Workflows 等多项基础额度。
