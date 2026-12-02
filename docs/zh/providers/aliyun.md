# 阿里云免费额度指南（FC / ESA / 百炼大模型）

> **中文** | [English](../../en/providers/aliyun.md)

[阿里云](https://www.aliyun.com/)（及国际站 [Alibaba Cloud](https://www.alibabacloud.com/)）为开发者提供了常态化免费的 **函数计算 FC**、边缘安全加速 **ESA**、大规模新用户免费的 **百炼（Model Studio）大模型 Token**，以及高校学生专属的云资源扶持计划。

> **说明**
> - 官方免费入口：[阿里云免费试用中心](https://free.aliyun.com/) · [百炼大模型平台](https://bailian.console.aliyun.com/) · [阿里云高校计划](https://university.aliyun.com/)
> - 多数国内站服务需完成实名认证；部分活动额度分「常态化每月免费」与「新用户阶段性赠送」，使用时注意区分。

---

## 1. 核心免费服务与额度明细

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[函数计算 FC（Serverless）](https://www.aliyun.com/product/fc)** | **常态化每月免费**：每月前 **100 万次**函数调用 + **400,000 GB-秒（CU-秒）** 计算资源（自然月初清零不结转；新用户可额外在试用中心领取专项资源包） | [FC 计费与免费额度](https://help.aliyun.com/zh/functioncompute/fc-3-0/product-overview/billing-overview) |
| **[阿里云百炼（Model Studio）](https://www.aliyun.com/product/bailian)** | 新开通实名用户可享平台内 **70+ 款主流模型（含 Qwen 通义千问系列）各 100 万免费 Token**（总计超 7,000 万 Token），开通起 **90 天有效** | [百炼新人免费额度文档](https://help.aliyun.com/zh/model-studio/new-free-quota) |
| **[边缘安全加速 ESA](https://www.aliyun.com/product/esa)** | 国际站/特定活动提供长期免费 **Entrance 版**（主打海外全球不限流加速，含免费 SSL、基础 DDoS/Bot 防护与边缘函数）；国内站提供免费试用基础版 | [ESA 产品文档](https://help.aliyun.com/zh/edge-security-acceleration/esa/product-overview/what-is-esa) |
| **[云解析 DNS](https://www.aliyun.com/product/dns)** | 免费版支持基础域名解析与常规监控 | [DNS 版本对比](https://help.aliyun.com/zh/dns/version-comparison) |
| **[阿里云高校计划](https://university.aliyun.com/)** | 通过学信网认证的在校大学生可免费领取年度 **¥300 无门槛云资源抵扣券**（可用于 ECS、OSS 等主流云产品） | [高校计划官网](https://university.aliyun.com/) |

---

## 2. 使用注意事项

1. **百炼务必开启「用完即停」**：百炼各模型的 100 万免费 Token 仅限实时推理 API（且通常限定北京或新加坡等指定地域），有效期 90 天；强烈建议在百炼控制台开启 **「免费额度用完即停」** 开关，防止超额自动转按量扣费。
2. **FC 关联资源计费**：函数计算本身有每月常态免费额度，但如果开启了公网固定 IP、NAS 挂载、SLS 日志服务或公网出站流量较大，仍可能产生周边关联费用，建议设置阿里云费用预警。
3. **国内与海外合规区分**：使用 ESA 或 CDN 加速中国内地节点需域名完成 ICP 备案。
