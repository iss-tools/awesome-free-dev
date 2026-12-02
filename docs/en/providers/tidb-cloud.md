# TiDB Cloud Free Tier Guide (Starter Plan)

> [中文](../../zh/providers/tidb-cloud.md) | **English**

[TiDB Cloud](https://www.pingcap.com/tidb-cloud/) is a fully managed distributed NewSQL database from PingCAP that is highly compatible with the **MySQL protocol**, with native support for HTAP (row + column analytical storage) and vector search. Its **Starter Plan** (formerly TiDB Serverless) offers one of the most generous forever-free MySQL-compatible cloud database tiers in the industry.

> **Notes**
> - Official pricing & docs: [TiDB Cloud Pricing](https://www.pingcap.com/tidb-cloud-pricing-details/) · [Starter Official Docs](https://docs.pingcap.com/tidbcloud/select-cluster-tier/)
> - No credit card required; supports scale-to-zero, making it ideal for projects that need a free cloud MySQL database.

---

## 1. Starter Free Quota Breakdown

| Dimension | Free Quota / Limits (Per Instance) | Official Docs |
| :--- | :--- | :--- |
| **Free Instances** | Up to **5** free Starter instances per organization | [Cluster Tiers](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |
| **Storage Capacity** | **5 GiB Row Storage** + **5 GiB Column Storage** | [Pricing Details](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **Request Units (RUs)** | **50 million Request Units (RUs)** per month | [Pricing Details](https://www.pingcap.com/tidb-cloud-pricing-details/) |
| **Connections & Features** | Up to **400** concurrent connections; MySQL 8.0 protocol compatible, built-in vector search, and database branching | [Limits Docs](https://docs.pingcap.com/tidbcloud/select-cluster-tier/) |

---

## 2. Important Notes

1. **Filling the gap left by PlanetScale**: After PlanetScale discontinued its free MySQL tier, TiDB Cloud Starter (5 GiB + 50M RUs/month per instance, up to 5 instances) has become one of the best free cloud MySQL options available.
2. **Connection timeouts and auto-suspend**: Public endpoints have an idle disconnect timeout of ~340 seconds and scale to zero when inactive. On the client side, use connection pooling or the official `@tidbcloud/serverless` HTTP driver (which supports direct connections from Cloudflare Workers / Vercel Edge).
