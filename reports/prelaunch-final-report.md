# prelaunch-final-report — 机场塔（jichangt.homes）上线前 SEO 基础设施 V5.0 最终交付报告

> 报告依据：按「上线前搜索引擎 SEO 基础设施初始化 V5.0」第 22 节强制清单编制，全部指标均取自本次最后一次代码修改后实跑的 `npm run verify`（退出码 `0`）与 `reports/prelaunch-seo-validation.json`。

---

## 【网站】基础信息与运行底座
- **正式主域名**：`https://jichangt.homes`（来源：`data/site-config.json`）
- **网站品牌**：机场塔 JichangT（Signal Tower 网络观测塔）
- **技术框架**：VitePress `1.6.3`（Vue `3.5.13` + TypeScript `5.7.3` + Pagefind `1.3.0`）
- **包管理器与构建命令**：`npm`（Node.js runtime）；构建命令 `npm run build`（等价 `vitepress build docs && node scripts/build-postprocess.mjs`）
- **静态输出目录**：`docs/.vitepress/dist/`（SSG 纯静态输出 `259` 个 HTML 文件）
- **部署目标适配**：双兼容就绪 —— **Apache**（`deployment/apache/jichangt.homes.conf` + 自动分发至 `dist/.htaccess`）与 **Cloudflare Pages**（`docs/public/_headers` 自动输出至 `dist/_headers`）
- **当前环境状态**：本地开发构建与 E2E 验收通过（`local-pass` / `awaiting-deployment`）；**未部署至公网，未修改 DNS，未执行外部平台提交**。

---

## 【URL】正式主域、协议规范与历史资产保护
- **域名与协议统一**：全站 Canonical、`sitemap.xml`、`rss.xml`、`robots.txt` `Sitemap` 声明、Open Graph URL、Schema `@id` 统一绑定 `https://jichangt.homes/`。
- **尾斜杠与大小写**：全部目录型页面统一小写语义化 slug + 尾斜杠（`/reviews/guangsuyun/`、`/evidence/` 等），错误页独占 `/404.html`。
- **重定向规则**：
  - Apache `jichangt.homes.conf` 与 `.htaccess` 均配置非 HTTPS 强制 301、非 `www`（`www.jichangt.homes -> jichangt.homes`）301 及目录尾斜杠 301；
  - 本站为未上线新站，完整保留全部 `258` 个已有专题、评测、学院、客户端与品牌 URL，零破坏性迁移。

---

## 【SEO Head】Title、Description、H1、Canonical、OG 与 Schema
- **Title / Description**：全站 `258` 个非 404 页面 **0 重复标题、0 重复描述**；完成此前 18 项过长/过短元信息的长度优化（6 页长标题收紧至 `<= 48` 字、9 页长描述收紧至 `<= 109` 字、3 页短描述扩充至 `>= 77` 字）。
- **单 H1 与静态输出**：`258/258` 个非 404 页面均在静态 HTML 中直接输出唯一 `<h1>`、`title`、`description`、`canonical`、`og:*`、`twitter:card` 与完整 JSON-LD，不依赖客户端 JS 补写。
- **Robots 元标签**：`indexable: true` 已启用，`258` 个非 404 页面统一输出 `content="index, follow"`，`404.html` 严格保留 `content="noindex, nofollow"`。
- **Schema 结构化数据**：全站 `0` 条 JSON-LD 语法错误、`0` 处隐藏 FAQ Schema、`0` 处虚假 `AggregateRating`；`Organization` 与 `publisher` `logo` 已升级为 `512×512` 栅格化 PNG（`https://jichangt.homes/brand/mark.png`），并添加 `@id` 实体锚点。

---

## 【Sitemap】XML 站点地图、HTML 网站地图与 RSS
- **XML 站点地图**：`docs/.vitepress/dist/sitemap.xml` 实测收录 **`258` 条规范 HTTPS URL**（已修复此前误过滤 `/evidence/` 的构建漏洞，100% 覆盖全部非 404 页面，精确排除 `404.html` 与潜在 `noindex` 页面），按页面真实 `"dateModified"` 输出每页 `<lastmod>`（`2026-12-08`）。
- **HTML 网站地图**：`/sitemap/`（`docs/sitemap/index.md`）按全部栏目与实体页面完整组织 `<a>` 实体链接（`221+` 条结构化站内导航入口）。
- **RSS 订阅源**：`docs/.vitepress/dist/rss.xml` 收录 `40` 条近期评测、观测与学院条目，全部使用规范绝对 HTTPS 链接。

---

## 【Robots / 抓取】爬虫指令、404 与资源安全
- **`robots.txt`**：`docs/.vitepress/dist/robots.txt` 输出生产放行规则：
  ```text
  User-agent: *
  Allow: /

  Sitemap: https://jichangt.homes/sitemap.xml
  ```
- **真实 HTTP 404 核验**：本地 preview 实测首页返回 `HTTP/1.1 200 OK`、不存在路径返回 `HTTP/1.1 404 Not Found`（非软 404 首页回退）。
- **静态安全头与缓存**：`dist/.htaccess` 与 `dist/_headers` 均配置 `X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`X-Frame-Options: SAMEORIGIN`，绝无误加 `X-Robots-Tag: noindex`。
- **线上爬虫待验证项**：`Googlebot`、`bingbot`、`Baiduspider`、`YisouSpider` 在真实公网服务器/CDN/WAF 下的实际放行响应与日志归属，当前标记为 `awaiting-deployment / pending_online_verification`。

---

## 【内容】分级正文厚度、完整度与 GEO 可抽取性
- **内容厚度总览**：全站 `258` 篇内容页 100% 达标（`reports/content-repair-queue.json` 为空队列 `[]`）：
  - 源 Markdown 有效正文纯汉字合计：**`1,033,511` 字**（光速云旗舰评测 **`12,797` 字**）；
  - 构建渲染 `<main>` 区域纯汉字合计：**`1,183,125` 字**（较源文本零渲染丢失，`diff >= 0`）；
  - 所有 258 页 `<main>` 纯汉字均跨过 `2,000+`（包括更新 `/changelog/` 补充 V5.0 发布条目的正文扩充及 `/academy/unstable-connection/` 补充的排障对比表）。
- **GEO 结构特征**：除首页为观测塔总览面板外，全站内页具备 `Answer-First` 结论块、`<table>` 对比数据（覆盖 256+ 页）及 100% 匹配的 `<details>/<summary>` 结构化 FAQ。
- **Pagefind 站内搜索**：索引 **`258` 页 / `15,633` 词**；在 [usePagefind.ts](../docs/.vitepress/theme/composables/usePagefind.ts) 修复了中文长复合词 WASM 偶发 `unreachable` 边界，10 个必测关键词在 Chrome E2E 中 100% 返回结果。

---

## 【内链】站内图连通性、出站合规与 DOM 净化
- **全站联通度**：经 `scripts/audit-prelaunch-seo.mjs` 基于真实渲染 `<a href="/...">` 执行全图 BFS：全站 `258` 个非 404 路由 **孤立页（Orphans）= `0`**、低入度页（In-degree=0）= **`0`**、从首页 `/` 出发的最大点击深度 **`maxClickDepthFromHome = 2`**。
- **唯一内链与死链**：`259` 个 HTML 文件中 `258` 条唯一站内链接 **0 死链**，所有 `24` 份原始截图与 WebP 预览图资源 **100% 完整且带非空 `alt`**，私有/工程/报告目录（含 `reports/`、`engineering/`、`data/`、`scripts/`）**0 泄露**进 `dist/`。
- **出站链接与 DOM 合规**：关闭 `linkify` 自动链接干扰并显式修正推广外链后：
  - 嵌套 `<a>` 标签数：**`0`**（此前为 36）；
  - 畸形自动链接数：**`0`**（此前为 3）；
  - 缺失 `rel="nofollow sponsored"` 的推广/商业出站链接：**`0`**（全站 426 条外链 100% 审计通过）。

---

## 【构建】全量验证命令与产出产物清单
在最后一次编辑完成后执行：
- `NODE_OPTIONS="--max-old-space-size=4096" npm run verify` → **Exit Code `0`**（9 项子检查全过：`typecheck`、`audit:data`、`build`、`audit:content`、`audit:seo`、`audit:links`、`audit:evidence`、`audit:prelaunch`、`audit:browser`）。
- `npm run indexnow:dry-run` → **Exit Code `0`**（`mode: "dry-run"`，`totalCanonicalUrls: 258`，`batchCount: 3`，零外部网络请求）。
- **交付报告资产清单（`reports/`）**：
  - [prelaunch-seo-audit.md](./prelaunch-seo-audit.md)
  - [site-url-inventory.csv](./site-url-inventory.csv)
  - [prelaunch-seo-validation.json](./prelaunch-seo-validation.json)
  - [site-content-depth-audit.csv](./site-content-depth-audit.csv)
  - [content-repair-queue.json](./content-repair-queue.json)
  - [prelaunch-seo-progress.json](./prelaunch-seo-progress.json)
  - [search-platform-setup.md](./search-platform-setup.md)
  - [prelaunch-final-report.md](./prelaunch-final-report.md)（本报告）

---

## 【搜索平台】接入准备状态总览

| 平台 | 技术准备状态 | 验证开关 / 协议支持 | 外部提交状态 |
|---|---|---|---|
| **Google Search Console** | `local_ready` | `SITE_VERIFY_GOOGLE` env 钩子已部署，`/sitemap.xml` 就绪 | **未执行**（待公网部署后操作） |
| **Bing Webmaster Tools** | `local_ready` | `SITE_VERIFY_BING` + `scripts/submit-indexnow.mjs` 就绪 | **未执行**（待部署后验证并执行 IndexNow） |
| **百度搜索资源平台** | `local_ready` | `SITE_VERIFY_BAIDU` + 标准 Sitemap/Robots 放行就绪 | **未执行**（待部署后查验可用提交权限） |
| **神马 / UC / 夸克** | `local_ready` | `SITE_VERIFY_SHENMA` + `User-agent: * Allow: /` 放行就绪 | **未执行 / 平台功能待人工登录确认** |

---

## 【发布门槛】四重门禁与阻断分级判定
- **本地发布门槛结论**：**通过（LOCAL RELEASE GATE PASSED — `awaiting-deployment`）**
  - **S 级（严重阻断）**：`0` 项
  - **A 级（主要阻断）**：`0` 项
  - **B 级（次要提示）**：`0` 项
  - **Gate A（正文完整性与知识深度）**：`passed`
  - **Gate B（技术 SEO / GEO / AEO 与一致性）**：`passed`
  - **Gate C（内链连通、资源与多端可读性）**：`passed`
  - **Gate D（部署配置与搜索平台本地就绪）**：`local_ready`（需人工授权公网发布并完成线上验证）

---

## 【需要用户人工完成】上线与站长操作步骤清单
请按下列严格顺序执行公网发布（完整说明见 `reports/search-platform-setup.md` 与 `deployment/apache/DEPLOY.md`）：

1. **确认目标部署环境与构建（如需带站长验证码构建）**：
   - Apache 静态服务器：将本仓库构建输出的 `docs/.vitepress/dist/` 全量上传至目标站点根目录，并在服务器启用 `deployment/apache/jichangt.homes.conf`（`.htaccess` 已自动打包在 `dist/.htaccess`）。
   - Cloudflare Pages：连接仓库或直接上传 `docs/.vitepress/dist/`，`dist/_headers` 已内置，Build command 为 `npm run build`、Output directory 为 `docs/.vitepress/dist`、环境变量设 `NODE_VERSION=22`。
   - 若采用 Meta 标签验证平台所有权，构建前先注入真实 Token：
     ```bash
     SITE_VERIFY_GOOGLE="<Token>" SITE_VERIFY_BING="<Token>" SITE_VERIFY_BAIDU="<Token>" npm run verify
     ```
2. **线上 HTTP 与资源实机复验**（部署后第一时间执行）：
   ```bash
   curl -I https://jichangt.homes/
   curl -i https://jichangt.homes/robots.txt
   curl -I https://jichangt.homes/sitemap.xml
   curl -I https://jichangt.homes/non-existent-check-404/
   ```
   确认前 3 项返回 `200 OK`、不存在路径返回 `404 Not Found`、无 `X-Robots-Tag: noindex`、`http://` 与 `www` 均 301 跳转至 `https://jichangt.homes/`。
3. **搜索平台所有权验证与 Sitemap 提交**（见 `reports/search-platform-setup.md`）：
   - 登录 Google Search Console（`https://search.google.com/search-console`）完成域验证并提交 `https://jichangt.homes/sitemap.xml`；
   - 登录 Bing Webmaster Tools（`https://www.bing.com/webmasters`）完成验证并提交 Sitemap；按需生成并上传 IndexNow key 文件后先跑 `INDEXNOW_KEY="<Key>" npm run indexnow:dry-run` 再决定 `--execute`；
   - 登录百度搜索资源平台（`https://ziyuan.baidu.com/`）与神马站长平台完成域名验证并提交当期可用入口。
4. **后续增量运维与只读回归**：今后每次更新价格、评测或文章后，运行 `npm run verify` 确保全站零退化再推送发布。
