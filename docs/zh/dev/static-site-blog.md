# 静态网站、技术博客与开源文档站零成本方案

> **中文** | [English](../../en/dev/static-site-blog.md)

静态站点生成器（SSG，如 Astro、VitePress、Docusaurus、Hugo、Hexo、Next.js Static Export）配合现代边缘托管与无后端组件，可以轻松实现**完全零成本、全球秒开、免运维**的博客、作品集、产品落地页或开源文档站。

---

## 1. 静态站点零后端全链路架构

```mermaid
flowchart LR
    GIT["GitHub / GitLab 仓库"] --> BUILD["CI 自动构建 (Pages / Actions)"]
    CMS["Sanity / Contentful CMS"] -.Webhook 触发重建.-> BUILD
    BUILD --> CDN["边缘静态托管 (Cloudflare Pages / EdgeOne / GitHub Pages)"]
    CDN --> USER["访客浏览器"]
    USER --> SEARCH["全文搜索 (Algolia DocSearch)"]
    USER --> COMMENT["文章评论 (Giscus)"]
    USER --> FORM["联系表单 (Web3Forms / Formspree)"]
    USER --> IMG["图床与视频 (R2 / B2 / Mux)"]
```

---

## 2. 托管平台横向对比

| 平台 | 免费带宽与流量 | 构建限制 | 商用许可 | 最佳适用场景 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** | **不限流量、不限请求** | 500 次构建/月 | 允许商用 | 综合首选：博客、商业落地页、高流量文档站 | [cloudflare.md](../providers/cloudflare.md) |
| **Vercel（Hobby）** | 100 GB/月 | 约 100 小时/月 | **禁止商用** | 个人作品集、Next.js 非商用展示站 | [vercel.md](../providers/vercel.md) |
| **GitHub Pages** | 软限 100 GB/月 | 10 次/小时 | 允许（公开库免费） | 开源项目文档、零配置极简个人博客 | [github.md](../providers/github.md) |
| **腾讯云 EdgeOne Pages** | **不限流量、不限请求** | 免费版托管 | 个人/非盈利 | 国内已备案域名、追求中国内地低延迟访问 | [tencent-cloud.md](../providers/tencent-cloud.md) |
| **Netlify** | 300 Credits 共享池（20 Credits/GB） | 不限构建分钟 | 允许 | 依赖免费 Deploy Preview 与内置 Forms 的站点 | [netlify.md](../providers/netlify.md) |
| **Azure Static Web Apps** | 100 GB/月 | 12 次构建/月 | 允许 | 已有 Azure 生态、需集成轻量 Functions API | [azure.md](../providers/azure.md) |

---

## 3. 按功能模块搭配零后端插件

| 功能需求 | 推荐免费方案 | 免费额度亮点 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **内容管理（Headless CMS）** | **Sanity**（优先） / Contentful | Sanity 免费 20 席位 + 100 万次 CDN 请求 + 100 GB 存储/流量 | [sanity.md](../providers/sanity.md) · [contentful.md](../providers/contentful.md) |
| **全站搜索** | **Algolia DocSearch** / Build | 开源技术文档免费无限 DocSearch；普通站点 10,000 次搜索/月 | [algolia.md](../providers/algolia.md) |
| **文章评论系统** | **Giscus** | 基于 GitHub Discussions，100% 永久免费无广告 | [giscus.md](../providers/giscus.md) |
| **联系/反馈表单** | **Web3Forms** / Formspree / Netlify Forms | Web3Forms 免注册 250 次/月 + 自定义跳转；Formspree 50 次/月 | [web3forms.md](../providers/web3forms.md) · [formspree.md](../providers/formspree.md) |
| **流量与用户统计** | **Cloudflare Web Analytics** / **PostHog** | Cloudflare 无 Cookie 隐私统计不限量；PostHog 100 万事件/月 | [cloudflare.md](../providers/cloudflare.md) · [posthog.md](../providers/posthog.md) |
| **演示视频与图床** | **Cloudflare R2** / **Backblaze B2** + **Mux** | 10 GB 免流量图床 + Mux 免费 10 个点播视频（10 万分钟/月） | [free-image-hosting.md](./free-image-hosting.md) · [mux.md](../providers/mux.md) |

---

## 4. 关键落地代码片段

### A. 零后端联系表单（Web3Forms + Honeypot 防垃圾）
```html
<form action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
  <!-- Honeypot 隐藏防爬虫字段 -->
  <input type="checkbox" name="botcheck" style="display: none;" />
  <input type="text" name="name" placeholder="你的称呼" required />
  <input type="email" name="email" placeholder="联系邮箱" required />
  <textarea name="message" placeholder="留言内容" required></textarea>
  <input type="hidden" name="redirect" value="https://yourdomain.com/thanks" />
  <button type="submit">发送消息</button>
</form>
```

### B. 开源文档自动发布到 Cloudflare Pages（GitHub Actions）
当仓库开启多步骤构建（或突破 Pages 免费构建并发限制）时，可在 [GitHub Actions](../providers/github.md) 完成编译后再用 `wrangler` 推送产物：
```yaml
name: Deploy to Cloudflare Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci && npm run build
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=my-docs
```

---

## 5. 推荐落地组合与避坑要点

- **极简个人技术博客**：`Astro / Hugo` + [GitHub](../providers/github.md) + [Cloudflare Pages](../providers/cloudflare.md) + [Giscus](../providers/giscus.md) + [Backblaze B2 图床](../providers/backblaze.md)。
- **开源项目官方文档站**：`VitePress / Docusaurus` + [GitHub Actions](../providers/github.md) + [Cloudflare Pages](../providers/cloudflare.md) + [Algolia DocSearch](../providers/algolia.md)。
- **商业产品官网 / 营销落地页**：`Astro / Next.js` + [Cloudflare Pages](../providers/cloudflare.md) + [Sanity CMS](../providers/sanity.md)（务必开启 `useCdn: true`） + [Web3Forms](../providers/web3forms.md) + [PostHog](../providers/posthog.md) + [Mux](../providers/mux.md)。

**避坑要点**：
1. **避免大图片直出吃光带宽**：托管在 Vercel、Netlify 或 GitHub Pages 时，将高清配图剥离至 [零成本图床](./free-image-hosting.md)。
2. **静态表单必开防刷**：启用 Honeypot 与 hCaptcha / Cloudflare Turnstile，防止爬虫刷空月度提交次数。
3. **搜索框务必防抖**：接入 Algolia Build 免费版时前端增加 `300ms` 防抖，避免每输入一个字母就扣一次搜索额度。

---

## 相关专题方案
- [零成本图床与媒体加速方案指南](./free-image-hosting.md)
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
