# SEO-AUDIT — 技术 SEO、GEO 与索引状态审计台账

审计日期：2026-12-08  
当前索引配置：`data/site-config.json` -> `"indexable": true`（正式上线就绪态，尚未执行公网部署）

## 1. 静态构建产出统计
- **生成 HTML 总数**：259 个 HTML 文件（258 个规范目录型可索引页面 + `404.html`）。
- **`sitemap.xml`**：已生成并验证 **`258`** 条规范 HTTPS 目录型 URL（`https://jichangt.homes/.../`，已包含 `/evidence/`、排除 `404.html`，按页输出 `lastmod`）。
- **`rss.xml`**：已生成并收录 `40` 条近期评测、观测与学院文章。
- **`robots.txt`**：按 `indexable: true` 输出生产放行规则 `User-agent: * / Allow: /` 及 `Sitemap: https://jichangt.homes/sitemap.xml`。
- **Pagefind 全文搜索**：`Pagefind v1.3.0 (Extended)` 识别 `zh-cn`，索引 `258` 个页面、`15,633` 个中文分词与技术实体词（5.484s 完成）；已在 `usePagefind.ts` 加固长词双字分词回退机制。

## 2. Schema、内容厚度与 On-Page SEO 核验
- 全站 258 篇内容页（`underTarget=0`）源纯汉字 `1,033,511` 字、渲染 `<main>` 纯汉字 `1,183,125` 字，光速云旗舰评测 `12,797` 纯汉字，`<main>` 区域经 `audit-seo.mjs` 校验 **0 处裸露 `**` 渲染异常**、0 处嵌套 `<a>`、0 处漏标 `nofollow sponsored` 的商业出站外链。
- 全部 258 个非 404 页面均具备唯一 `<title>`、唯一 `meta[name="description"]`、单一 `<h1>`、正确 `<link rel="canonical">`、Open Graph、BreadcrumbList 及带 `@id` 与 `512×512 mark.png` 的 `Organization` / `WebSite` / `CollectionPage` / `TechArticle` / `Dataset` / `WebApplication` / `ContactPage` JSON-LD，并预置 `SITE_VERIFY_GOOGLE`/`BING`/`BAIDU`/`SHENMA` 零占位符验证钩子。
- 仅在正文显式配置可见 FAQ 组件的页面才渲染 `FAQPage` 结构化数据，严禁虚构 `AggregateRating` 或评论星级。
