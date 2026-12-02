# Modal 免费额度指南（Starter Plan）

> **中文** | [English](../../en/providers/modal.md)

[Modal](https://modal.com/) 是专为 Python 与 AI 工程师打造的 **Serverless GPU / CPU 容器平台**。写几行 Python 装饰器代码即可将模型推理（ComfyUI、vLLM、Whisper）、音视频转码或定时爬虫按秒运行在云端 GPU（T4 / L4 / A10G / H100 等）上，冷启动极快且空闲自动归零。

> **说明**
> - 官方定价与文档：[Modal Pricing](https://modal.com/pricing) · [官方开发者文档](https://modal.com/docs)
> - Starter 计划**每月永久赠送 $30 免费算力额度**，是个人运行 Serverless GPU 任务最具吸引力的平台之一。

---

## 1. Starter 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度免费算力额度** | 每月 **$30 免费 Compute Credits**（每月刷新，按秒精确扣除 CPU、内存与 GPU 消耗） | [定价页面](https://modal.com/pricing) |
| **并发限制** | 最多 **100 个**并发容器；最多 **10 张**并发 GPU | [资源限制文档](https://modal.com/docs/guide/scale) |
| **内置云能力** | 免费支持 Web Endpoints（FastAPI/ASGI）、Cron 定时任务、Dict/Queue 与持久化 Volumes（模型权重缓存） | [官方文档](https://modal.com/docs) |
| **团队席位** | 最多 **3 名**工作区成员 | [定价页面](https://modal.com/pricing) |

---

## 2. 使用注意事项

1. **$30/月 能跑多久？**：以按秒计费的 T4 / L4 GPU 为例，$30 额度足以支撑数十小时的按需 GPU 推理或数百小时的 CPU 爬虫/后台脚本；结合自动缩容至零，低频个人 AI 工具几乎可以长期零成本运行。
2. **注意区分算力与托管模型 API**：$30 免费额度用于自托管 Python 容器算力消耗；部分直接按 Token 计费的托管模型 API 可能不参与 $30 算力额度抵扣。
3. **设置月度消费上限**：如绑定信用卡防止中断，务必在 Billing 页面配置消费限额（Spend Limit）与告警。
