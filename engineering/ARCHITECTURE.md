# ARCHITECTURE — 机场塔 VitePress 技术架构与工程边界

## 1. 技术栈（锁定版本）
- **核心框架**：VitePress `1.6.3` + Vue `3.5.13` + TypeScript `5.7.3`
- **全文检索**：Pagefind `1.3.0`（构建后对 `docs/.vitepress/dist/` 执行静态索引，支持中文分词）
- **图像处理**：`sharp` `0.33.5`（将 24 张原始测试截图无裁切生成高质量 WebP 预览图，原图只读保留供按需查看）
- **浏览器 E2E 测试**：`playwright-core` `1.50.1` + 本机 Google Chrome

## 2. 目录隔离与公开构建边界
- **只进入 `dist/` 的公开目录**：`docs/`（含 `docs/public/`）。
- **绝不进入 `dist/` 的工程/内部目录**：`reference/`、`engineering/`、`research/`、`scripts/`、`tests/`、`deployment/`、`data/`（仅通过 VitePress 构建时按需静态导入进 JS bundle 或渲染进 HTML，不以原始文件形式暴露整个工作区目录）。
- **URL 规范**：目录型规范 URL（`https://jichangt.homes/<section>/<slug>/`），VitePress 启用默认 `.html` 清理或目录 `index.md` 模式以输出 `<path>/index.html`，Apache 配置 `DirectoryIndex index.html`。

## 3. 单一事实来源数据流
`reference/*` -> 人工与脚本审计 -> `data/*.json` -> `data/index.ts` ->
  - Vue 组件（`BrandDirectory`、`GuangsuyunFixedPlans`、`CommercialTop13Grid`、`RankingTable`、`EvidenceLightbox`、`lab/*`、`tools/*`）
  - 构建期 SEO/Schema 注入器（`docs/.vitepress/config/seo.ts`）
  - 自动化校验脚本（`scripts/audit-*.mjs`）

## 4. 索引控制开关
- 通过 `data/site-config.json` 中 `"indexable": false` 控制开发阶段状态：
  - `transformHead` 自动注入 `<meta name="robots" content="noindex, nofollow">`。
  - `build-postprocess.mjs` 生成保护性 `robots.txt`（`Disallow: /`），仅在经用户明确授权切换 `"indexable": true` 并重新构建后切换为生产放行配置与正式 `sitemap.xml` 提交准备。
