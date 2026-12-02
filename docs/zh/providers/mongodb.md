# MongoDB Atlas 免费额度指南（Free Cluster / M0）

> **中文** | [English](../../en/providers/mongodb.md)

[MongoDB Atlas](https://www.mongodb.com/atlas) 是 MongoDB 官方全托管多云文档数据库服务，支持部署在 AWS、Google Cloud 和 Azure 节点上。其 **Free Cluster（M0）** 永久免费且无到期时间，适合文档型数据存储、快速原型开发与轻量级全栈应用。

> **说明**
> - 官方定价与文档：[MongoDB Atlas Pricing](https://www.mongodb.com/pricing) · [Free Cluster 限制说明](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/)
> - 无需绑定信用卡，支持多云区域自由选择。

---

## 1. Free Cluster（M0）额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **集群数量** | 每个 Project 最多 **1 个** Free Cluster（M0） | [免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **存储空间** | **512 MB** 硬上限（包含数据与索引，不支持自动扩容） | [免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **计算与内存** | 共享 RAM 与共享 vCPU | [定价](https://www.mongodb.com/pricing) |
| **高可用架构** | 固定 **3 节点副本集（Replica Set）** | [免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **吞吐与连接数** | 最高约 **100 次操作/秒**；最多 **500 个并发连接**；最多 100 个数据库 / 500 个集合 | [免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **数据传输限制** | 每 7 天周期上限约 **10 GB 入站 + 10 GB 出站** | [免费集群限制](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **[Atlas Search / Vector Search](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/)** | Free 集群支持创建最多 **3 个**全文检索 / 向量检索索引 | [Vector Search 文档](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/) |

---

## 2. 使用注意事项

1. **无自动云端备份**：M0 免费集群不提供 Cloud Backup 自动快照与时间点恢复，重要数据需使用 `mongodump` 自行定期备份。
2. **长期闲置暂停**：如果集群超过 **60 天没有任何连接**，Atlas 会自动暂停集群（会发邮件提醒，可在控制台一键恢复）。
3. **版本自动升级**：免费集群固定运行官方当前维护的最新主版本，无法锁定旧版本或关闭大版本自动升级。
