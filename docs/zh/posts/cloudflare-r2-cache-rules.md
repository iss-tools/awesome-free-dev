---
title: "Cloudflare R2 + 边缘缓存防刷实战：如何把对象存储账单牢牢压在 $0"
description: "结合真实踩坑经验，拆解 Cloudflare R2 免费 1,000 万次 B 类读的消耗机制，以及 Cache Rules + WAF 限流的完整配置步骤。"
pubDate: 2026-11-24
category: "云与部署"
tags: ["Cloudflare", "R2", "CDN", "免出站费", "防刷"]
featured: true
---

# Cloudflare R2 + 边缘缓存防刷实战：如何把对象存储账单牢牢压在 $0

[Cloudflare R2](../providers/cloudflare.md) 提供每月 10 GB 存储与零出站流量费，但很多开发者忽略了它的 **Class B 读取操作（1,000 万次/月）**——如果没有配好 CDN 边缘缓存，一旦遇到爬虫高频拉图，依然可能触发按量计费。

---

## 核心原则：让请求止步于 CDN 边缘节点

当用户请求绑定了自定义域名（例如 `assets.example.com`）的 R2 资源时：

- **未命中缓存（Cache MISS）**：回源 R2，消耗 1 次 Class B 读取额度。
- **命中边缘缓存（Cache HIT）**：直接由 Cloudflare CDN 返回，**消耗 0 次 R2 读取额度**。

---

## 三步落地配置

1. **文件名强制内容哈希**：上传静态图片或附件时使用 `sha256` 前 12 位命名（如 `banner-9f8a2c1d.webp`），避免覆盖同名文件导致缓存刷新困扰。
2. **配置 Cache Rule 强缓存**：对 `assets.example.com` 设置 `Edge TTL = 1 month`、`Browser TTL = 1 year`。
3. **启用免费 5 条 WAF 规则之一做单 IP 限频**：拦截异常高并发爬虫，再配合 [零成本图床与媒体加速方案](../dev/free-image-hosting.md) 中的 B2 备选方案即可实现高枕无忧。
