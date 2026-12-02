# Backblaze B2 免费额度指南（Free Tier）

> **中文** | [English](../../en/providers/backblaze.md)

[Backblaze B2](https://www.backblaze.com/cloud-storage) 是高性价比的 **S3 兼容对象存储**服务，以永久免费的 10 GB 存储、超低单价以及与 Cloudflare 等 CDN 的**带宽联盟（免出站流量费）**著称，非常适合作为图床、静态备份盘与网盘后端。

> **说明**
> - 官方定价与文档：[Backblaze B2 Pricing](https://www.backblaze.com/cloud-storage/pricing) · [官方 B2 文档](https://www.backblaze.com/docs)
> - 永久免费 **10 GB** 存储空间，注册与免费使用阶段**无需绑定信用卡**。

---

## 1. 免费额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **存储容量（Storage）** | 前 **10 GB** 永久免费（超额后约 $6/TB/月 或按最新官网费率） | [定价](https://www.backblaze.com/cloud-storage/pricing) |
| **直连出站流量（Egress）** | 每月免费赠送 **月均存储量 3 倍** 的出站下载流量（例如存满 10 GB 可享约 30 GB/月免费直连下载；或每日 1 GB 免费配额） | [定价与流量说明](https://www.backblaze.com/cloud-storage/pricing) |
| **合作 CDN 出站流量** | 通过 [Cloudflare](./cloudflare.md)、Fastly 等 **Bandwidth Alliance** 合作 CDN 回源拉取时，**B2 出站流量全免** | [免费出站合作网络](https://www.backblaze.com/cloud-storage/transaction-pricing) |
| **存储桶（Buckets）** | 每账号最多 **100 个** Bucket，完整兼容 AWS S3 API | [S3 兼容 API 文档](https://www.backblaze.com/docs/cloud-storage-s3-compatible-api) |
| **API 操作事务** | Class A（上传等）**免费**；Class B（下载文件）每日 2,500 次免费；Class C（列出文件等）每日 2,500 次免费 | [事务定价文档](https://www.backblaze.com/cloud-storage/transaction-pricing) |

---

## 2. 使用注意事项

1. **免费搭建图床最佳实践**：将 Backblaze B2 设为公共 Bucket，并在前端套上 [Cloudflare CDN](./cloudflare.md)（配合自定义域名与 Transform Rules 隐藏路径前缀），即可实现 **10 GB 免费存储 + 不限流量的零成本图床**。
2. **消费上限保护（Caps & Alerts）**：如果不绑卡，免费额度用尽后仅触发限流不会欠费；若后续绑卡，可在控制台 `Caps & Alerts` 页面为每日存储、下载与事务设置硬上限（如 $0 或 $1）。
