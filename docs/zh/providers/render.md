# Render 免费额度指南（Hobby / Free Tier）

> **中文** | [English](../../en/providers/render.md)

[Render](https://render.com/) 是体验接近 Heroku 的现代云应用托管平台（PaaS），支持从 Git 仓库一键部署 Node.js、Python、Go、Docker 容器及静态站点。其免费层适合 Demo 演示、课程作业与轻量级原型验证。

> **说明**
> - 官方定价与文档：[Render Pricing](https://render.com/pricing) · [Free 实例详细说明](https://render.com/docs/free)
> - **绑卡与超额**：无需绑定信用卡即可部署免费静态站与 Web Service，超额后自动暂停不扣费（付费 Starter 实例从 $7/月起）。

---

## 1. 免费服务额度明细

| 服务 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Static Sites（静态站点）](https://render.com/docs/static-sites)** | 免费托管；**100 GB/月** 带宽；无限自定义域名与免费 TLS 证书；共享 **500 构建分钟/月** | [静态站点文档](https://render.com/docs/static-sites) |
| **[Web Services（动态后端 / Docker）](https://render.com/docs/web-services)** | 每工作区共享 **750 小时/月** 运行时长（足够 1 个服务全月运行）；单实例规格 **512 MB RAM / 0.1 CPU**；**无请求 15 分钟后自动休眠**（唤醒冷启动约需 50 秒） | [Free 实例说明](https://render.com/docs/free) |
| **[Render Postgres（PostgreSQL）](https://render.com/docs/databases)** | 每工作区最多 **1 个**免费数据库；**256 MB RAM / 1 GB 存储**；**创建 30 天后自动过期**（另含 14 天宽限期用于导出或升级，逾期永久删除） | [Free Postgres 说明](https://render.com/docs/free#free-postgresql) |
| **[Render Key Value（Redis 兼容）](https://render.com/docs/key-value)** | **25 MB** 内存上限；不支持磁盘持久化（重启丢失数据）；最多 50 个并发连接 | [Free Key Value 说明](https://render.com/docs/free#free-key-value) |

---

## 2. 免费层不包含的功能

- **不支持**免费 Background Workers、Private Services、Cron Jobs（均需付费实例）。
- **不支持**免费持久化磁盘（Persistent Disks），容器重启后本地文件系统写入的数据会清空。
- **不支持** Shell SSH 远程登录与一键扩容。

---

## 3. 使用注意事项

1. **休眠与冷启动**：Free Web Services 连续 15 分钟无外部入站 HTTP 请求会自动休眠，首次唤醒有数十秒延迟，不适合对首屏延迟敏感的生产 API 或 Webhook 接收端。
2. **PostgreSQL 30 天有效期**：免费 Postgres 仅适合短期测试与开发。如需长期免费的 PostgreSQL，建议改用 [Neon](./neon.md) 或 [Supabase](./supabase.md) 搭配 Render Web Service 使用。
3. **750 小时为工作区共享**：如果你在同一个工作区运行 2 个活跃的 Free Web Service，每月合计超过 750 小时后免费服务会被暂停直至下月重置。
