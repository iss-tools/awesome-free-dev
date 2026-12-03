## 变更类型 / Change Type

- [ ] 新增云厂商或开发服务文档 / New provider free-tier doc (`docs/{zh,en}/providers/`)
- [ ] 更新已有厂商额度或官方链接 / Update existing provider quotas or links
- [ ] 新增或完善方案比对指南 / Add or improve solution comparison (`docs/{zh,en}/dev/`)
- [ ] 优化文档站点或检索功能 / App UI, BM25 search, or SEO improvements (`app/`)
- [ ] 完善 README / 工程配置 / CI / Docs, README, or workflow maintenance

## 变更说明 / Summary

<!-- 请简述本次修改的内容、涉及的厂商/方案以及官方来源链接 -->
- 说明修改内容：
- 官方定价 / 限额核对链接：

## 提交前自检清单 / Checklist

- [ ] 所有免费额度、有效期、地区限制与是否需要绑卡均已**核对官方文档**，无未经证实的数值
- [ ] 已同步更新中文（`docs/zh/` + `README.md`）与英文（`docs/en/` + `README.en.md`）版本（如仅提交单语请说明原因）
- [ ] Markdown 文件名采用小写连字符格式（`kebab-case.md`），且在对应分类表格中正确链接
- [ ] 本地已在 `app/` 目录运行 `npm run check && npm run build`，确认 0 报错且所有页面生成正常
- [ ] Commit 标题遵循 Conventional Commits 规范（如 `docs(provider): add xxx`、`fix(app): ...`）
