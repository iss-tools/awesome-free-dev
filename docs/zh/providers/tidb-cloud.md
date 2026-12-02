# TiDB Cloud 免费额度指南（Starter Plan）

> **中文** | [English](../../en/providers/tidb-cloud.md)

[TiDB Cloud](https://www.pingcap.com/tidb-cloud/) 是 PingCAP 推出的全托管分布式 NewSQL 数据库，高度兼容 **MySQL 协议**，并原生支持 HTAP（行存 + 列存分析）与向量检索。其 **Starter 计划**（原 TiDB Serverless）提供业内非常慷慨的永久免费 MySQL 兼容云数据库额度。

> **说明**
> - 官方定价与文档：[TiDB Cloud Pricing](https://www.pingcap.com/tidb-cloud-pricing-details/) · [Starter 官方文档](https://docs.pingcap.com/tidbcloud/select-cluster-tier/)
> - 无需绑定信用卡，支持自动缩容至零，非常适合需要免费云端 MySQL 的项目。

---

## 1. Starter 免费额度明细

| 维度 | 免费额度 / 限制（每实例） | 官方文档 |
| :--- | :--- | :--- |
| **免费实例数** | 每组织最多 **5 个**免费 Starter 实例 | [套餐说明](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **存储容量** | **5 GiB 行存储（Row Storage）** + **5 GiB 列存储（Column Storage）** | [定价详情](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **请求单位（RUs）** | 每月 **5,000 万 Request Units（RUs）** | [定价详情](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **连接与特性** | 最多 **400 个**并发连接；兼容 MySQL 8.0 协议、内置向量检索与数据库分支（Branching） | [限制文档](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |

---

## 2. 使用注意事项

1. **填补 PlanetScale 取消免费版后的空缺**：在 PlanetScale 下线免费 MySQL 层之后，TiDB Cloud Starter（单实例 5 GiB + 5,000 万 RU/月且可开 5 个实例）已成为目前体验最好的免费云端 MySQL 方案之一。
2. **连接超时与自动挂起**：公共端点存在约 340 秒空闲断开超时，无流量时自动缩容，客户端建议使用连接池或官方 `@tidbcloud/serverless` HTTP 驱动（支持在 Cloudflare Workers / Vercel Edge 中直连）。
