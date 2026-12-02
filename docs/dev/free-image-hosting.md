# 零成本图床与媒体加速方案指南

对于个人博客、文档站或内容型 Web 应用，图片与静态附件往往是最快耗尽免费带宽的资源。本文对比 **4 种主流零成本图床与媒体分发方案**，并给出防刷与缓存优化建议。

---

## 1. 四大方案横向对比

| 方案 | 免费存储 | 免费出站流量 | 动态裁剪/格式转换 | 绑卡要求 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[Cloudflare R2](../providers/cloudflare.md) + 自定义域名** | **10 GB/月** | **出站全免**（1,000 万次 B 类读/月） | 搭配 Cloudflare Images 5,000 次/月 | 需绑卡 | 综合体验最强，适合绝大多数博客与 SaaS |
| **[Backblaze B2](../providers/backblaze.md) + [Cloudflare CDN](../providers/cloudflare.md)** | **10 GB 永久** | 经 Cloudflare 带宽联盟**出站全免** | 需前端预处理或配合 Workers | **免绑卡** | 不想绑卡的首选，零账单风险 |
| **[Cloudinary](../providers/cloudinary.md)** | 25 Credits 池（最高 25 GB） | 共享 25 Credits 池 | **最强**（智能裁剪、人脸居中、视频转码、自动 AVIF/WebP） | **免绑卡** | 电商、作品集、用户头像等强图片处理需求 |
| **[Sanity](../providers/sanity.md) Asset CDN** | **100 GB** | **100 GB/月** | 内置实时缩放与裁剪参数 | **免绑卡** | 已使用 Sanity 作为 CMS 的站点顺带托管媒体 |

---

## 2. 推荐落地架构

### 架构 A：Cloudflare R2（最简配置）
1. 在 Cloudflare 创建 R2 存储桶并绑定自定义二级域名（如 `img.example.com`）。
2. 为该域名配置 **Cache Rules**：对图片路径设置较长边缘缓存 TTL（例如 30 天或 1 年，文件采用内容哈希命名）。
3. 配合 **WAF 自定义规则**（免费 5 条）：限制异常高频单 IP 请求或按需配置防盗链（Referer 校验）。

> **为什么一定要开强缓存？** R2 免费额度包含 1,000 万次/月 B 类读取操作，命中 Cloudflare CDN 边缘缓存的请求**不会消耗 R2 读取次数**，既提速又防刷爆超额账单。

### 架构 B：Backblaze B2 + Cloudflare（免绑卡稳妥方案）
1. 在 [Backblaze B2](../providers/backblaze.md) 创建 Public Bucket（免绑卡享 10 GB 存储）。
2. 在 Cloudflare DNS 中添加 CNAME 指向 B2 的 Friendly URL 主机名，并开启小黄云代理（Proxied）。
3. 使用 Cloudflare **Transform Rules（URL Rewrite）** 自动补充 `/file/<bucket-name>/` 前缀，并移除 B2 返回的多余响应头。
4. 在 Backblaze 控制台 `Caps & Alerts` 保持默认免费硬上限，彻底杜绝意外账单。

---

## 3. 通用优化建议

1. **上传前压缩转 WebP / AVIF**：搭配 PicGo、PicList 或构建脚本，上传前自动转为 WebP（体积通常减少 50%–70%），10 GB 空间可轻松存下数万张高清配图。
2. **禁止直链大视频与软件包**：Cloudflare 通用免费 CDN 服务条款主要面向网页与常规图片资源，若分发大体积视频/安装包，建议直接挂载 R2 自定义域名（R2 不受传统 HTML 比例条款限制）或使用 GitHub Releases。
3. **Cloudinary 防刷技巧**：使用 Cloudinary 时务必在后台开启 **Strict Transformations**，仅允许白名单内的命名尺寸转换，避免被恶意拼接随机宽高参数消耗转换积分。
