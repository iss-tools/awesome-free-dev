# 智谱开放平台（BigModel）免费额度指南

> **中文** | [English](../../en/providers/zhipu-bigmodel.md)

[智谱开放平台（BigModel）](https://open.bigmodel.cn/) 是国内头部大模型厂商智谱 AI 推出的官方 API 平台，最大亮点是长期提供 **GLM-4-Flash**（及其迭代 Flash 系列）**永久免费调用**，国内直连稳定、完全兼容 OpenAI SDK。

> **说明**
> - 官方平台与文档：[智谱开放平台](https://open.bigmodel.cn/) · [官方接口文档](https://docs.bigmodel.cn/)
> - 注册并完成个人实名认证即可领取 API Key 并免费调用 Flash 系列模型。

---

## 1. 免费模型与额度明细

| 模型 / 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **GLM-4-Flash 系列**（如 `glm-4-flash` 等轻量高速模型） | **长期免费不限总 Token**；支持 **128K 长上下文**、多轮对话、Function Calling（工具调用）与联网搜索 | [模型概览文档](https://docs.bigmodel.cn/) |
| **并发与速率限制** | 免费模型存在账号级并发（QPS / RPM）限制（随账号等级与平台负载动态调整，个人开发与轻量工具足够） | [官方文档](https://docs.bigmodel.cn/) |
| **新人体验资源包** | 新注册实名账号通常会获赠一定额度的体验 Token，用于免费测试旗舰推理、视觉理解与代码模型 | [智谱开放平台](https://open.bigmodel.cn/) |

---

## 2. 使用注意事项

1. **国内零代理长期免费主力**：GLM-4-Flash 兼具中文理解能力强、128K 上下文与长期免费三大优势，适合作为国内个人脚本、微信/飞书机器人、文档摘要与轻量翻译的零成本主力模型。
2. **区分免费与付费模型 ID**：仅标注免费的 Flash 型号为 0 元调用；调用 Plus / Air / Vision 旗舰版或开启高并发资源包时会消耗余额，建议先在控制台核对模型单价。
