# 硅基流动（SiliconFlow / SiliconCloud）免费额度指南

> **中文** | [English](../../en/providers/siliconflow.md)

[硅基流动（SiliconFlow）](https://www.siliconflow.cn/) 是国内开发者常用的高性能开源大模型云推理平台，国内网络直连免代理、完全兼容 OpenAI API 格式，长期提供多款**永久免费开源对话、向量（Embedding）与重排序（Reranker）模型**。

> **说明**
> - 官方平台与文档：[SiliconCloud 控制台](https://cloud.siliconflow.cn/) · [官方文档中心](https://docs.siliconflow.cn/docs/userguide/introduction) · [模型广场](https://cloud.siliconflow.cn/models)
> - 注册实名后即可直接使用免费开源模型（新用户通常还附带少量体验赠金用于测试付费旗舰模型）。

---

## 1. 免费开源模型与限速明细

平台限速按**用户账号维度**生效（同一账号下多个 API Key 共享配额）：

| 模型类别 | 免费额度与典型限速 | 常见免费模型示例 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **免费对话模型（Chat / LLM）** | 免费无限调用，固定限速：**1,000 RPM**（次/分钟）、**50,000 TPM**（Tokens/分钟） | Qwen（如 7B / 8B 开源小尺寸系列）、GLM 轻量版、DeepSeek 蒸馏轻量版等（详见模型广场「免费」标签） | [官方文档中心](https://docs.siliconflow.cn/docs/userguide/introduction) |
| **免费向量与重排序（Embedding / Reranker）** | 免费调用，典型限速约 **2,000+ RPM**、**500,000 TPM** | BGE（如 `BAAI/bge-m3`、`bge-large-zh-v1.5`）、`BAAI/bge-reranker-v2-m3` 等 | [模型广场](https://cloud.siliconflow.cn/models) |

---

## 2. 使用注意事项

1. **RAG 中文生态极佳**：免费提供 `BAAI/bge-m3` Embedding 与 `bge-reranker-v2-m3` 重排序模型且国内直连延迟低，非常适合搭建中文个人知识库（如搭配 Dify、FastGPT、RAGFlow、Cherry Studio 等）。
2. **注意批量导入触发 TPM 限流**：使用 LangChain / LlamaIndex 批量切片做向量化时，并发过高容易撞到 500k TPM 或 Chat 50k TPM 上限返回 `429`，建议在代码中控制 `batch_size` 并加失败重试。
3. **区分免费版与 `Pro/` 收费版**：同名模型若带有 `Pro/` 前缀属于更高限速的付费版本，免费使用时请认准无 `Pro/` 前缀且在控制台标注「免费」的模型 ID。
