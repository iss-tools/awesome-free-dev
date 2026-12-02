# Microsoft Azure Free Tier Guide

> [中文](../../zh/providers/azure.md) | **English**

[Microsoft Azure](https://azure.microsoft.com/en-us/pricing/free-services) offers new users a **30-day $200 credit**, **12 months of popular free services**, and **55+ Always Free services**. Its Always Free container and serverless quotas are especially generous for personal and small-to-medium projects.

> **Notes**
> - Official free services list: [Azure Free Services](https://azure.microsoft.com/en-us/pricing/free-services) · [Free Account FAQ](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account)
> - **Credit Card & Commercial Use**: A standard free account requires credit card verification (commercial use is allowed); university students can claim $100/year in credits via Azure for Students **without a credit card**.
> - The tables below focus on core developer services that are **Always Free**.

---

## 1. Web, Containers & Serverless (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Azure Static Web Apps](https://azure.microsoft.com/en-us/products/app-service/static)** | **Free plan**: **100 GB/month** bandwidth; **500 MB** storage per app, **2** custom domains, free SSL; built-in managed Azure Functions API | [Pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/static/) |
| **[Azure Container Apps](https://azure.microsoft.com/en-us/products/container-apps)** | **180,000 vCPU-seconds**/month, **360,000 GiB-seconds** memory/month, and **2 million** HTTP requests/month per subscription (Consumption plan) | [Pricing](https://azure.microsoft.com/en-us/pricing/details/container-apps/) |
| **[Azure Functions](https://azure.microsoft.com/en-us/products/functions)** | **1 million requests**/month and **400,000 GB-seconds** of resource consumption per month on the Consumption plan | [Pricing](https://azure.microsoft.com/en-us/pricing/details/functions/) |
| **[Azure App Service](https://azure.microsoft.com/en-us/products/app-service)** | **F1 Free tier**: up to **10** Web/Mobile/API apps, **1 GB** storage, **60 minutes/day** shared CPU time | [Pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/linux/) |

---

## 2. Databases, DevOps & Messaging (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Azure SQL Database](https://azure.microsoft.com/en-us/products/azure-sql/database)** | **Always Free Serverless offer**: up to **10** free databases per subscription; per database: **100,000 vCore-seconds**/month + **32 GB data storage** + **32 GB backup** (supports auto-pause when limit is reached with no charges) | [SQL Free Offer Docs](https://learn.microsoft.com/en-us/azure/azure-sql/database/free-offer) |
| **[Azure Cosmos DB](https://azure.microsoft.com/en-us/products/cosmos-db)** | 1 Free Tier account per subscription: **1,000 RU/s** throughput and **25 GB** Always Free storage (see official Free Tier creation page for details) | [Free Tier Docs](https://learn.microsoft.com/en-us/azure/cosmos-db/free-tier) |
| **[Azure DevOps](https://azure.microsoft.com/en-us/products/devops)** | Up to **5 free users**; unlimited private Git repositories; **1,800 minutes/month** of Microsoft-hosted CI/CD pipelines (requires requesting free parallel jobs) | [Pricing](https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/) |
| **[Azure Service Bus](https://azure.microsoft.com/en-us/products/service-bus)** / **[Event Grid](https://azure.microsoft.com/en-us/products/event-grid)** | Event Grid: **100,000 operations/month** free; Notification Hubs: **1 million pushes/month** free | [Event Grid Pricing](https://azure.microsoft.com/en-us/pricing/details/event-grid/) |
| **[Azure AI Services](https://azure.microsoft.com/en-us/products/ai-services)** | F0 Free tier available for Translator (2 million chars/month), Speech-to-Text (5 hours/month), Computer Vision (5,000 transactions/month), etc. | [Free Services List](https://azure.microsoft.com/en-us/pricing/free-services) |

---

## 3. Important Notes

1. **Scale Container Apps to Zero**: To avoid overage charges, set `minReplicas` to `0` (allowing idle scale-to-zero); leaving always-on replicas (`minReplicas >= 1`) running all month can easily exceed the free vCPU-second/GiB-second quota.
2. **Subscription Upgrade & Cost Control**: After the 30-day trial, you must manually upgrade to Pay-As-You-Go to continue using Always Free services; it is recommended to also configure [Azure Cost Management budget alerts](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets).
3. **Student Benefits**: University students can claim $100/year in credits and free services without a credit card via [Azure for Students](https://azure.microsoft.com/en-us/free/students/).
