# Kaggle Notebooks Free Quota Guide

> [中文](../../zh/providers/kaggle.md) | **English**

[Kaggle](https://www.kaggle.com/) (a Google-owned data science community) provides a reliable, transparent free cloud Jupyter Notebook compute environment with fixed weekly quotas for **dual T4 GPUs and TPUs**. Compared with the dynamically fluctuating free tier of Google Colab, it is better suited for model fine-tuning, deep learning experiments, and batch inference.

> **Notes**
> - Official portal & docs: [Kaggle Code](https://www.kaggle.com/code) · [Notebooks Official Docs](https://www.kaggle.com/docs/notebooks)
> - Verify your phone number to unlock weekly free GPU / TPU acceleration quotas—completely free with no credit card required.

---

## 1. Free Compute Quota Breakdown

| Resource Type | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **GPU Compute (`GPU T4 x2`)** | ~**30 hours/week** free quota (dual NVIDIA T4 GPUs, totaling **32 GB VRAM** + 4 vCPU + ~29 GB RAM; dual-GPU usage deducts quota at 1:1, not 2x) | [Notebooks Docs](https://www.kaggle.com/docs/notebooks) |
| **TPU Compute (`TPU v5e-8` / `v3-8`)** | Up to **20 hours/week** free quota | [TPU Docs](https://www.kaggle.com/docs/tpu) |
| **Max Single-Session Runtime** | Up to **12 hours** continuous runtime for CPU / GPU (supports background Commit offline execution without keeping your browser open); up to **9 hours** for TPU | [Notebooks Docs](https://www.kaggle.com/docs/notebooks) |
| **Persistent Working Storage** | `/kaggle/working` output directory stores up to **20 GB**, plus free mounting of vast public Kaggle Datasets | [Datasets Docs](https://www.kaggle.com/docs/datasets) |

---

## 2. Important Notes

1. **Background offline execution (`Save & Run All`)**: Unlike Colab sessions that disconnect when you close the browser tab, clicking `Save Version -> Save & Run All` on Kaggle runs unattended in the background for up to 12 hours and automatically saves your model weights and outputs.
2. **Compliance rules**: Using Kaggle's free GPUs for cryptocurrency mining, proxy tunneling, or long-running public high-traffic web services is strictly prohibited and will result in an immediate account ban.
