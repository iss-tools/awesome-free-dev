# 免费大模型 API 选型、Agent 工具与多源容灾指南

> **中文** | [English](../../en/dev/free-ai-api-guide.md)

当前多家云厂商与 AI 推理芯片公司都提供了相当可观的免费大模型 API，且**绝大多数已原生兼容 OpenAI Chat Completions 接口格式**。本文整理各主流免费 AI API、Agent 周边工具、RAG 组合方案，并给出可直接复用的多源容灾（Fallback）代码模板。

---

## 1. AI 多源容灾与网关路由架构

```mermaid
flowchart LR
    APP["AI 应用 / Agent"] --> GW["统一调用层 / Cloudflare AI Gateway (免费缓存 + 限流 + 日志)"]
    GW --> P1["主线路: Cerebras (100万 Tokens/天) / 硅基流动 (国内直连)"]
    GW -.触发 429 / 超额自动降级.-> P2["备用线路: Google Gemini Flash / Groq"]
    GW -.再次降级兜底.-> P3["兜底线路: OpenRouter :free / Cloudflare Workers AI / 智谱 Flash"]
```

---

## 2. 主流免费大模型 API 场景速查表

| 厂商 | 免费额度亮点 | 网络与协议 | 最佳适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Flash / Flash-Lite 系列免费层，支持长上下文与多模态（图/音/视频） | 海外；原生 SDK / OpenAI 兼容 | 多模态理解、长文档总结、免费主力通用模型 | [google.md](../providers/google.md) |
| **Cerebras** | **100 万 Tokens/天**，晶圆芯片极速吐字 | 海外；OpenAI 兼容 | 实时补全、Agent 多轮快思考、高吞吐文本任务 | [cerebras.md](../providers/cerebras.md) |
| **Groq** | 免绑卡 LPU 超高速推理 + **Whisper 免费语音转文字** | 海外；OpenAI 兼容 | 语音转写（Whisper）、低延迟短上下文对话 | [groq.md](../providers/groq.md) |
| **OpenRouter** | 聚合多家 `:free` 模型（累计充值 $10 解锁 **1,000 次/天**） | 海外；OpenAI 兼容 | 一站式对比与切换多款最新开源/实验模型 | [openrouter.md](../providers/openrouter.md) |
| **硅基流动（SiliconFlow）** | 国内直连多款永久免费开源模型（**1,000 RPM / 50k TPM**）+ 免费 BGE Embedding / Reranker | **国内直连**；OpenAI 兼容 | 中文 RAG 知识库（Embedding + Rerank）、国内零代理开发 | [siliconflow.md](../providers/siliconflow.md) |
| **阿里云百炼** | 新人 **70+ 模型各送 100 万 Token**（总计超 7,000 万，90 天有效） | **国内直连**；OpenAI 兼容 | 国内应用冷启动、体验通义千问全系模型（记得开「用完即停」） | [aliyun.md](../providers/aliyun.md) |
| **智谱开放平台（BigModel）** | **GLM-4-Flash 系列长期免费**（不限总 Token、128K 上下文） | **国内直连**；OpenAI 兼容 | 国内长期零代理个人脚本、机器人与长文本摘要 | [zhipu-bigmodel.md](../providers/zhipu-bigmodel.md) |
| **火山方舟（豆包）** | 单模型 50 万免费 Token + 协作奖励计划每日高额免费池 | **国内直连**；OpenAI 兼容 | 国内多模型对比与高并发测试（注意协作计划数据条款） | [volcengine-ark.md](../providers/volcengine-ark.md) |
| **Cloudflare Workers AI** | 每天 **10,000 Neurons**，边缘免 Key 绑定调用 | 全球边缘；REST / Binding | 已部署在 Cloudflare Workers 上的轻量文本/Embedding/图像推理 | [cloudflare.md](../providers/cloudflare.md) |
| **Mistral AI** | Experiment 免费层（~2 RPM / 500k TPM） | 海外；OpenAI 兼容 | 低频个人脚本测试、Codestral 代码实验 | [mistral.md](../providers/mistral.md) |

---

## 3. AI Agent 周边免费工具、模型托管与 GPU 算力

| 能力维度 | 推荐免费厂商 | 免费额度亮点 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **AI 联网搜索** | **Tavily** | 每月 **1,000 Credits**（100 RPM，免绑卡） | [tavily.md](../providers/tavily.md) |
| **动态网页转 Markdown** | **Jina AI Reader** / **Firecrawl** | Jina 免费 Key 赠 **1,000 万 Tokens**；Firecrawl **1,000 Credits/月** | [jina-ai.md](../providers/jina-ai.md) · [firecrawl.md](../providers/firecrawl.md) |
| **语音合成（TTS）与实时语音** | **ElevenLabs** + **LiveKit Cloud** | ElevenLabs 10,000 字符/月（非商用）；LiveKit 1,000 Agent 分钟/月 | [elevenlabs.md](../providers/elevenlabs.md) · [livekit.md](../providers/livekit.md) |
| **开源权重托管与 Demo 展示** | **Hugging Face** | 免费托管开源模型与数据集 + Spaces CPU Basic（2C16G）+ 每日 ZeroGPU | [huggingface.md](../providers/huggingface.md) |
| **Serverless GPU 推理** | **Modal** | 每月赠送 **$30 免费算力额度**，按秒运行 T4/L4/A10G | [modal.md](../providers/modal.md) |
| **离线训练与微调** | **Kaggle Notebooks** / **Colab** | Kaggle 每周稳定 **30 小时双卡 T4 GPU + 20 小时 TPU** | [kaggle.md](../providers/kaggle.md) · [google.md](../providers/google.md) |

---

## 4. 零成本 RAG 知识库推荐搭配

- **国内直连组合**：[硅基流动](../providers/siliconflow.md)（免费 `BAAI/bge-m3` Embedding + `bge-reranker-v2-m3` + 免费 Qwen 对话）或 [智谱 BigModel](../providers/zhipu-bigmodel.md) + [Neon (`pgvector`)](../providers/neon.md) 或 [Qdrant Cloud](../providers/qdrant-cloud.md)。
- **海外边缘组合**：[Google Gemini API](../providers/google.md) / [Cerebras](../providers/cerebras.md)（生成） + [Cloudflare Workers AI](../providers/cloudflare.md)（Embedding） + [Cloudflare Vectorize](../providers/cloudflare.md) / [Pinecone Starter](../providers/pinecone.md)（向量存储）。

---

## 5. 实战代码：OpenAI SDK 多源容灾（自动跳过 429 限流）

利用各家均兼容 OpenAI API 的特点，用不到 30 行 TypeScript 即可实现自动降级容灾：

```ts
import OpenAI from "openai";

const PROVIDERS = [
  { name: "cerebras", baseURL: "https://api.cerebras.ai/v1", apiKey: process.env.CEREBRAS_API_KEY, model: "llama-3.3-70b" },
  { name: "groq", baseURL: "https://api.groq.com/openai/v1", apiKey: process.env.GROQ_API_KEY, model: "llama-3.3-70b-versatile" },
  { name: "openrouter", baseURL: "https://openrouter.ai/api/v1", apiKey: process.env.OPENROUTER_API_KEY, model: "meta-llama/llama-3.3-70b-instruct:free" },
];

export async function chatWithFallback(prompt: string) {
  let lastError: unknown;
  for (const p of PROVIDERS) {
    if (!p.apiKey) continue;
    try {
      const client = new OpenAI({ baseURL: p.baseURL, apiKey: p.apiKey });
      const res = await client.chat.completions.create({
        model: p.model,
        messages: [{ role: "user", content: prompt }],
      });
      return { provider: p.name, content: res.choices[0]?.message?.content ?? "" };
    } catch (err) {
      lastError = err; // 遇到 429 限流或 5xx 自动切换下一供应商
    }
  }
  throw lastError;
}
```

> **提示**：对于翻译、分类、FAQ 等高频重复查询，建议前置 [Cloudflare AI Gateway](../providers/cloudflare.md) 或 [Upstash Redis](../providers/upstash.md) 做结果缓存，可立省 50% 以上免费调用量。

---

## 6. 数据隐私与合规红线

> **重要提醒**：[Google Gemini API Free Tier](../providers/google.md)、[Mistral Experiment](../providers/mistral.md)、[火山方舟协作奖励计划](../providers/volcengine-ark.md) 以及 [OpenRouter](../providers/openrouter.md) 部分 `:free` 上游提供商，在免费层条款中**允许将请求数据用于模型评估或训练改进**。
>
> **严禁**通过免费层 API 发送客户个人隐私（PII）、财务数据、密钥凭证或受 NDA 保护的企业源码；涉及敏感数据时务必切换至承诺零数据留存（Zero Data Retention）的付费 API 层或本地/自托管推理。

---

## 相关专题方案
- [免费云数据库与缓存选型方案](./database-selection.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
