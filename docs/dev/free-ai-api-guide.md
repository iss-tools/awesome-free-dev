# 免费大模型 API 选型与多源容灾指南

当前多家云厂商与 AI 推理芯片公司都提供了相当可观的免费大模型 API，且**绝大多数已原生兼容 OpenAI Chat Completions 接口格式**。本文整理各主流免费 AI API 的适用场景与多源容灾设计。

---

## 1. 主流免费 AI API 场景速查表

| 厂商 | 免费额度亮点 | 网络与协议 | 最佳适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Flash / Flash-Lite 系列免费层，支持长上下文与多模态（图/音/视频） | 海外；原生 SDK / OpenAI 兼容 | 多模态理解、长文档总结、免费主力通用模型 | [google.md](../providers/google.md) |
| **Cerebras** | **100 万 Tokens/天**，晶圆芯片极速吐字 | 海外；OpenAI 兼容 | 实时补全、Agent 多轮快思考、高吞吐文本任务 | [cerebras.md](../providers/cerebras.md) |
| **Groq** | 免绑卡 LPU 超高速推理 + **Whisper 免费语音转文字** | 海外；OpenAI 兼容 | 语音转写（Whisper）、低延迟短上下文对话 | [groq.md](../providers/groq.md) |
| **OpenRouter** | 聚合多家 `:free` 模型（累计充值 $10 解锁 **1,000 次/天**） | 海外；OpenAI 兼容 | 一站式对比与切换多款最新开源/实验模型 | [openrouter.md](../providers/openrouter.md) |
| **硅基流动（SiliconFlow）** | 国内直连多款永久免费开源模型（**1,000 RPM / 50k TPM**）+ 免费 BGE Embedding / Reranker | **国内直连**；OpenAI 兼容 | 中文 RAG 知识库（Embedding + Rerank）、国内零代理开发 | [siliconflow.md](../providers/siliconflow.md) |
| **阿里云百炼** | 新人 **70+ 模型各送 100 万 Token**（总计超 7,000 万，90 天有效） | **国内直连**；OpenAI 兼容 | 国内应用冷启动、体验通义千问全系模型（记得开「用完即停」） | [aliyun.md](../providers/aliyun.md) |
| **Cloudflare Workers AI** | 每天 **10,000 Neurons**，边缘免 Key 绑定调用 | 全球边缘；REST / Binding | 已部署在 Cloudflare Workers 上的轻量文本/Embedding/图像推理 | [cloudflare.md](../providers/cloudflare.md) |
| **Mistral AI** | Experiment 免费层（~2 RPM / 500k TPM） | 海外；OpenAI 兼容 | 低频个人脚本测试、Codestral 代码实验 | [mistral.md](../providers/mistral.md) |

---

## 2. 零成本 RAG 知识库推荐搭配

构建个人或小团队 RAG（检索增强生成）应用时，可将「对话 + 向量化 + 向量库」完全零成本组合：

- **国内直连组合**：[硅基流动](../providers/siliconflow.md)（免费 `BAAI/bge-m3` Embedding + `bge-reranker-v2-m3` + 免费 Qwen 对话） + [Neon (`pgvector`)](../providers/neon.md) 或本地 Qdrant。
- **海外边缘组合**：[Google Gemini API](../providers/google.md) / [Cerebras](../providers/cerebras.md)（生成） + [Cloudflare Workers AI](../providers/cloudflare.md)（Embedding） + [Cloudflare Vectorize](../providers/cloudflare.md) / [Pinecone Starter](../providers/pinecone.md)（向量存储）。

---

## 3. 多源容灾（Fallback）与网关实践

单个免费 API 往往存在 **RPM / TPM 瞬时限流（HTTP `429`）** 或日额度耗尽问题。在生产原型中建议采用统一网关 + 优先级降级策略：

1. **统一网关层**：通过 [Cloudflare AI Gateway](../providers/cloudflare.md)（免费缓存、限流、日志与 Fallback）或在应用代码中使用统一 OpenAI SDK 封装多供应商配置。
2. **典型三级降级链路**：
   - **主线路（高速/高日额）**：Cerebras（100 万 Tokens/天）或硅基流动（国内直连）。
   - **备用线路（多模态/强能力）**：Google Gemini Flash Free Tier 或 Groq。
   - **兜底线路（多模型聚合）**：OpenRouter `:free` 列表或 Cloudflare Workers AI。
3. **只对幂等请求开启响应缓存**：对于翻译、分类、FAQ 问答等高频重复查询，在 Cloudflare AI Gateway 或 [Upstash Redis](../providers/upstash.md) 中做结果缓存，可节省 50% 以上免费额度。

---

## 4. 数据隐私与合规红线

> **重要提醒**：[Google Gemini API Free Tier](../providers/google.md)、[Mistral Experiment](../providers/mistral.md) 以及 [OpenRouter](../providers/openrouter.md) 部分 `:free` 上游提供商，在免费层条款中**允许将请求数据用于模型评估或训练改进**。
>
> **严禁**通过免费层 API 发送客户个人隐私（PII）、财务数据、密钥凭证或受 NDA 保护的企业源码；涉及敏感数据时务必切换至承诺零数据留存（Zero Data Retention）的付费 API 层或本地/自托管推理。
