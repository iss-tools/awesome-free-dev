# Qdrant Cloud Free Quota Guide (Free Tier)

> [中文](../../zh/providers/qdrant-cloud.md) | **English**

[Qdrant](https://qdrant.tech/) is a high-performance, open-source vector search engine written in Rust, supporting rich metadata filtering, sparse + dense Hybrid Search, and binary quantization. Its managed service, **Qdrant Cloud**, offers a forever-free standalone single-node vector cluster.

> **Notes**
> - Official Pricing & Docs: [Qdrant Cloud Pricing](https://qdrant.tech/pricing/) · [Free Tier Docs](https://qdrant.tech/documentation/cloud/cluster-scaling/)
> - The forever-free cluster **requires no credit card**, and the open-source core supports one-command Docker self-hosting.

---

## 1. Free Tier Cluster Specs

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Cluster Hardware Specs** | **1** forever-free single-node cluster: **0.5 vCPU / 1 GB RAM / 4 GB disk** | [Pricing Page](https://qdrant.tech/pricing/) |
| **Vector Capacity** | Roughly **1 million** 768-dimensional vectors (or ~250,000 uncompressed 1,536-dimensional vectors; scales several times higher with Binary/Scalar quantization enabled) | [Quantization Docs](https://qdrant.tech/documentation/guides/quantization/) |
| **Core Capabilities** | REST / gRPC APIs, payload filtering, sparse-vector hybrid search, and multi-tenant Collections | [Official Docs](https://qdrant.tech/documentation/) |

---

## 2. Important Notes

1. **Idle Suspension & Deletion Policy (Important)**: Free clusters are automatically **suspended after 1 week of inactivity**; if left suspended for more than **4 weeks without reactivation, they are permanently deleted**. For infrequently accessed knowledge bases, schedule periodic keep-alive queries or maintain snapshot backups.
2. **Use Memory Quantization**: 1 GB RAM is the main bottleneck. When indexing hundreds of thousands or more 1536-dimensional vectors, enable Scalar Quantization (INT8) or disk mapping (`on_disk: true`) to significantly reduce memory footprint.
