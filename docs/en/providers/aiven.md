# Aiven Free Tier Guide

> [中文](../../zh/providers/aiven.md) | **English**

[Aiven](https://aiven.io/) is a fully managed multi-cloud platform focused on open-source data infrastructure (supporting AWS, GCP, Azure, DigitalOcean, and more). It provides **permanently free, no-credit-card-required** managed instances of PostgreSQL, MySQL, Valkey (Redis-compatible), OpenSearch, and Kafka for individual developers.

> **Note**
> - Official Pricing & Docs: [Aiven Free Plans](https://aiven.io/pricing) · [Free Plan Documentation](https://aiven.io/docs/platform/concepts/free-plan)
> - No credit card required; ideal for developers who need standard, vanilla MySQL, PostgreSQL, Kafka, or OpenSearch protocols.

---

## 1. Always-Free Data Services Details

| Service | Free Instance Specs | Official Docs |
| :--- | :--- | :--- |
| **Aiven for PostgreSQL** | 1 dedicated VM: **1 vCPU / 1 GB RAM / 5 GB disk** | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for MySQL** | 1 dedicated VM: **1 vCPU / 1 GB RAM / 5 GB disk** | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for Valkey (Redis Open-Source Fork)** | 1 dedicated VM: **1 vCPU / 1 GB RAM** (fully compatible with Redis clients) | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for OpenSearch** | Free full-text search cluster with up to **4 GB RAM / 20 GB disk** | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |
| **Aiven for Apache Kafka** | Free starter cluster (~250 KB/s read/write bandwidth, 3-day message retention) | [Free Plan Docs](https://aiven.io/docs/platform/concepts/free-plan) |

---

## 2. Important Notes

1. **All-in-One Free Cloud Open-Source Middleware**: Aiven is one of the few platforms that **simultaneously offers free managed MySQL, PostgreSQL, Valkey, OpenSearch, and Kafka** without requiring a credit card, making it great for learning multiple middleware stacks and validating personal projects.
2. **Networking & High-Availability Limits**: All free-tier instances are single-node and do not support custom VPCs, static IPs, or multi-AZ high availability. Some services may be paused after extended periods without connections (you can restart them from the console).
