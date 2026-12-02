# MongoDB Atlas Free Tier Guide (Free Cluster / M0)

> [中文](../../zh/providers/mongodb.md) | **English**

[MongoDB Atlas](https://www.mongodb.com/atlas) is MongoDB's official fully managed multi-cloud document database service, supporting deployment on AWS, Google Cloud, and Azure regions. Its **Free Cluster (M0)** is permanently free with no expiration date, making it well-suited for document data storage, rapid prototyping, and lightweight full-stack applications.

> **Notes**
> - Official pricing and docs: [MongoDB Atlas Pricing](https://www.mongodb.com/pricing) · [Free Cluster Limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/)
> - No credit card required; free choice across multi-cloud regions.

---

## 1. Free Cluster (M0) Quota Details

| Service / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Cluster Count** | Up to **1** Free Cluster (M0) per Project | [Free Cluster Limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Storage Space** | **512 MB** hard cap (includes data and indexes; auto-scaling not supported) | [Free Cluster Limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Compute & Memory** | Shared RAM and shared vCPU | [Pricing](https://www.mongodb.com/pricing) |
| **High Availability** | Fixed **3-node Replica Set** | [Free Cluster Limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Throughput & Connections** | Up to ~**100 ops/sec**; up to **500 concurrent connections**; up to 100 databases / 500 collections | [Free Cluster Limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **Data Transfer Limit** | ~**10 GB inbound + 10 GB outbound** per 7-day period | [Free Cluster Limits](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) |
| **[Atlas Search / Vector Search](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/)** | Free clusters support creating up to **3** full-text / vector search indexes | [Vector Search Docs](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/) |

---

## 2. Important Notes

1. **No automatic cloud backups**: M0 free clusters do not include automated Cloud Backup snapshots or point-in-time recovery. Back up important data regularly yourself using `mongodump`.
2. **Auto-pause on prolonged inactivity**: If a cluster receives **no connections for over 60 days**, Atlas automatically pauses it (an email reminder is sent, and you can resume it with one click in the console).
3. **Automatic major version upgrades**: Free clusters always run the latest officially maintained major version; you cannot pin an older version or disable major version auto-upgrades.
