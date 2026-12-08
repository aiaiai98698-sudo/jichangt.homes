# prelaunch-seo-audit — 上线前搜索引擎基础设施升级基线与风险消解台账

> 报告性质：对比改造前基线（源自 `Preventive_SEO_Audit_Report.md`）与执行「上线前搜索引擎 SEO 基础设施初始化 V5.0」改造后的实时产物体检对照。  
> 验证命令：`npm run verify`（退出码 `0`）+ `npm run indexnow:dry-run`  
> 基线日期：`2026-12-08`

## 1. 升级前基线（Pre-Upgrade Baseline）
- **索引策略状态**：`data/site-config.json` 处于 `"indexable": false`（全站 259 页 `noindex, nofollow` + `robots.txt` 输出 `Disallow: /`），而 `sitemap.xml` 收录了 257 条 `noindex` URL。
- **P0 合规风险**：检出 5 处出站商业/品牌推广直链仅输出 `rel="noreferrer"`，缺失 `rel="nofollow sponsored noopener"`（`/reviews/kuaili/` 1 处、`/brands/kuaili/` 1 处、`/brands/huanqiuti/` 2 处、`/brands/tiziyun/` 1 处）。
- **P1 DOM / Sitemap / Linkify 缺陷**：
  1. `scripts/build-postprocess.mjs` 中 `e.name === 'evidence'` 过滤逻辑误排除了核心页面 `https://jichangt.homes/evidence/`（`sitemap.xml` 仅 257 条而非 258 条）。
  2. Markdown-it 默认 `linkify: true` 导致 28 个页面出现 36 处非法双层嵌套 `<a><a ...></a></a>`，产生 `href="https://https"`（2 处）和 `href="http://xn--IP-g18c29nq86c:2017"`（1 处）畸形外链，以及 11 处示例/DNS URL 自动变成无 `nofollow` 外链。
- **P2 体验与部署项**：
  1. `Organization.logo` / `publisher.logo` 使用 SVG（`mark.svg`）而非推荐栅格 PNG 图标；
  2. 6 页 `<title>` > 60 字符、9 页 `description` > 160 字符、3 页 `description` < 50 字符；
  3. `/changelog/` 渲染纯汉字 `1,992` 字（微低于 2,000 字线），`/academy/unstable-connection/` 缺少结构化对照 `<table>`；
  4. 缺少 Cloudflare Pages `docs/public/_headers`、缺少 Apache `.htaccess` HTTPS 强制兜底规则与构建自动分发、缺少搜索平台验证码环境变量钩子与 `IndexNow` `--dry-run` 工具。
  5. 高频长复合词 `"机场价格"` 在 `Pagefind v1.3.0` WASM 默认单次分词下曾触发 `RuntimeError: unreachable` 导致 0 命中。

## 2. 改造后实测结果（Post-Upgrade Verification Delta）

| 审计项 | 升级前基线 | 升级后实测结果 | 证据来源 |
|---|---|---|---|
| `indexable` 与抓取规则 | `false`（全站屏蔽） | `true`（258 公开页 `index, follow`，`404.html` `noindex, nofollow`，`robots.txt` 放行 + `Sitemap`） | `data/site-config.json`、`docs/.vitepress/dist/robots.txt` |
| `sitemap.xml` 收录规模 | 257 URL（漏 `/evidence/`） | **258 URL**（含 `/evidence/`，每页独立 `lastmod`，0 个 404/noindex） | `docs/.vitepress/dist/sitemap.xml`、`reports/site-url-inventory.csv` |
| 商业推广外链 `rel` 合规 | 5 处漏 `nofollow sponsored` | **0 处缺失**（426 条外部出站链接中商业推广 100% 带 `nofollow sponsored`） | `scripts/audit-seo.mjs`、`reports/prelaunch-seo-validation.json` |
| 嵌套 `<a>` / 畸形自动链接 | 36 处嵌套 + 3 处畸形 | **0 处嵌套 `<a>`、0 处畸形 URL**（`linkify: false` + 显式合规外链） | `docs/.vitepress/config.ts`、`scripts/audit-seo.mjs` |
| 渲染正文深度 & GEO | 257/258 ≥ 2,000 字 | **258/258 全达标**（源正文 `1,033,511` 汉字、渲染 `<main>` `1,183,125` 汉字；`/changelog/` 增补完整、排障页补齐对照 `<table>`） | `reports/site-content-depth-audit.csv`、`reports/content-repair-queue.json`（`[]`） |
| Schema & Meta 优化 | SVG Logo + 18 页长度越界 | 生成 `512×512` `brand/mark.png`；接入 `@id` 与 4 平台零占位验证钩子；14 份文件共 18 项标题/摘要长度全部收紧/充实 | `docs/.vitepress/config/seo.ts`、`docs/public/brand/mark.png` |
| 部署规则双兼容 | 仅 Apache `.htaccess` 未自动分发 | 同时输出 `dist/.htaccess`（含 HTTPS/www/尾斜杠 301 与安全头）及 Cloudflare Pages `dist/_headers`（含缓存与安全头，无 `X-Robots-Tag: noindex`） | `deployment/apache/.htaccess`、`docs/public/_headers` |
| 全文搜索（10 必测词） | `"机场价格"` WASM 偶发报错 | `usePagefind.ts` 增加双字分词回退，Playwright 10/10 词稳定返回命中结果 | `docs/.vitepress/theme/composables/usePagefind.ts`、`tests/e2e/site.spec.mjs` |
| 站内链接图与点击深度 | 未计算 | **0 个孤立页**（全站 258 个非 404 路由 100% 可从首页 `/` 在最大 **2 次点击**内直达） | `reports/prelaunch-seo-validation.json` |
