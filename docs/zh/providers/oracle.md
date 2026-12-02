# Oracle Cloud（OCI）免费额度指南

> **中文** | [English](../../en/providers/oracle.md)

[Oracle Cloud Infrastructure（OCI）](https://www.oracle.com/cloud/free/) 以业内极其慷慨的 **Always Free（永久免费）** 虚拟机与出站流量额度闻名，非常适合个人部署自托管服务、长期在线的小型后端与数据库。

> **说明**
> - 官方免费套餐总览：[Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/) · [Always Free 资源详情](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
> - 新账号同时附带 **30 天 $300 试用赠金**；试用期结束后，Always Free 资源仍可永久免费使用。

---

## 1. 计算资源（Always Free）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Ampere A1 Compute（ARM 虚拟机）](https://www.oracle.com/cloud/compute/arm/)** | 每月免费 **1,500 OCPU 小时** 与 **9,000 GB 内存小时**（约合 **2 OCPU / 12 GB RAM** 全月常驻，可拆分为多台实例；早期老政策为 4 OCPU / 24 GB，请以当前控制台与官方文档为准） | [Always Free 计算](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute) |
| **[AMD Micro VM（x86 虚拟机）](https://www.oracle.com/cloud/compute/)** | 最多 **2 台** `VM.Standard.E2.1.Micro` 实例（每台 1/8 OCPU / 1 GB RAM，最高 0.48 Gbps 带宽） | [Always Free 计算](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute) |

---

## 2. 数据库与存储（Always Free）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Autonomous Database](https://www.oracle.com/autonomous-database/)** | 最多 **2 个**自治数据库实例（ATP / ADW / JSON 等），每个 **1 OCPU / 20 GB 存储**，最多 30 个并发会话 | [Always Free 数据库](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#database) |
| **[Block Volume（块存储）](https://www.oracle.com/cloud/storage/block-volumes/)** | 账号合计 **200 GB**（包含所有 VM 的系统引导卷 Boot Volume 与数据卷；单台 VM 最小引导卷约 47–50 GB）；另含 **5 个**免费卷备份 | [Always Free 存储](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#storage) |
| **[Object Storage（对象存储）](https://www.oracle.com/cloud/storage/object-storage/)** | 标准/低频/归档存储合计 **20 GB**；每月 **50,000 次** API 请求 | [Always Free 存储](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#storage) |

---

## 3. 网络与可观测性（Always Free）

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **公网出站流量（Outbound Data Transfer）** | 每月 **10 TB** 免费出站流量；入站流量免费不限 | [网络定价](https://www.oracle.com/cloud/networking/pricing/) |
| **[Load Balancer（负载均衡）](https://docs.oracle.com/en-us/iaas/Content/Balance/Concepts/balanceoverview.htm)** | **1 个** 10 Mbps 弹性七层负载均衡器 + **1 个** 四层 Flexible Network Load Balancer | [Always Free 网络](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#networking) |
| **监控与通知** | Monitoring 5 亿数据点摄取；Notifications 100 万 HTTPS 推送 + 1,000 封邮件/月；Vault 20 个软件保护密钥 | [Always Free 详情](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) |

---

## 4. 使用注意事项

1. **Home Region 绑定**：Always Free 资源**仅能在注册时选择的 Home Region（主区域）创建**，注册后无法更改主区域，建议选区前考虑网络延迟与资源库存（热门区域 ARM 机型常出现缺货）。
2. **闲置回收机制**：
   - **计算实例**：若 Free Tier 账号下的 VM 连续 7 天 CPU / 网络 / 内存占用率极低（如 95 分位 CPU 使用率低于 20%），可能会被 Oracle 判定为闲置并自动停机或回收（升级为 PAYG 按量账号但只用免费额度可降低被回收风险）。
   - **Autonomous Database**：连续 7 天无活动会自动停止；停止超过一段时间后可能被自动删除。
3. **严禁滥用与风控**：Oracle 注册审核较严格，需使用真实信息与正规信用卡验证（会扣取少量预授权并退还），切勿频繁多开账号以免封号。
