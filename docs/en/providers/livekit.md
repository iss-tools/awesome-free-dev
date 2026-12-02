# LiveKit Cloud Free Quota Guide (Build Plan)

> [中文](../../zh/providers/livekit.md) | **English**

[LiveKit](https://livekit.io/) is an open-source real-time audio/video (WebRTC) and **real-time voice/video AI Agent** infrastructure. Its managed **LiveKit Cloud** service offers a credit-card-free **Build plan** that includes WebRTC participant minutes, AI Agent session minutes, and inference credits.

> **Notes**
> - Official pricing & docs: [LiveKit Cloud Pricing](https://livekit.io/pricing) · [Official Developer Docs](https://docs.livekit.io/)
> - The Build plan enforces **hard limit protection** (rejecting new requests once quotas are exhausted rather than auto-charging), and LiveKit also supports full open-source self-hosting.

---

## 1. Build Free Plan Quota Breakdown (Refreshes Monthly)

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **WebRTC Participant Minutes** | **5,000 minutes/month** | [Pricing Comparison](https://livekit.io/pricing) |
| **AI Agent Session Minutes** | **1,000 minutes/month** (voice / multimodal AI Agents) | [Agents Docs](https://docs.livekit.io/agents/) |
| **Concurrent Connections & Bandwidth** | Up to **100 concurrent connections**; **50 GB/month** data transfer | [Pricing Comparison](https://livekit.io/pricing) |
| **Recording & Inference Credits** | **1,000 minutes/month** cloud recording + **$2.50** in LiveKit Inference credits (STT/LLM/TTS) | [Pricing Comparison](https://livekit.io/pricing) |

---

## 2. Important Notes

1. **Top choice for real-time voice AI Agents**: The LiveKit Agents framework natively handles interruption detection (VAD), low-latency audio streaming, and echo cancellation. Combined with 1,000 free Agent minutes per month, it is ideal for prototyping real-time voice assistants.
2. **Seamless self-hosting**: The core LiveKit server is fully open-source (Apache 2.0), allowing you to migrate to your own infrastructure as you scale.
