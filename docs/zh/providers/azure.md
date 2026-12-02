# Microsoft Azure 免费额度指南

> **中文** | [English](../../en/providers/azure.md)

[Microsoft Azure](https://azure.microsoft.com/en-us/pricing/free-services) 为新用户提供 **30 天 $200 试用赠金**、**12 个月热门服务免费**，以及 **55+ 项永久免费（Always Free）服务**。其中容器与无服务器相关的永久免费额度对个人和中小项目非常友好。

> **说明**
> - 官方免费服务清单：[Azure Free Services](https://azure.microsoft.com/en-us/pricing/free-services) · [免费账号 FAQ](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account)
> - **绑卡与商用**：标准免费账号需绑定信用卡验证（支持商用）；高校学生可通过 Azure for Students **免绑卡**领取 $100/年 赠金。
> - 下表聚焦于**永久免费（Always Free）**的核心开发者服务。

---

## 1. Web、容器与无服务器（Always Free）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Azure Static Web Apps](https://azure.microsoft.com/en-us/products/app-service/static)** | **Free 计划**：**100 GB/月** 带宽；每应用 **500 MB** 存储、**2 个**自定义域名、免费 SSL；内置托管 Azure Functions API | [定价](https://azure.microsoft.com/en-us/pricing/details/app-service/static/) |
| **[Azure Container Apps](https://azure.microsoft.com/en-us/products/container-apps)** | 每订阅每月 **180,000 vCPU-秒**；**360,000 GiB-秒** 内存；**200 万次** HTTP 请求（Consumption 计划） | [定价](https://azure.microsoft.com/en-us/pricing/details/container-apps/) |
| **[Azure Functions](https://azure.microsoft.com/en-us/products/functions)** | Consumption 计划每月 **100 万次请求**与 **400,000 GB-秒** 资源消耗 | [定价](https://azure.microsoft.com/en-us/pricing/details/functions/) |
| **[Azure App Service](https://azure.microsoft.com/en-us/products/app-service)** | **F1 免费层**：最多 **10 个** Web/Mobile/API 应用，**1 GB** 存储空间，每天 **60 分钟**共享 CPU 时间 | [定价](https://azure.microsoft.com/en-us/pricing/details/app-service/linux/) |

---

## 2. 数据库、开发与消息服务（Always Free）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Azure SQL Database](https://azure.microsoft.com/en-us/products/azure-sql/database)** | **永久免费 Serverless 方案**：每订阅最多 **10 个**免费库，单库每月 **100,000 vCore-秒** + **32 GB 数据存储** + **32 GB 备份**（支持超额自动暂停不扣费） | [SQL 免费方案文档](https://learn.microsoft.com/en-us/azure/azure-sql/database/free-offer) |
| **[Azure Cosmos DB](https://azure.microsoft.com/en-us/products/cosmos-db)** | 每订阅可开启 1 个 Free Tier 账号：**1,000 RU/s** 吞吐量与 **25 GB** 永久免费存储（详见官方最新 Free Tier 创建页） | [Free Tier 文档](https://learn.microsoft.com/en-us/azure/cosmos-db/free-tier) |
| **[Azure DevOps](https://azure.microsoft.com/en-us/products/devops)** | 最多 **5 个免费用户**；无限私有 Git 仓库；每月 **1,800 分钟** Microsoft 托管 CI/CD 流水线（需申请免费并行作业） | [定价](https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/) |
| **[Azure Service Bus](https://azure.microsoft.com/en-us/products/service-bus)** / **[Event Grid](https://azure.microsoft.com/en-us/products/event-grid)** | Event Grid 每月 **100,000 次操作**免费；Notification Hubs 每月 **100 万次推送**免费 | [Event Grid 定价](https://azure.microsoft.com/en-us/pricing/details/event-grid/) |
| **[Azure AI Services](https://azure.microsoft.com/en-us/products/ai-services)** | 翻译（每月 200 万字符）、语音转文字（每月 5 小时）、计算机视觉（每月 5,000 次）等均提供 F0 免费层 | [免费服务列表](https://azure.microsoft.com/en-us/pricing/free-services) |

---

## 3. 使用注意事项

1. **Container Apps 缩容至零**：要确保不超额收费，请将 `minReplicas` 设为 `0`（允许空闲缩容至零）；如果设置常驻副本（`minReplicas >= 1`），全月运行时间很容易超过免费 vCPU-秒/GiB-秒配额。
2. **订阅升级与成本控制**：30 天试用期后需手动升级为按量付费（Pay-As-You-Go）才能继续使用 Always Free 服务；建议同步配置 [Azure Cost Management 预算告警](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets)。
3. **学生专属福利**：高校学生可通过 [Azure for Students](https://azure.microsoft.com/en-us/free/students/) 免绑信用卡领取每年 $100 赠金与免费服务。
