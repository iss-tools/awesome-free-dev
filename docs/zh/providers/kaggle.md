# Kaggle Notebooks 免费额度指南

> **中文** | [English](../../en/providers/kaggle.md)

[Kaggle](https://www.kaggle.com/)（Google 旗下数据科学社区）提供非常稳定且透明的免费云端 Jupyter Notebook 算力环境，每周固定配额赠送 **双卡 T4 GPU 与 TPU**，比动态波动的 Google Colab 免费版更适合模型微调、深度学习实验与批量推理。

> **说明**
> - 官方入口与文档：[Kaggle Code](https://www.kaggle.com/code) · [Notebooks 官方文档](https://www.kaggle.com/docs/notebooks)
> - 完成手机号验证即可解锁每周免费 GPU / TPU 加速配额，完全免费且无需绑定信用卡。

---

## 1. 免费算力配额明细

| 资源类型 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **GPU 算力（`GPU T4 x2`）** | 每周约 **30 小时**免费配额（双卡 NVIDIA T4，合计 **32 GB 显存** + 4 vCPU + ~29 GB RAM；使用双卡按 1:1 扣除时长，不双倍扣时） | [Notebooks 文档](https://www.kaggle.com/docs/notebooks) |
| **TPU 算力（`TPU v5e-8` / `v3-8`）** | 每周最多 **20 小时**免费配额 | [TPU 文档](https://www.kaggle.com/docs/tpu) |
| **单次会话最长运行时间** | CPU / GPU 单次连续运行最长 **12 小时**（支持后台 Commit 离线运行，关闭浏览器不中断）；TPU 最长 **9 小时** | [Notebooks 文档](https://www.kaggle.com/docs/notebooks) |
| **工作目录持久化存储** | `/kaggle/working` 输出目录最多保存 **20 GB** 文件，另可免费挂载海量公开 Kaggle Datasets | [Datasets 文档](https://www.kaggle.com/docs/datasets) |

---

## 2. 使用注意事项

1. **支持后台离线运行（Save & Run All）**：与 Colab 关网页易断连不同，Kaggle 点击「Save Version -> Save & Run All」后可在后台无人值守跑满 12 小时并自动保存模型权重输出。
2. **合规红线**：严禁利用 Kaggle 免费 GPU 进行加密货币挖矿、代理穿透或长期对外暴露高流量 Web 服务，违者会被直接封禁账号。
