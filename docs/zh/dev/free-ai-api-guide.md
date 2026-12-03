# 免费大模型 API 选型、Agent 工具与多源容灾指南

> **中文** | [English](../../en/dev/free-ai-api-guide.md)

当前多家云厂商与 AI 推理芯片公司都提供了相当可观的免费大模型 API，且**绝大多数已原生兼容 OpenAI Chat Completions 接口格式**。本文从**配额与速率（RPM/TPM）、网络直连性、数据训练隐私政策、绑卡/实名门槛**四个关键维度梳理选型与多源容灾模板。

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

## 2. 主流免费大模型 API 多维速查表

| 厂商 | 免费额度与速率 | 网络与协议支持 | 数据隐私红线（免费层） | 绑卡/实名与适用场景 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Flash / Flash-Lite 免费层（RPM/TPM 依模型配额） | 海外；原生 SDK / OpenAI 兼容 | **可能用于模型改进训练** | 免绑卡；多模态理解与长文档总结 | [详评](../providers/google.md) · [AI Studio](https://ai.google.dev/) |
| **Cerebras** | **100 万 Tokens/天**，极速吐字 | 海外；OpenAI 兼容 | 隐私政策相对友好（请核对条款） | 免绑卡；Agent 多轮快思考 | [详评](../providers/cerebras.md) · [官网](https://www.cerebras.ai/pricing) |
| **Groq** | LPU 免费高频推理 + **Whisper 免费语音转文字** | 海外；OpenAI 兼容 | 需检查 API 数据留存开关 | 免绑卡；语音转写与低延迟对话 | [详评](../providers/groq.md) · [限流文档](https://console.groq.com/docs/rate-limits) |
| **OpenRouter** | 聚合 `:free` 模型（累计充值 $10 解锁 **1,000 次/天**） | 海外；OpenAI 兼容 | **部分免费上游可训练/记录提示词** | 基础免卡；一站式切换多开源模型 | [详评](../providers/openrouter.md) · [免费模型](https://openrouter.ai/models?max_price=0) |
| **硅基流动（SiliconFlow）** | 多款免费开源模型（**1,000 RPM / 50k TPM**）+ 免费 BGE Embedding/Reranker | **国内直连**；OpenAI 兼容 | 按国内商业 API 条款处理 | 国内手机号注册；中文 RAG 首选 | [详评](../providers/siliconflow.md) · [控制台](https://cloud.siliconflow.cn/) |
| **阿里云百炼** | 新人 **70+ 模型各送 100 万 Token**（90 天有效） | **国内直连**；OpenAI 兼容 | 标准阿里云企业数据条款 | **需实名**；开「用完即停」防超额 | [详评](../providers/aliyun.md) · [控制台](https://bailian.console.aliyun.com/) |
| **智谱开放平台（BigModel）** | **GLM-4-Flash 系列长期免费**（不限总量，128K 上下文） | **国内直连**；OpenAI 兼容 | 请参考标准平台条款 | **需国内实名**；长期零代理脚本 | [详评](../providers/zhipu-bigmodel.md) · [官网](https://open.bigmodel.cn/) |
| **火山方舟（豆包）** | 单模型 50 万免费 Token + 协作奖励每日高额池 | **国内直连**；OpenAI 兼容 | **协作奖励计划共享数据用于改进** | **需国内实名**；高并发多模型测试 | [详评](../providers/volcengine-ark.md) · [官网](https://www.volcengine.com/product/ark) |
| **Cloudflare Workers AI** | 每天 **10,000 Neurons**，边缘免 Key Binding | 全球边缘；REST / Binding | Cloudflare 不拿客户推理数据训练 | 免绑卡；边缘轻量文本/Embedding | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **Mistral AI** | Experiment 免费层（~2 RPM / 500k TPM） | 海外；OpenAI 兼容 | **默认可用于训练改进** | 免卡（需手机号验证）；个人实验 | [详评](../providers/mistral.md) · [定价](https://mistral.ai/pricing) |

---

## 3. AI Agent 周边免费工具、模型托管与 GPU 算力

| 能力维度 | 推荐免费厂商 | 核心免费额度 | 绑卡与商用边界 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **AI 联网搜索** | **Tavily** | 每月 **1,000 Credits**（100 RPM） | **免绑卡**；可商用原型 | [详评](../providers/tavily.md) · [定价](https://tavily.com/#pricing) |
| **动态网页转 Markdown** | **Jina AI Reader** / **Firecrawl** | Jina 免费 Key 赠 **1,000 万 Tokens**；Firecrawl **1,000 Credits/月** | **均免绑卡** | [Jina](../providers/jina-ai.md)（[Reader](https://jina.ai/reader/)）· [Firecrawl](../providers/firecrawl.md)（[定价](https://www.firecrawl.dev/pricing)） |
| **语音合成（TTS）与实时语音** | **ElevenLabs** + **LiveKit Cloud** | ElevenLabs 10,000 字符/月；LiveKit 1,000 Agent 分钟/月 | ElevenLabs **免费层禁止商用** | [ElevenLabs](../providers/elevenlabs.md)（[定价](https://elevenlabs.io/pricing)）· [LiveKit](../providers/livekit.md) |
| **开源权重托管与 Demo** | **Hugging Face** | 无限开源模型/数据集 + Spaces 2C16G + 每日 ZeroGPU | **免绑卡**；48h 闲置休眠 | [详评](../providers/huggingface.md) · [定价](https://huggingface.co/pricing) |
| **Serverless GPU 推理** | **Modal** | 每月赠送 **$30 免费算力额度**（T4/L4/A10G/H100） | 免卡部分限制；绑卡无超额可设上限 | [详评](../providers/modal.md) · [定价](https://modal.com/pricing) |
| **离线训练与微调** | **Kaggle Notebooks** / **Colab** | Kaggle 每周稳定 **30 小时双卡 T4 + 20 小时 TPU** | **均免绑卡**；严禁滥用挖矿 | [Kaggle](../providers/kaggle.md)（[Notebooks 文档](https://www.kaggle.com/docs/notebooks)）· [Colab](https://colab.research.google.com/) |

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

## 7. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 控制台 | 限额与官方开发文档 |
| :--- | :--- | :--- | :--- |
| **Google Gemini / Colab** | [google.md](../providers/google.md) | [ai.google.dev](https://ai.google.dev/) | [Google Colab](https://colab.research.google.com/) |
| **Cerebras / Groq** | [cerebras.md](../providers/cerebras.md) · [groq.md](../providers/groq.md) | [Cerebras](https://www.cerebras.ai/pricing) · [Groq](https://groq.com/pricing) | [Cerebras 文档](https://inference-docs.cerebras.ai/) · [Groq Rate Limits](https://console.groq.com/docs/rate-limits) |
| **OpenRouter / Mistral** | [openrouter.md](../providers/openrouter.md) · [mistral.md](../providers/mistral.md) | [OpenRouter Free](https://openrouter.ai/models?max_price=0) · [Mistral](https://mistral.ai/pricing) | [OpenRouter Limits](https://openrouter.ai/docs/api-reference/limits) · [Mistral Docs](https://docs.mistral.ai/) |
| **硅基流动 / 智谱 / 百炼 / 火山** | [siliconflow.md](../providers/siliconflow.md) · [zhipu-bigmodel.md](../providers/zhipu-bigmodel.md) · [aliyun.md](../providers/aliyun.md) · [volcengine-ark.md](../providers/volcengine-ark.md) | [硅基流动](https://cloud.siliconflow.cn/) · [智谱](https://open.bigmodel.cn/) · [百炼](https://bailian.console.aliyun.com/) · [火山方舟](https://www.volcengine.com/product/ark) | [硅基文档](https://docs.siliconflow.cn/docs/userguide/introduction) · [智谱文档](https://docs.bigmodel.cn/) · [火山文档](https://www.volcengine.com/docs/82379) |
| **Tavily / Jina / Firecrawl** | [tavily.md](../providers/tavily.md) · [jina-ai.md](../providers/jina-ai.md) · [firecrawl.md](../providers/firecrawl.md) | [Tavily](https://tavily.com/#pricing) · [Jina Reader](https://jina.ai/reader/) · [Firecrawl](https://www.firecrawl.dev/pricing) | [Tavily Credits](https://docs.tavily.com/documentation/api-credits) · [Firecrawl Docs](https://docs.firecrawl.dev/) |
| **Modal / HF / Kaggle / ElevenLabs** | [modal.md](../providers/modal.md) · [huggingface.md](../providers/huggingface.md) · [kaggle.md](../providers/kaggle.md) · [elevenlabs.md](../providers/elevenlabs.md) | [Modal](https://modal.com/pricing) · [HF](https://huggingface.co/pricing) · [Kaggle](https://www.kaggle.com/code) · [ElevenLabs](https://elevenlabs.io/pricing) | [Modal Docs](https://modal.com/docs) · [Spaces Docs](https://huggingface.co/docs/hub/spaces-overview) · [ElevenLabs Docs](https://elevenlabs.io/docs) |

---

## 相关专题方案
- [免费云数据库与缓存选型方案](./database-selection.md)
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
