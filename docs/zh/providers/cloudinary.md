# Cloudinary 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/cloudinary.md)

[Cloudinary](https://cloudinary.com/) 是全球最知名的专业图像与视频托管、实时转换及优化 CDN 平台。支持在 URL 参数中直接实现裁剪、人脸识别居中、自动转 WebP/AVIF、加水印与视频转码。

> **说明**
> - 官方定价与文档：[Cloudinary Pricing](https://cloudinary.com/pricing) · [积分计费文档](https://cloudinary.com/documentation/cloudinary_glossary#credit)
> - Free 计划无需绑定信用卡，采用**统一月度积分池（Credits）**灵活分配存储、带宽与转换次数。

---

## 1. 月度免费积分明细

Free 计划每月赠送 **25 Credits（积分）**，**1 Credit** 等值于以下任意一项资源（可自由混搭使用）：

| 资源维度 | 1 Credit 折算额度 | 若全部 25 Credits 用于单项 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **图像/视频转换（Transformations）** | **1,000 次**转换 | 最多 **25,000 次/月** | [定价对比](https://cloudinary.com/pricing) |
| **托管存储空间（Storage）** | **1 GB** 存储 | 最多 **25 GB** | [定价对比](https://cloudinary.com/pricing) |
| **CDN 分发带宽（Bandwidth）** | **1 GB** 流量 | 最多 **25 GB/月** | [定价对比](https://cloudinary.com/pricing) |
| **团队成员（Users）** | Free 计划包含最多 **3 个**管理员席位 | — | [定价对比](https://cloudinary.com/pricing) |

---

## 2. 使用注意事项

1. **滚动 30 天额度与软限制**：Free 计划不会自动产生超额账单；接近或超出 25 Credits 时会发送邮件预警，持续超额后会暂时限制媒体访问直至下个滚动周期释放或升级套餐。
2. **注意动态 URL 刷爆转换次数**：避免将任意用户可控的宽高参数直接透传给 Cloudinary URL（防止恶意构造不同尺寸刷爆转换积分），建议启用 **Strict Transformations（严格命名转换）** 仅允许预定义尺寸。
3. **大视频文件限制**：Free 计划对单张图片上传（通常 10 MB）与单个视频上传（通常 100 MB）均有文件大小上限。
