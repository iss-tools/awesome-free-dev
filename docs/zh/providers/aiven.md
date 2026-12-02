# Aiven 免费额度指南（Free Tier）

> **中文** | [English](../../en/providers/aiven.md)

[Aiven](https://aiven.io/) 是专注于开源数据基础设施的全托管多云平台（支持 AWS、GCP、Azure、DigitalOcean 等底层云），面向个人开发者提供**免绑信用卡的永久免费**托管 PostgreSQL、MySQL、Valkey（Redis 兼容）、OpenSearch 与 Kafka 实例。

> **说明**
> - 官方定价与文档：[Aiven Free Plans](https://aiven.io/pricing) · [免费套餐文档](https://aiven.io/docs/platform/concepts/free-plan)
> - 无需绑定信用卡，适合需要标准原版 MySQL / PostgreSQL / Kafka / OpenSearch 协议的开发者。

---

## 1. 永久免费数据服务明细

| 服务 | 免费实例规格 | 官方文档 |
| :--- | :--- | :--- |
| **Aiven for PostgreSQL** | 1 台独立 VM：**1 vCPU / 1 GB RAM / 5 GB 磁盘** | [免费套餐说明](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for MySQL** | 1 台独立 VM：**1 vCPU / 1 GB RAM / 5 GB 磁盘** | [免费套餐说明](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for Valkey（Redis 开源分支）** | 1 台独立 VM：**1 vCPU / 1 GB RAM**（完全兼容 Redis 客户端） | [免费套餐说明](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for OpenSearch** | 最高 **4 GB RAM / 20 GB 磁盘** 免费全文检索集群 | [免费套餐说明](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for Apache Kafka** | 免费体验集群（读写带宽约 250 KB/s，消息保留 3 天） | [免费套餐说明](https://aiven.io/docs/platform/concepts/free-plan) |

---

## 2. 使用注意事项

1. **云端免费开源中间件全能手**：Aiven 是少数**同时免费提供托管 MySQL、PostgreSQL、Valkey、OpenSearch 与 Kafka** 且免绑卡的平台，非常方便做多中间件学习与个人项目验证。
2. **网络与高可用限制**：免费层均为单节点实例，不支持自定义 VPC、静态 IP 与跨机房高可用；部分服务长期无连接时会被暂停休眠（可登录控制台重启）。
