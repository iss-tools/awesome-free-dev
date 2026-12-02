# Qdrant Cloud 免费额度指南（Free Tier）

> **中文** | [English](../../en/providers/qdrant-cloud.md)

[Qdrant](https://qdrant.tech/) 是用 Rust 编写的高性能开源向量搜索引擎，支持丰富元数据过滤、稀疏 + 稠密混合检索（Hybrid Search）与二进制量化。其托管云服务 **Qdrant Cloud** 提供永久免费的独立单节点向量集群。

> **说明**
> - 官方定价与文档：[Qdrant Cloud Pricing](https://qdrant.tech/pricing/) · [免费层文档](https://qdrant.tech/documentation/cloud/cluster-scaling/)
> - 永久免费集群**无需绑定信用卡**，且开源核心支持 Docker 一键自托管。

---

## 1. Free Tier 集群配置明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **集群硬件规格** | **1 个**永久免费单节点集群：**0.5 vCPU / 1 GB RAM / 4 GB 磁盘** | [定价页面](https://qdrant.tech/pricing/) |
| **可容纳向量规模** | 约 **100 万条** 768 维向量（或约 25 万条未压缩 1,536 维向量；开启 Binary/Scalar 量化后可扩容数倍） | [量化文档](https://qdrant.tech/documentation/guides/quantization/) |
| **核心能力** | 支持 REST / gRPC API、Payload 条件过滤、稀疏向量混合检索与多租户 Collection | [官方文档](https://qdrant.tech/documentation/) |

---

## 2. 使用注意事项

1. **闲置暂停与回收策略（重要）**：免费集群连续 **1 周无活动会被自动挂起（Suspend）**；若持续挂起超过 **4 周未重新激活会被永久删除**。长期低频使用的知识库需定期触发探活查询或做好快照备份。
2. **善用内存量化**：1 GB RAM 是主要瓶颈，导入几十万条以上 1536 维向量时建议开启 Scalar Quantization（INT8）或磁盘映射（`on_disk: true`），可显著降低内存占用。
