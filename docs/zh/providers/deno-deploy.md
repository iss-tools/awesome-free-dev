# Deno Deploy 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/deno-deploy.md)

[Deno Deploy](https://deno.com/deploy) 是 Deno 官方推出的全球分布式边缘计算平台，基于 V8 Isolate 运行 TypeScript / JavaScript / WebAssembly，无需冷启动即可在全球数十个边缘节点响应请求，并内置 Deno KV 与 Cron 定时任务。

> **说明**
> - 官方定价与文档：[Deno Deploy Pricing](https://deno.com/deploy/pricing) · [官方平台文档](https://docs.deno.com/deploy/)
> - 无需绑定信用卡，Free 计划采用硬限额，不会产生超额账单。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **入站请求数** | **100 万次请求/月** | [定价与限额](https://deno.com/deploy/pricing) |
| **Active CPU 计算时间** | **10 小时/月**（仅计入实际 CPU 执行耗时，等待外部网络 I/O 不消耗 CPU 时间） | [定价与限额](https://deno.com/deploy/pricing) |
| **内存时间（Memory）** | **150 GiB-小时/月**（单应用默认内存约 512–768 MB，空闲自动缩容至零） | [定价与限额](https://deno.com/deploy/pricing) |
| **出站带宽（Egress）** | **20 GiB/月** | [定价与限额](https://deno.com/deploy/pricing) |
| **自定义域名** | 最多 **5 个**自定义域名（含自动 HTTPS 证书） | [域名配置](https://docs.deno.com/deploy/reference/domains/) |
| **[Deno KV](https://docs.deno.com/deploy/kv/)** & **[Deno Cron](https://docs.deno.com/deploy/reference/cron/)** | 内置分布式键值存储与边缘定时任务（免运维配置，直接通过标准 Deno API 调用） | [Deno KV 文档](https://docs.deno.com/deploy/kv/) |

---

## 2. 使用注意事项

1. **原生 TypeScript & Web 标准**：无需繁琐构建配置，直接推送 GitHub 仓库即可秒级部署，并原生兼容多数 npm 包与 Node.js API。
2. **Active CPU 优势**：由于网络 I/O 等待不计入 Active CPU，非常适合作为 AI 接口转发、Webhook 处理、RSS 聚合与轻量 SSR 站点（如 Fresh / Hono / Astro）。
3. **单请求限制**：单次请求 CPU 执行时长与响应体大小均受平台限制，重计算或长时间流媒体转码任务不适合部署在边缘 Isolate 中。
