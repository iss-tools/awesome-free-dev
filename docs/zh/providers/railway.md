# Railway 免费额度指南（Trial / Free Plan）

> **中文** | [English](../../en/providers/railway.md)

[Railway](https://railway.com/) 是一款主打极致开发体验的云应用与数据库 PaaS 平台，支持从 GitHub 仓库或 Docker 镜像一键部署全栈服务、PostgreSQL、Redis、Cron 任务等。

> **说明**
> - 官方定价与文档：[Railway Pricing](https://railway.com/pricing) · [Free 套餐文档](https://docs.railway.com/reference/pricing/plans)
> - Railway 采用**按秒计量 + 赠送月度抵扣金（Credit）**模式，免费层达到额度上限后会自动暂停服务，不会扣费。

---

## 1. 免费阶段与额度明细

| 计划阶段 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **Trial（前 30 天试用）** | 无需绑定信用卡；一次性赠送 **$5 试用额度**；单服务最高 2 vCPU / 1 GB RAM | [套餐说明](https://docs.railway.com/reference/pricing/plans) |
| **Free Plan（长期免费）** | 30 天试用结束后自动转入 Free 计划（$0/月），每月持续赠送 **$1 使用额度**（按实际消耗的 vCPU、RAM、存储卷与流量扣减） | [计费与用量](https://docs.railway.com/reference/pricing/plans) |
| **计费维度** | 按秒计费：内存、vCPU、持久化 Volume 存储与出站网络流量均从月度 Credit 中按需抵扣 | [定价详情](https://railway.com/pricing) |

---

## 2. 使用注意事项

1. **$1/月 适合极轻量或休眠服务**：长期 Free 计划的 $1 额度不足以支撑一个高内存服务 7×24 小时全速运行；建议启用 **Serverless（App Sleeping）** 功能让空闲容器自动休眠以延长免费时长。
2. **Hobby 升级性价比高**：若需稳定常驻多个后端服务与数据库，Hobby 计划为 **$5/月**（包含每月 $5 等值资源抵扣金），适合绝大多数个人全栈项目。
3. **免绑卡试用限制**：未验证账号在 Trial 阶段仅允许部署官方模板或经过验证的仓库；验证 GitHub 活跃历史后可解锁完整部署权限。
