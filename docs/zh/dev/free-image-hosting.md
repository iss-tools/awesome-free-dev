# 零成本图床、文件上传与媒体加速方案指南

> **中文** | [English](../../en/dev/free-image-hosting.md)

对于个人博客、文档站或内容型 SaaS，图片、视频与用户上传附件往往是最快耗尽免费带宽的资源。本文从**存储与出站流量、动态图片处理、防刷/自定义域名、国内访问体验与绑卡要求**五个维度对比主流零成本方案，并给出缓存防刷、路径重写与预签名直传实践。

---

## 1. 零成本媒体分发架构图

```mermaid
flowchart LR
    UP["客户端上传 (PicList / 预签名直传 / UploadThing)"] --> BUCKET["对象存储 (Cloudflare R2 / Backblaze B2)"]
    BUCKET --> CDN["Cloudflare CDN 边缘强缓存 (Cache Rules + WAF)"]
    CDN --> IMG["访客浏览器 (命中缓存不消耗 B 类读次数)"]
```

---

## 2. 五大方案多维横向对比

| 方案 | 免费存储与单文件限制 | 免费出站与请求额度 | 动态裁剪/格式转换 | 自定义域名与 WAF 防刷 | 绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare R2 + 自定义域名** | **10 GB/月**；单对象 S3 直传最高 5 TB | **出站全免**（1,000 万次 B 类读/月） | 搭配 Cloudflare Images 5,000 次/月 | **原生自定义域名 + 免费 WAF 规则** | 需绑卡 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **Backblaze B2 + Cloudflare CDN** | **10 GB 永久**；兼容 S3 API | 经 Cloudflare 带宽联盟**出站全免**（B 类 2,500 次/天免费） | 需前端预处理或配合 Workers | 借 Cloudflare CNAME + Transform Rules 重写 | **免绑卡** | [B2 详评](../providers/backblaze.md)（[官网](https://www.backblaze.com/cloud-storage/pricing)） |
| **UploadThing** | **2 GB**；专注前端表单安全直传 | 不限上传下载（合理使用），回调内置鉴权 | 无（专注类型安全上传与文件管理） | 支持文件 Router 鉴权（免费文件默认公开） | **免绑卡** | [详评](../providers/uploadthing.md) · [官方定价](https://uploadthing.com/pricing) |
| **Cloudinary** | 25 Credits 池（10–25 GB 折算）；免费单图 10 MB | 共享 25 Credits 池（超出易超额） | **最强**（智能裁剪、人脸居中、转码、AVIF/WebP） | 支持 Strict Transformations 白名单防刷 | **免绑卡** | [详评](../providers/cloudinary.md) · [官方定价](https://cloudinary.com/pricing) |
| **Sanity Asset CDN** | **100 GB**；内置版本与资产管理 | **100 GB/月** CDN 带宽 + 100 万请求 | URL 查询参数实时缩放、裁剪与 WebP | 自带全球 CDN 与安全令牌管理 | **免绑卡** | [详评](../providers/sanity.md) · [官方定价](https://www.sanity.io/pricing) |

> **演示视频专门方案**：需要挂载产品演示视频或教程点播时，推荐直接使用 **[Mux](../providers/mux.md)**（[官方定价](https://www.mux.com/pricing)，免绑卡免费 10 个点播视频 + 100,000 分钟/月 1080p 自适应 HLS 播放）。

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
2. **禁止直链大视频与安装包走传统 CDN**：大体积二进制分发建议使用 R2 自定义域名直出或 [GitHub Releases](../providers/github.md)（[GitHub 文档](https://docs.github.com/)）。
3. **Cloudinary 防刷技巧**：使用 Cloudinary 时务必开启 **Strict Transformations**，仅放行白名单内的命名尺寸，防止恶意拼接随机宽高参数消耗转换积分。

---

## 5. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档与计费细则 |
| :--- | :--- | :--- | :--- |
| **Cloudflare R2** | [cloudflare.md](../providers/cloudflare.md) | [官网与定价](https://www.cloudflare.com/plans/developer-platform/) | [Cloudflare Plans](https://www.cloudflare.com/plans/) |
| **Backblaze B2** | [backblaze.md](../providers/backblaze.md) | [官网与定价](https://www.backblaze.com/cloud-storage/pricing) | [交易限额说明](https://www.backblaze.com/cloud-storage/transaction-pricing) |
| **UploadThing** | [uploadthing.md](../providers/uploadthing.md) | [官网与定价](https://uploadthing.com/pricing) | [官方文档](https://docs.uploadthing.com/) |
| **Cloudinary** | [cloudinary.md](../providers/cloudinary.md) | [官网与定价](https://cloudinary.com/pricing) | [Credits 计费文档](https://cloudinary.com/documentation/cloudinary_glossary#credit) |
| **Sanity** | [sanity.md](../providers/sanity.md) | [官网与定价](https://www.sanity.io/pricing) | [技术限额文档](https://www.sanity.io/docs/technical-limits) |
| **Mux** | [mux.md](../providers/mux.md) | [官网与定价](https://www.mux.com/pricing) | [官方文档](https://www.mux.com/docs) |

---

## 相关专题方案
- [静态网站、技术博客与开源文档站零成本方案](./static-site-blog.md)
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
