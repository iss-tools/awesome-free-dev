# 火山方舟（豆包大模型）免费额度指南

> **中文** | [English](../../en/providers/volcengine-ark.md)

[火山方舟（Volcengine ModelArk）](https://www.volcengine.com/product/ark) 是字节跳动火山引擎旗下的一站式大模型服务平台，聚合了自研**豆包（Doubao）系列**及 DeepSeek、Kimi 等主流开源与闭源模型，面向个人实名开发者提供丰厚的免费推理 Token 额度。

> **说明**
> - 官方入口与文档：[火山方舟产品页](https://www.volcengine.com/product/ark) · [官方帮助文档](https://www.volcengine.com/docs/82379)
> - 兼容 OpenAI SDK 格式，国内直连速度快；免费额度政策常结合「新手免费额度」或「模型协作奖励计划」发放。

---

## 1. 免费推理额度明细

| 计划 / 权益 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **单模型免费推理额度** | 实名开发者在方舟控制台开通模型服务后，通常可享**每个模型独立 50 万免费 Tokens**（涵盖豆包通用、视觉、Embedding 及部分第三方合作模型） | [方舟计费与免费额度](https://www.volcengine.com/docs/82379) |
| **协作奖励计划（每日刷新额度）** | 参与控制台「协作奖励计划」后，符合条件的豆包及代码模型可获得**每日 50 万至数百万级免费 Tokens**（以控制台当期活动规则为准） | [火山方舟官网](https://www.volcengine.com/product/ark) |
| **适用范围** | 主要抵扣在线推理 API（Chat / Completions / Embedding）；微调训练与专属托管不参与抵扣 | [方舟文档](https://www.volcengine.com/docs/82379) |

---

## 2. 使用注意事项

1. **协作计划的数据条款**：参与「协作奖励计划」获取每日高额免费 Token 通常需同意将部分脱敏调用数据用于模型优化；**切勿**在使用协作免费额度时传输敏感个人隐私或企业机密数据。
2. **核对控制台额度开关**：免费额度用尽后默认可能转入按量付费，建议在控制台开启额度预警或按需设置消费限制。
