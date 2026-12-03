# 贡献指南与 PR 提交规范 / Contributing Guide

> 欢迎为 **Awesome Free Dev** 贡献最新的云厂商免费额度、方案比对指南或 Astro 文档站优化！请在提交 Pull Request 前阅读以下规范。

---

## 一、提交前准备与分支规范

1. **Fork 本仓库并创建功能分支**，分支命名建议语义清晰：
   - 新增/更新厂商文档：`docs/add-<provider>` 或 `docs/update-<provider>`
   - 新增/完善方案比对：`docs/dev-<topic>`
   - 站点样式/功能优化：`feat/<feature>` 或 `fix/<issue>`
2. 保持 PR 粒度单一：**一个 PR 尽量聚焦一类变更**（例如新增某 1–2 家厂商、或修复某类文档过时信息），便于快速审阅与合入。

---

## 二、Commit Message 规范

推荐遵循 **Conventional Commits** 格式：

```text
<type>(<scope>): <subject>
```

| Type | 说明 | 示例 |
| :--- | :--- | :--- |
| `docs` | 文档、README 或限额数据更新 | `docs(provider): add cloudflare r2 2026 quota update` |
| `feat` | Astro 站点新功能或交互增强 | `feat(app): add category color badges` |
| `fix` | 修复文档错误、失效链接或站点 Bug | `fix(app): fix hero search dropdown clipping` |
| `style` | 站点视觉样式、CSS 或排版优化 | `style(app): refine dark mode card contrast` |
| `ci` | GitHub Actions / 构建发布配置修改 | `ci: update pages deploy workflow` |
| `chore` | 工程配置、依赖或杂项维护 | `chore: update pull request template` |

---

## 三、文档撰写与双语同步规范

### 1. 文件命名与存放位置
- **厂商文档**：使用小写连字符 `kebab-case.md`，同时放置于：
  - 中文（默认）：`docs/zh/providers/<slug>.md`
  - 英文镜像：`docs/en/providers/<slug>.md`
- **方案比对**：放置于 `docs/zh/dev/<slug>.md` 与 `docs/en/dev/<slug>.md`。

### 2. 厂商文档推荐结构
为保证阅读体验以及 Astro 站点的目录导航、摘要提取与 BM25 检索效果，建议包含：
1. **一级标题 `# 厂商名称（服务定位）`**
2. **核心免费亮点概览**（无需绑卡与否、主要免费额度）
3. **详细免费额度表格**（指标、免费配额、限制/周期）
4. **关键限制、隐藏门槛与避坑点**（休眠规则、商用限制、绑卡/实名要求、超额计费风险）
5. **适用场景与官方定价/配额文档链接**（务必附带可验证的官方直链）

### 3. README 索引同步注意事项
由于 [app/](./app/) 在构建时会自动解析 `README.md` 与 `README.en.md` 生成分类导航与首页目录，更新文档时请注意：
- **必须同步在 `README.md`（中文）与 `README.en.md`（英文）对应分类表格中新增/更新行**，保持 4 列结构：
  `| **厂商** | 核心免费亮点 | 关键限制 / 注意事项 | [slug.md](./docs/zh/providers/slug.md) |`
- **不要改动分类二级标题的编号格式**（`## 1. ...` 至 `## 10. ...`），也不要在其他说明性二级标题前加数字编号，以免被站点解析脚本误识别为厂商分类。

---

## 四、本地校验与 PR 提交步骤

提交 PR 前，请务必在本地验证 Markdown 解析、TypeScript 类型与全站静态构建：

```bash
cd app
npm install        # 首次运行需要安装依赖（推荐 Node.js >= 20 / 22）
npm run check      # 执行 astro check，确保 0 error / 0 warning
npm run build      # 生成全量静态页面、BM25 索引、Sitemap 与 RSS
```

确认全部通过后推送分支并在 GitHub 提交 Pull Request，按 [.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md) 勾选自检清单即可。

---

## English Quick Summary

1. **Branch & Commit**: Use descriptive branch names (`docs/add-<provider>`, `feat/<name>`) and Conventional Commits (`docs(provider): ...`, `feat(app): ...`, `fix(app): ...`).
2. **Verify Official Sources**: Every quota, card requirement, sleep policy, and commercial restriction must link to official documentation.
3. **Keep ZH & EN in Sync**: Add/update both `docs/zh/...` and `docs/en/...`, plus the corresponding tables in `README.md` and `README.en.md`. Do not add numeric prefixes to non-category `##` headings.
4. **Run Local Check Before PR**: Run `cd app && npm install && npm run check && npm run build` and complete the checklist in `.github/PULL_REQUEST_TEMPLATE.md`.
