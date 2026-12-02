# 零成本图床、文件上传与媒体加速方案指南

> **中文** | [English](../../en/dev/free-image-hosting.md)

对于个人博客、文档站或内容型 SaaS，图片、视频与用户上传附件往往是最快耗尽免费带宽的资源。本文对比 **5 种主流零成本图床与媒体方案**，并给出缓存防刷、路径重写与预签名直传实践。

---

## 1. 零成本媒体分发架构图

```mermaid
flowchart LR
    UP["客户端上传 (PicList / 预签名直传 / UploadThing)"] --> BUCKET["对象存储 (Cloudflare R2 / Backblaze B2)"]
    BUCKET --> CDN["Cloudflare CDN 边缘强缓存 (Cache Rules + WAF)"]
    CDN --> IMG["访客浏览器 (命中缓存不消耗 B 类读次数)"]
```

---

## 2. 五大方案横向对比

| 方案 | 免费存储 | 免费出站流量 | 动态裁剪/格式转换 | 绑卡要求 | 最佳适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Cloudflare R2](../providers/cloudflare.md) + 自定义域名** | **10 GB/月** | **出站全免**（1,000 万次 B 类读/月） | 搭配 Cloudflare Images 5,000 次/月 | 需绑卡 | 综合体验最强，适合博客图床与商业 SaaS 存储 |
| **[Backblaze B2](../providers/backblaze.md) + [Cloudflare CDN](../providers/cloudflare.md)** | **10 GB 永久** | 经 Cloudflare 带宽联盟**出站全免** | 需前端预处理或配合 Workers | **免绑卡** | 不想绑卡的零账单风险图床首选 |
| **[UploadThing](../providers/uploadthing.md)** | **2 GB** | 不限上传下载（合理使用） | 无（专注类型安全上传与回调） | **免绑卡** | Next.js / TypeScript 全栈快速接入头像与附件上传 |
| **[Cloudinary](../providers/cloudinary.md)** | 25 Credits 池（最高 25 GB） | 共享 25 Credits 池 | **最强**（智能裁剪、人脸居中、视频转码、自动 AVIF/WebP） | **免绑卡** | 电商、作品集、用户头像等强图片处理需求 |
| **[Sanity](../providers/sanity.md) Asset CDN** | **100 GB** | **100 GB/月** | 内置实时缩放与裁剪参数 | **免绑卡** | 已使用 Sanity 作为 CMS 的站点顺带托管媒体 |

> **演示视频专门方案**：需要挂载产品演示视频或教程点播时，推荐直接使用 **[Mux](../providers/mux.md)**（免绑卡免费 10 个点播视频 + 100,000 分钟/月 1080p 自适应 HLS 播放）。

---

## 3. 推荐落地配置实战

### 架构 A：Cloudflare R2 强缓存 + WAF 防刷配置
1. 在 Cloudflare R2 创建存储桶并绑定自定义二级域名（如 `img.example.com`）。
2. 为 `img.example.com` 创建 **Cache Rule**（利用内容哈希命名文件实现永久强缓存）：
   - 匹配条件：`Hostname equals img.example.com`
   - 缓存策略：`Eligible for cache` -> Edge TTL 设为 `1 month`（或 `1 year`），Browser TTL 设为 `1 year`。
3. 创建 **WAF 自定义规则**（免费 5 条）：限制异常高频单 IP 请求，或对核心图床按需启用 Referer 防盗链。

> **核心省额度原理**：命中 Cloudflare CDN 边缘缓存的请求**完全不消耗 R2 每月 1,000 万次 B 类读取额度**，既大幅提速又能防止恶意刷量产生账单。

### 架构 B：Backblaze B2 + Cloudflare（免绑卡图床 URL 重写）
1. 在 [Backblaze B2](../providers/backblaze.md) 创建 Public Bucket（例如名称为 `my-blog-assets`），记录其 Friendly URL 主机名（如 `f005.backblazeb2.com`）。
2. 在 Cloudflare DNS 添加 CNAME：`img.example.com -> f005.backblazeb2.com`，**开启小黄云代理（Proxied）**。
3. 在 Cloudflare **Rules -> Transform Rules -> Rewrite URL** 添加路径重写，隐藏 B2 路径前缀：
   ```text
   匹配条件: (http.host eq "img.example.com")
   动态路径重写: concat("/file/my-blog-assets", http.request.uri.path)
   ```
4. 在 B2 控制台 `Caps & Alerts` 保持默认免费上限，实现彻底零扣费风险。

### 架构 C：全栈应用用户直传（避免经过 Serverless 内存瓶颈）
Vercel Functions（4.5 MB 请求体限制）与 Cloudflare Workers 都不适合中转大文件上传。标准做法是后端生成 **S3 预签名上传 URL（Presigned PUT URL）**，让浏览器直接 PUT 到 R2/B2：
```ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

// 后端鉴权后下发 5 分钟有效直传链接
export async function createUploadUrl(key: string, contentType: string) {
  const cmd = new PutObjectCommand({ Bucket: "my-bucket", Key: key, ContentType: contentType });
  return getSignedUrl(s3, cmd, { expiresIn: 300 });
}
```

---

## 4. 通用优化建议

1. **上传前自动压缩转 WebP / AVIF**：搭配 PicGo / PicList 插件或前端 `browser-image-compression`，上传前压缩转 WebP（体积减少 50%–70%），10 GB 空间可轻松存下数万张配图。
2. **禁止直链大视频与安装包走传统 CDN**：大体积二进制分发建议使用 R2 自定义域名直出或 [GitHub Releases](../providers/github.md)。
3. **Cloudinary 防刷技巧**：使用 Cloudinary 时务必开启 **Strict Transformations**，仅放行白名单内的命名尺寸，防止恶意拼接随机宽高参数消耗转换积分。

---

## 相关专题方案
- [静态网站、技术博客与开源文档站零成本方案](./static-site-blog.md)
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
