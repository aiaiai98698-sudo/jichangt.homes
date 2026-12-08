# Preventive_SEO_Audit_Report — 机场塔（jichangt.homes）高级预防性 SEO 与 GEO 全站诊断报告

> **审计性质**：只读全站深度诊断报告（**未修改任何站内源代码、构建脚本或文档内容**）。  
> **审计视角**：搜索引擎爬虫工程、反站群与外链风控算法、E-E-A-T 与 GEO（生成式引擎）可抽取性。  
> **审计基线与对象**：
> - 静态渲染产物：`docs/.vitepress/dist/`（共 `259` 个 HTML 文件、`788` 个 `.html`/`.js`/`.css` 构建资产）
> - 本地实机 HTTP 响应头验证：`http://localhost:4175/` 与 404 探测路径
> - 站点配置与 Apache 部署规则：`data/site-config.json`、`scripts/build-postprocess.mjs`、`deployment/apache/.htaccess`、`deployment/apache/jichangt.homes.conf`
> - 审计时间：`2026-12-08`

---

## 一、 核心健康评分表（0–100 分）

| 审计维度 | 权重占比 | 得分 | 加权得分 | 核心诊断说明 |
| :--- | :---: | :---: | :---: | :--- |
| **索引与抓取机制** | 25% | 76 | 19.00 | 258 页规范 Canonical 与 SSR 正文 100% 健全、`404` 真实返回且带 `noindex`；主要失分在于 `indexable: false` 开发期状态导致 `robots.txt` 全站屏蔽且 `sitemap.xml` 收录了 257 条 `noindex` 页面，另有 `/evidence/` 被构建脚本误排除出 Sitemap。 |
| **站群风控与合规** | 25% | 74 | 18.50 | 全站零第三方统计/广告追踪代码、零路径/旧站域名泄漏、独立建筑科技视觉指纹；但存在 **5 处商业推广外链漏标 `rel="nofollow sponsored noopener"`（仅输出 `rel="noreferrer"`）** 及 3 处自动链接截断畸形 URL（属外链合规红线）。 |
| **内容深度与 GEO** | 20% | 95 | 19.00 | 全站 258 个内容页仅 1 页渲染纯汉字略低于 2,000（`/changelog/` 为 `1,992` 字），Answer-First 结论、对比 `<table>`、`<details>/<summary>` 结构化 FAQ 覆盖极高，H2 模板指纹相似度处于健康区间；3 页缺 `<table>`、28 页存在双层嵌套 `<a>` 标签影响 DOM 规范性。 |
| **E-E-A-T 与信任** | 15% | 98 | 14.70 | 24 张只读原始截图可追溯、明确标注测试批次与样本局限、零虚假星级评分、禁止绝对化营销承诺，并配有完整的编辑规范、利益披露、评测方法论与联系纠错信任页面；唯独未设置商业合作外链的全量强制审计关卡。 |
| **Schema 与 SERP** | 15% | 92 | 13.80 | 全站 258 页零 JSON-LD 语法错误、零隐藏 Schema 欺骗（正文可见 FAQ 与 `FAQPage` 100% 匹配）、标题与描述全站 **0 重复**、OG 标签 100% 覆盖；主要扣分点为 18 页 Title/Description 超长或过短，以及 `Organization.logo` 指向 `.svg` 而非 PNG/WebP 栅格图。 |
| **综合总分** | **100%** | — | **85.00** | 整体基础架构与内容资产极扎实，但在**外链 `nofollow sponsored` 闭环、HTML 嵌套 `<a>` 清洗、与 Sitemap/上线切换一致性**上存在必须在公开发布前解决的 P0/P1 隐患。 |

---

## 二、 分维度全量诊断明细（依据实证与 PASS 标记）

### 模块 A：爬虫抓取与索引预算审计（Crawl & Index）

| 检查项目 | 状态 | 实证与检查结果 |
|---|---|---|
| 1. `robots.txt` 资源放行 | ⚠️ 需注意 | 当前 `dist/robots.txt` 内容为开发保护模式：`User-agent: *` + `Disallow: /`（另有注释掉的上线模板 `# Allow: /` + `# Sitemap: https://jichangt.homes/sitemap.xml`）。开发阶段未错误屏蔽某单一 JS/CSS，但处于全站禁止抓取状态，公开上线前必须切换。 |
| 2. XML Sitemap 纯净度 | ⚠️ 异常 | `dist/sitemap.xml` 共收录 `257` 条 URL，均符合 `https://jichangt.homes/.../` 规范尾斜杠且排除 `404.html`（0 条非尾斜杠、0 条 404）。**但存在两项问题**：① 全量 `257` 条 URL 对应的 HTML 页面目前均带有 `noindex` 元标签；② 核心栏目汇总页 `https://jichangt.homes/evidence/` 被 `scripts/build-postprocess.mjs` 逻辑误排除（应有 258 个非 404 页面，实际 Sitemap 仅 257 条）。 |
| 3. Canonical 规范化矩阵 | **PASS** | 全站 `258` 个非 404 HTML 页面 **100% 具备精确指向自身规范绝对地址的 `<link rel="canonical" href="https://jichangt.homes/...">`**（缺失 `0`，指向首页/测试域/HTTP 错位 `0`）；`404.html` 正确设置了 `noindex` 且未输出错误 Canonical。 |
| 4. 协议/大小写/尾斜杠收敛 | ⚠️ 轻微优化 | `deployment/apache/jichangt.homes.conf` 已规范配置 `HTTP:80 -> HTTPS`、`www -> 裸域` 301 重定向，以及 `deployment/apache/.htaccess` 配置目录尾斜杠 301 跳转。但 `.htaccess` 当前未配置独立 `HTTP -> HTTPS` 兜底且未自动复制到 `docs/.vitepress/dist/.htaccess`。 |
| 5. SSR 渲染与核心 DOM | **PASS** | VitePress SSG 静态预渲染完整正文：全站 `<main>` 剥离标签后的最短可见文本为 `contact/index.html`（`3,361` 字符），`< 500` 字符页面数为 `0`，爬虫无需执行客户端 JS 即可读取全部主体文章与结构化表格。 |
| 6. 空 `<a>` 与 JS 导航 | **PASS** | 全站 259 个 HTML 文件中空 `href` / `href="#"` 链接数为 `0`，`javascript:` 伪协议导航为 `0`。 |
| 7. HTML 链接DOM合规性 | ⚠️ 异常 | 检出 **28 个文件共 36 处非标准嵌套 `<a><a ...></a></a>` 标签**（触发 Vue Hydration DOM 规范警告）。 |
| 8. Soft 404 与死链检查 | **PASS** | 实测 `curl -sI http://localhost:4175/` 返回 `HTTP/1.1 200 OK`，`curl -sI http://localhost:4175/this-page-does-not-exist-audit/` 返回真实 `HTTP/1.1 404 Not Found`；全站无正文为空的 200 页面；站内 258 条唯一内链 **0 死链**。 |

---

### 模块 B：站群风控与架构隔离审计（Risk Control）

| 检查项目 | 状态 | 实证与检查结果 |
|---|---|---|
| 1. 代码与模板指纹隔离 | **PASS** | 采用原创建筑科技极简白（Signal Tower `#FAFAF7` / `#17232D` / `#D98B36`）自定义 VitePress 主题与原创信号塔 SVG 视觉组件，未复用其他站点模板样式，页面布局骨架按栏目显著区分；仅 HTML 头部保留 `<meta name="generator" content="VitePress v1.6.3">` 默认生成器标识（可按需剔除）。 |
| 2. 统计与广告代码隔离 | **PASS** | 对 `docs/.vitepress/dist/` 全量 `788` 个 HTML/JS/CSS 资产执行扫描：Google Analytics / GTM（`0`）、百度统计（`0`）、Google AdSense（`0`）、Clarity/Umami/Plausible/Cloudflare Insights（`0`）。 |
| 3. 商业推广外链合规 | 🚨 **CRITICAL** | 全站共 `441` 条外部出站链接，其中 `BrandOfferCard`、推荐表与主体正文大多合规携带 `rel="nofollow sponsored noopener"` 或 `rel="nofollow noopener"`；**但实测检出 5 处商业推广/品牌引流链接漏加 `nofollow` 与 `sponsored`（仅输出 VitePress 默认 `rel="noreferrer"`）**，另有 `11` 处技术参考外链仅带 `rel="noreferrer"`（部分因 `linkify` 截断成畸形 URL）。 |
| 4. 基础设施与敏感路径泄露 | **PASS** | 全量 `788` 个文件扫描本机绝对路径（`/Users/...`、`/home/...`、`C:\Users`）：**`0` 条命中**；扫描其他旧项目域名：`0` 条命中；扫描 `localhost:` 泄露：`0` 条命中。检出的 66 处 `127.0.0.1` 与 `192.168.1.1` 均为网络学院客户端排查与软路由配置教程中的标准回环/网关示例 IP，属于正常科普文本，无内网资产暴露风险。 |

---

### 模块 C：内容质量与语义权威审计（E-E-A-T & GEO）

| 检查项目 | 状态 | 实证与检查结果 |
|---|---|---|
| 1. 正文内容厚度 | ⚠️ 轻微提示 | 全部 `258` 个非 404 页面按渲染 `<main>` 统计：仅 **`changelog/index.html`（`1,992` 纯汉字，总文本 `4,325` 字符）** 微低于 `2,000` 纯汉字门槛；其余 `257` 个页面全部 `≥ 2,000` 纯汉字（含 `guangsuyun` 旗舰评测 `12,797` 纯汉字，全站合计超百万汉字）。 |
| 2. 模板指纹与内容同质度 | **PASS** | 对高度同构风险最高的 4 大栏目执行精确 `H2` 集合两两 Jaccard 相似度审计：`reviews/`（33 页）平均相似度 **`0.086`**（`≥0.7` 对数为 `0/528`）；`clients/`（30 页）平均 **`0.097`**（`0/435`）；`offers/`（13 页）平均 **`0.273`**（`0/78`）；`brands/`（33 页）平均 **`0.132`**（仅 `4/528` 对达到 `≥0.7`）。全站 **`0` 处占位符文本**（`TODO`/`TBD`/`Lorem ipsum`），未呈现内容农场（Content Farm）模板指纹特征。 |
| 3. GEO Answer-First 与实体消歧 | **PASS** | 除首页采用观测塔首屏导览架构外，其余 `257` 个内容内页顶部全部具备显式 `Answer-First`（直接回答/核心结论/透明披露/评测核心）摘要块；全站 `0` 个页面在首屏 1000 字符内出现高密度代词歧义（`它`/`这家`/`该机场` `≥6` 次）。 |
| 4. 机器友好结构（表格与 FAQ） | ⚠️ 轻微提示 | 全站 `258` 页中 **100%（`258/258`）包含 `<details>/<summary>` 结构化组件**；仅 `3` 个非表格导向页面无 `<table>`（`academy/unstable-connection/index.html`、`privacy/index.html`、`sitemap/index.html`）。 |
| 5. 数据溯源、评分真实性与信任体系 | **PASS** | 全部价格与测试数据均明确区隔 2026-07-18/19、2026-08-11、2026-08-19 与 2026-10-19 四批次时间窗与局限，保留 `0.00B`、KB 级慢速与送中异常；全库搜索主观五星评分：检出的 4 处 `AggregateRating` 字样全部为编辑准则/披露声明中的**负面禁用说明**（`0` 处虚假评分）；配备完整的 `/about/`、`/editorial-policy/`、`/disclosure/`、`/methodology/`、`/evidence/`、`/privacy/`、`/terms/`、`/contact/`。 |

---

### 模块 D：结构化数据与社交展现审计（Schema & SERP）

| 检查项目 | 状态 | 实证与检查结果 |
|---|---|---|
| 1. JSON-LD 语法与 Hidden Schema 校验 | **PASS** | 全站 `258` 页 JSON-LD（`Organization`、`WebSite`、`BreadcrumbList`、`Article`/`TechArticle`、`CollectionPage`、`Dataset`、`WebApplication`、`ContactPage`、`FAQPage`）**0 条 JSON 解析错误**；`Article`/`TechArticle` `headline` 与正文 `<h1>`/`<title>` **0 处不一致**；所有包含 `FAQPage` Schema 的页面，其问题 **100% 匹配页面用户可见的 `<summary>` 文本（`0` 处 Hidden Schema 欺骗）**。首页 `index.html` 的 2 个 `<details>` 为可折叠数据表（非 FAQ），未误输出 `FAQPage` Schema（正确）。 |
| 2. 唯一性、Open Graph 与图片 `alt` | **PASS** | 全站 `258` 个非 404 页面 **`<title>` 重复 `0`、`<meta name="description">` 重复 `0`**；Open Graph 核心字段（`og:title`、`og:description`、`og:image`、`og:url`）与 `twitter:card` **100% 完整**；`<img>` 标签缺失非空 `alt` 为 `0`。 |
| 3. SERP 长度、关键词频率与 Logo 格式 | ⚠️ 优化机会 | 检出 6 页 `title > 60` 字符、9 页 `description > 160` 字符、3 页 `description < 50` 字符；5 页 `<title>` 含 3 次“机场”（属正常语义词组，未达堆砌），5 页 `<title>` 存在半角 `/` 与全角 `：` 混排（如 `21:40/21:47` 时间写法）；`Organization.logo` 指向 `mark.svg`。 |

---

## 三、 漏洞与降权风险清单

### 🚨 P0（致命红线 — 发布前必须立即修复）

#### P0-1：5 处商业推广与品牌官网外链漏标 `rel="nofollow sponsored noopener"`（`CRITICAL`）
- **具体位置与实证**：在编译后的 HTML 中，以下出站商业推广链接均采用纯 Markdown 链接写法 `[...](...)`，被渲染为仅带 `rel="noreferrer"`，**缺失 `nofollow` 与 `sponsored` 属性**：
  1. `/reviews/kuaili/`（对应 HTML：`reviews/kuaili/index.html`）：`<a href="https://work.kuailicloud.cc/#/?code=AiqyM8oG" target="_blank" rel="noreferrer">快狸官网入口</a>`
  2. `/brands/kuaili/`（对应 HTML：`brands/kuaili/index.html`）：`https://work.kuailicloud.cc/#/?code=AiqyM8oG`（仅 `rel="noreferrer"`）
  3. `/brands/huanqiuti/`（对应 HTML：`brands/huanqiuti/index.html`，共 **2 处**）：`https://qwerty.huanqiutiaff.com/?code=9I4KRNPH`（仅 `rel="noreferrer"`）
  4. `/brands/tiziyun/`（对应 HTML：`brands/tiziyun/index.html`）：`https://tiziyun3.ladderaff.com/#/?code=7EmnpHs0`（仅 `rel="noreferrer"`）
- **影响机制**：直接违反 Google《Spam Policies for Google Web Search》中关于“付费/联盟推广链接必须使用 `rel="sponsored"` 或 `rel="nofollow"` 声明”的红线政策。若带着携带推广码（`?code=...`）的 DoFollow 链接上线，极易触发商业导流站点权重传递（Link Scheme）人工审查或算法降权。
- **修复建议**：将上述 5 处出站商业链接全部改为显式 `<a href="..." target="_blank" rel="nofollow sponsored noopener">...</a>`（或保留纯文本 `<code>...</code>` 展示原始 URL 而不触发可点击链接），并在 `scripts/audit-seo.mjs` 中新增全站外链 `rel` 属性强制校验规则，凡携带推广域名/`code=` 却缺失 `nofollow` 或 `sponsored` 一律构建失败。

#### P0-2：开发期 `robots.txt` + 全站 `noindex` 与 `sitemap.xml` 257 条 URL 并存的索引指令矛盾（上线切换红线）
- **具体位置与实证**：
  - `docs/.vitepress/dist/robots.txt` 全量输出 `User-agent: *` + `Disallow: /`；
  - 全部 `259` 个 HTML 文件 `<head>` 输出 `<meta name="robots" content="noindex, nofollow">`；
  - 同期的 `docs/.vitepress/dist/sitemap.xml` 仍列出了 `257` 个被标为 `noindex` 的规范 URL。
- **影响机制**：当爬虫因 `Disallow: /` 无法抓取页面，或抓取后同时遇到 `noindex` 与 `sitemap.xml` 强推收录时，会导致 Search Console 大量报错“已提交的网址标记为 noindex”并严重浪费索引预算、延迟收录恢复期。
- **修复建议**：目前因 `data/site-config.json` 处于合法开发拦截态（`indexable: false`），尚未实际发布；但在正式上线前**必须作为原子发布开关执行**：① 当 `indexable === false` 时建议 `build-postprocess.mjs` 暂不生成公开 URL 到 `sitemap.xml`（或输出空 urlset）；② 获得上线授权并将 `indexable` 改为 `true` 后，重新完整执行 `npm run build` 同步释放 `robots.txt`（`Allow: /` + `Sitemap:`）与移除 `noindex` 元标签。

---

### ⚠️ P1（高危隐患 — 本周内修复）

#### P1-1：`scripts/build-postprocess.mjs` 误将 `/evidence/` 栏目主页排除在 Sitemap 之外
- **具体位置与实证**：
  - `scripts/build-postprocess.mjs` 文件目录遍历过滤逻辑中写了 `if (e.name === 'assets' || e.name === 'pagefind' || e.name === 'evidence') continue;`；
  - 直接导致有效栏目页 `docs/.vitepress/dist/evidence/index.html`（对应 `https://jichangt.homes/evidence/`）**被整个跳过，未进入 `dist/sitemap.xml`**（258 个非 404 页面仅有 257 条进入 Sitemap）。
- **影响机制**：全站唯一的高权威原始证据汇总中心（24 份截图与哈希台账目录页）失去 XML Sitemap 主动推送入口，削弱内部权威传递与快速索引。
- **修复建议**：修正目录过滤条件，仅跳过 `evidence/originals` 与 `evidence/previews`（以及 `.pf_*` 等静态资源目录），保留 `/evidence/index.html` 生成 `https://jichangt.homes/evidence/` 进入 `sitemap.xml`。

#### P1-2：28 个页面存在 36 处非法 HTML5 双层嵌套 `<a><a ...></a></a>` 标签
- **具体位置与实证**：在渲染后的 HTML 中共检出 `36` 处嵌套锚点（覆盖 `about/index.html`、`contact/index.html`、`disclosure/index.html`、`privacy/index.html` 及 24 个 `clients/*/` 页面），例如：
  - `about/index.html`：`<a href="https://t.me/XXFF555333" target="_blank" rel="nofollow noopener"><a href="https://t.me/XXFF555333" target="_blank" rel="noreferrer">https://t.me/XXFF555333</a></a>`
  - `clients/clash-meta-for-android/index.html`：`<a href="https://github.com/MetaCubeX/ClashMetaForAndroid" ...><a href="https://github.com/MetaCubeX/ClashMetaForAndroid" ...>...</a></a>`
- **影响机制**：原因在于 Markdown 源码里手写了 `<a href="https://...">https://...</a>`，内部的纯文本 URL 再次触发了 Markdown-it 的 `linkify: true` 自动转链插件生成第二层 `<a>`。这违反 HTML5 内容模型（交互式元素禁止嵌套），导致浏览器 DOM 强制纠错拆树、产生 Vue 客户端水合（Hydration）警告，并干扰爬虫及 LLM 对出站链接和锚文本的提取。
- **修复建议**：将上述 28 个源码文件中的原生 HTML `<a ...>https://...</a>` 的内层显示文本改为去协议展示（如 `github.com/MetaCubeX/ClashMetaForAndroid`、`t.me/XXFF555333`）或直接包裹 `<code>`；并在 `scripts/audit-seo.mjs` 中增加正则检查禁止任何页面出现嵌套 `<a` 标签。

#### P1-3：3 处 `linkify` 误解析畸形外链及 11 处未标注 `nofollow` 的外链
- **具体位置与实证**：
  1. **畸形死链/无效域（3 处）**：
     - `brands/kuaili/index.html` 与 `offers/index.html` 出现 `<a href="https://https" target="_blank" rel="noreferrer">https://https</a>`（由于文档勘误讨论快狸重复协议头 `https://https://` 时处于普通文本，被 `linkify` 错误抓成 `https://https` 死链）；
     - `clients/v2raya/index.html` 出现 `<a href="http://xn--IP-g18c29nq86c:2017" ...>http://局域网IP:2017</a>`（中文示例地址被强制转为 Punycode 不可访问链接）。
  2. **裸 `noreferrer` 外链（11 处）**：包括 `academy/network-latency/index.html`（`gstatic.com`、`cp.cloudflare.com`）、`observatory/latency/index.html`（`chatgpt.com`、`youtube.com`）、`recommend/clash/index.html`（`dns.alidns.com`、`doh.pub`）、`clients/nekobox/index.html`（`dns.google`）等示例/域名引用被直接自动转成了无 `nofollow` 的可抓取外链。
- **影响机制**：无效主机名 `https://https` 与 `xn--IP-...:2017` 会导致外部死链检测报错并拉低爬虫质量评分；自动转换的示例 URL 会无谓分散出站权重。
- **修复建议**：在所有教程、勘误和配置说明中将 `https://https://`、`http://局域网IP:2017`、`https://dns.alidns.com/...` 等示例 URL 全部使用反引号 `` `...` `` 包裹（避免使用 `<code>...</code>` raw HTML 标签或裸文本导致 `linkify` 误触发），并在测试后于 `audit-links.mjs` 中禁止出现 `href="https://https"` 及 `xn--IP-` 模式。

---

### 🟡 P2（体验与增长优化 — 纳入下轮迭代）

#### P2-1：18 页 `<title>` 与 `meta description` 长度超出 SERP 最佳实践区间
- **具体位置与实证**：
  - **6 页 Title > 60 字符**（存在搜索结果截断风险）：`clients/linux/index.html`（78 字符）、`clients/windows/index.html`（76 字符）、`clients/ios/index.html`（73 字符）、`clients/android/index.html`（68 字符）、`clients/openwrt/index.html`（64 字符）、`routes/region-latency/index.html`（63 字符）。
  - **9 页 Description > 160 字符**（最大达 224 字符）：`clients/macos/`（224）、`clients/android/`（213）、`clients/ios/`（194）、`clients/openwrt/`（193）、`clients/windows/`（177）、`brands/yunjiexian/`（174）、`observatory/guangsuyun/`（169）、`brands/globalcloud/`（161）、`brands/lingdongyun/`（161）。
  - **3 页 Description < 50 字符**（摘要信息偏薄）：`terms/index.html`（39 字符）、`editorial-policy/index.html`（43 字符）、`privacy/index.html`（43 字符）。
- **影响机制**：Title 过长会稀释核心关键词权重并在桌面/移动端 SERP 被省略号截断；Description 过短导致搜索引擎自行从页眉/正文乱拼摘要。
- **修复建议**：将上述 6 个超长 Title 精炼至 `32–55` 个中文字符等价宽度，将 9 个超长 Description 控制在 `85–150` 字符、3 个过短站务页扩展至 `80–120` 字符。

#### P2-2：`Organization.logo` 使用 SVG 及保留 VitePress 默认 Generator 指纹
- **具体位置与实证**：`docs/.vitepress/dist/index.html` 等页面输出 `"logo":"https://jichangt.homes/brand/mark.svg"` 以及 `<meta name="generator" content="VitePress v1.6.3">`。
- **影响机制**：Google 官方《Organization Schema》规范要求 `logo` 为 `PNG`、`JPEG`、`WebP` 等栅格图像格式（不支持或常忽略 SVG 作为组织图标展示）；保留默认 `generator` 标签虽属正常技术栈信息，但在严格去指纹隔离策略下属于可消除的共性技术标记。
- **修复建议**：将 `docs/.vitepress/config/seo.ts` 中的 `Organization.logo` 指向已有的合规栅格图（或导出 `112×112` 以上尺寸的 `mark.png`）；构建后处理或 `head` 清理阶段可视需求剔除 `generator` 元标签。

#### P2-3：个别页面内容微调与品牌档案结构微差异化
- **具体位置与实证**：
  - `changelog/index.html` 正文纯汉字数为 `1,992` 字，距离 `2,000` 字行业均线仅差 `8` 字；
  - `academy/unstable-connection/index.html`、`privacy/index.html`、`sitemap/index.html` 这 `3` 页未包含 `<table>` 结构化对比表；
  - `brands/` 栏目的 `528` 组两两对比中存在 `4` 对页面的 H2 集合相似度 `≥ 0.7`。
- **影响机制**：GEO 大模型偏向直接抽取二维对比表格；`changelog` 仅差数十字即可全站 100% 跨过 `2,000` 字线。
- **修复建议**：在 `/changelog/` 补充后续迭代维度说明使纯汉字跨过 `2,100+`；在 `/academy/unstable-connection/` 补充“常见断连现象 → 排查命令 → 对应归因”结构化对照表；微调高度相似品牌档案的二级小节侧重命名。

#### P2-4：Apache `.htaccess` 缺少独立 HTTPS 跳转与构建产物自动分发
- **具体位置与实证**：`deployment/apache/.htaccess` 仅包含 `www -> apex` 与尾斜杠 301 规则，未写 `HTTPS` 兜底跳转，且实查 `docs/.vitepress/dist/.htaccess` 为 `false`（当前全靠主机级 `jichangt.homes.conf` 接管）。
- **影响机制**：若后续迁移至不允许编辑 `VirtualHost`、仅支持 `.htaccess` 的共享/托管 Apache 环境（或部署人员忘记手动拷贝 `.htaccess`），将出现 `http://` 与 `https://` 双版本并存风险。
- **修复建议**：在 `deployment/apache/.htaccess` 增补 `RewriteCond %{HTTPS} !=on` 301 跳转规则，并在 `docs/public/.htaccess` 或 `build-postprocess.mjs` 中自动同步输出 `.htaccess` 至 `dist/`。

---

## 四、 终极改造行动 SOP（Top 5 · 按投入产出比 ROI 排序）

| 优先级 | 行动项 | 具体执行动作 | 预期收益与消除风险 |
| :---: | :--- | :--- | :--- |
| **1** | **清理全站商业外链 `rel` 合规与误触发自动链接** | 将 `/reviews/kuaili/`、`/brands/kuaili/`、`/brands/huanqiuti/`、`/brands/tiziyun/` 的 5 处商业直链强制改为 `rel="nofollow sponsored noopener"`；将 `https://https://`、`http://局域网IP:2017` 及 11 处示例域名改为反引号代码块消除畸形链接与无属性外链；升级 `audit-seo.mjs` 拦截回归。 | 彻底消除 **P0-1 联盟/引流链接惩罚红线** 与 **P1-3 畸形外链**，ROI 最高，10 分钟内可完成。 |
| **2** | **消除 28 页 36 处双层嵌套 `<a>` 标签** | 统一排查 `about/`、`contact/`、`disclosure/`、`privacy/` 与 24 个 `clients/*/`，移除手写 `<a>` 标签内包含 `https://` 的裸网址（改作无协议域名展示或纯 Markdown 链接），消灭 Markdown-it `linkify` 二次嵌套。 | 消除 **P1-2 HTML5 非法 DOM 嵌套** 与 Vue 水合警告，提升爬虫及 AI 解析精度。 |
| **3** | **修复 `/evidence/` Sitemap 漏录与上线切换开关对齐** | 修改 `scripts/build-postprocess.mjs`，仅过滤 `evidence/originals` 与 `evidence/previews` 使 `https://jichangt.homes/evidence/` 正常进入 `sitemap.xml`；明确开发期（`indexable: false`）不清点放行或正式发布时原子切换 `indexable: true`。 | 修复 **P1-1 核心证据页失联** 与 **P0-2 索引规则冲突**，保证正式上线日零报错提交。 |
| **4** | **规范 18 页 Title/Description 长度与 `Organization.logo` 栅格化** | 精简 6 页过长 Title（≤60）与 9 页过长 Description（≤160），补厚 3 页过短站务 Description（≥80）；将 JSON-LD 中的 `Organization.logo` 从 `mark.svg` 换为 PNG 图标。 | 解决 **P2-1 SERP 截断与摘要缺失** 及 **P2-2 Google 品牌实体图标兼容问题**。 |
| **5** | **加固 Apache `.htaccess` 构建分发与补齐尾部 GEO 细节** | 在 `.htaccess` 增加独立 HTTPS 强制 301 并自动同步至 `dist/`；给 `/academy/unstable-connection/` 补充排障对比表并将 `/changelog/` 扩充至 `2,100+` 纯汉字。 | 实现 **258/258 全站页面渲染纯汉字 ≥ 2,000**、增强 GEO 表格抽取及 Apache 部署环境鲁棒性。 |
