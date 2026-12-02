# Zhipu AI (BigModel) Free Tier Guide

> [中文](../../zh/providers/zhipu-bigmodel.md) | **English**

[Zhipu AI (BigModel)](https://open.bigmodel.cn/) is the official API platform from Zhipu AI, a leading Chinese LLM provider. Its standout feature is **permanent free API access** for **GLM-4-Flash** (and its updated Flash-series models), offering reliable direct connectivity from mainland China and full OpenAI SDK compatibility.

> **Note**
> - Official platform & docs: [Zhipu AI (BigModel)](https://open.bigmodel.cn/) · [Official API Docs](https://docs.bigmodel.cn/)
> - Register and complete individual real-name verification to claim an API key and call Flash-series models for free.

---

## 1. Free Models & Quota Details

| Model / Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **GLM-4-Flash Series** (lightweight, high-speed models such as `glm-4-flash`) | **Permanently free with no total token cap**; supports **128K long context**, multi-turn chat, Function Calling (tool use), and web search | [Model Overview Docs](https://docs.bigmodel.cn/) |
| **Concurrency & Rate Limits** | Free models are subject to account-level concurrency (QPS / RPM) limits (dynamically adjusted based on account tier and platform load; sufficient for personal development and lightweight tools) | [Official Docs](https://docs.bigmodel.cn/) |
| **New-User Trial Bundle** | Newly registered and verified accounts typically receive a starter quota of trial tokens to test flagship reasoning, vision, and coding models for free | [Zhipu AI (BigModel)](https://open.bigmodel.cn/) |

---

## 2. Important Notes

1. **Reliable Proxy-Free Workhorse in Mainland China**: Combining strong Chinese comprehension, a 128K context window, and permanent free access, GLM-4-Flash is ideal as a zero-cost daily driver for personal scripts, WeChat/Feishu bots, document summarization, and lightweight translation in mainland China.
2. **Distinguish Free vs. Paid Model IDs**: Only Flash models explicitly marked as free cost ¥0 to call; calling flagship Plus / Air / Vision models or enabling high-concurrency resource packs will consume your account balance. Check unit pricing in the console before calling.
