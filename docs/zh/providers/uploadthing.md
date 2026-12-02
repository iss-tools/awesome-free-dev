# UploadThing 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/uploadthing.md)

[UploadThing](https://uploadthing.com/) 是由 Ping Labs 打造的面向 **TypeScript / Next.js / React** 开发者的全栈文件上传服务，无需自己折腾 S3 IAM 策略、预签名 URL 与 CORS 配置，提供端到端类型安全的上传组件与回调钩子。

> **说明**
> - 官方定价与文档：[UploadThing Pricing](https://uploadthing.com/pricing) · [官方快速入门文档](https://docs.uploadthing.com/)
> - 无需绑定信用卡即可使用 Free 计划，适合快速为 Next.js SaaS 接入头像、附件与图片上传。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **存储空间（Storage）** | **2 GB** 总存储空间（账号下所有应用共享） | [定价对比](https://uploadthing.com/pricing) |
| **上传与下载流量** | **不限上传与下载次数**（合理使用范围） | [定价对比](https://uploadthing.com/pricing) |
| **审计日志（Audit Logs）** | 保留 **7 天** | [定价对比](https://uploadthing.com/pricing) |
| **核心能力** | 支持自定义文件类型与大小校验、上传完成服务端 Webhook 回调、内置 Dropzone / Button React 组件 | [官方文档](https://docs.uploadthing.com/) |

---

## 2. 使用注意事项

1. **免费版文件默认公开 URL**：私有权限文件（Private Files）与自定义区域选择需要升级至付费套餐（$10/月起，100 GB 存储）；免费版切勿存放机密文档。
2. **与 R2 / B2 对比**：UploadThing 胜在 Next.js 开发接入速度极快（10 分钟搞定前后端上传鉴权）；若需要更大免费存储（10 GB）与完全自定义域名控制，可参考 [Cloudflare R2](./cloudflare.md) 或 [Backblaze B2](./backblaze.md)。
