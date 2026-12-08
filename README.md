<div align="center">
  <img src="./docs/public/brand/mark.png" width="88" height="88" alt="机场塔 JichangT Logo" />
  <h1>机场塔 JichangT · Signal Tower</h1>
  <p><strong>站得更高，看得更清，选得更稳。</strong></p>
  <p>中文网络服务观测科技门户 · 品牌深度评测数据库 · 线路技术研究中心 · 消费决策工具台</p>

  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6.3-646CFF?style=flat-square&logo=vitepress&logoColor=white" alt="VitePress 1.6.3" />
    <img src="https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Pagefind-1.3-D98B36?style=flat-square" alt="Pagefind 1.3" />
    <img src="https://img.shields.io/badge/Content_Pages-258-17232D?style=flat-square" alt="258 Content Pages" />
    <img src="https://img.shields.io/badge/Indexable-true-16A34A?style=flat-square" alt="Indexable: true" />
    <img src="https://img.shields.io/badge/Deploy-Cloudflare_Pages_%7C_Apache-F38020?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages and Apache" />
  </p>

  <p>
    <a href="https://jichangt.homes/">官网域名</a> ·
    <a href="./reports/prelaunch-final-report.md">上线前验收总报告</a> ·
    <a href="./reports/search-platform-setup.md">站长平台与 IndexNow 手册</a> ·
    <a href="./deployment/apache/DEPLOY.md">Apache 部署指南</a>
  </p>
</div>

---

## 核心定位与设计哲学（Signal Tower）

**机场塔（JichangT · `https://jichangt.homes`）** 是面向中文用户的网络观测科技门户与消费决策平台，围绕原创建筑科技视觉系统 **Signal Tower（信号观测塔）**（简白 `#FAFAF7`、深空墨 `#17232D`、钢铁灰 `#30373E` 与琥珀橙 `#D98B36`）构建，摒弃同质化模板与夸大营销。

全站采用 **三大内容与数据支柱** 协同运行：
- **A. 知识科普与排错学院**：覆盖 35 篇网络工程与排错指南、六大操作系统指引与 24 款客户端官方渠道及维护状态档案。
- **B. 性能观测与只读证据库**：隔离保存四批次 24 张原始测速与解锁截图（原图 + 无裁切 WebP 预览 + SHA-256 校验）、85 条 2026-10-19 非晚高峰文字记录，以及清晰标注时间窗与异常边界的性能实验室。
- **C. 品牌数据库与客观决策台**：基于 `data/` 单一事实底座运行 33 家机场档案、13 家固定商业推荐顺序、100 条历史/冲突价格追踪与 10 个纯浏览器端交互决策工具（零后端上传，绝不虚构评分与绝对化保证）。

---

## 全站已核实规模与资产基线

| 资产维度 | 已核实数量与状态 | 核心来源与说明 |
|---|---|---|
| **公开 HTML 页面** | **259** 页（258 内容页 + `404.html`） | VitePress 1.6.3 SSG 静态渲染，最大点击深度 `2`，0 孤立页 |
| **分级纯汉字厚度** | 源正文 **1,033,511** 字 / 渲染 `<main>` **1,183,125** 字 | 258/258 页 100% 达标；光速云旗舰评测 `12,797` 字 |
| **结构化品牌与套餐** | **33** 家品牌 · **140** 条在档套餐 · **100** 条历史价格 | 固定 13 家商业顺位；4 家 `historical` 品牌严格隔离 |
| **原始证据资产** | **24** 份未改动原图 + 无裁切 WebP 预览 | 每份绑定 SHA-256 与测试批次/时间戳局限说明 |
| **客户端核查档案** | **24** 款主流客户端 · **6** 大平台 | 明确标注 `active` / `watch_maintenance` / `limited_maintenance` |
| **全站交互工具** | **10** 个本地计算与交叉查询工具 | 含预算、流量、单位成本、四品牌对比、兼容与证据检索 |
| **SEO / 搜索与索引** | **258** 条 Sitemap URL · **15,633** Pagefind 分词 | 0 嵌套 `<a>`、商业外链 100% `nofollow sponsored`、0 虚假评分 |

---

## 仓库目录结构

```text
.
├── data/                  # 单一事实来源 JSON 数据底座（33 品牌 / 140 套餐 / 24 证据 / 24 客户端）
├── docs/                  # VitePress 站点源码、Markdown 内容矩阵、自定义 Signal Tower 主题
│   ├── .vitepress/        # VitePress 配置、SEO/Schema 生成器、UI 组件、10 个观测图表与 10 大工具
│   └── public/            # 静态品牌 SVG/PNG、只读原始证据与预览、_headers、.htaccess
├── scripts/               # 构建后处理、证据校验、内容/SEO/内链/上线前 V5.0 审计与 IndexNow 脚本
├── tests/e2e/             # Playwright 多视口（375–1440px）、Pagefind 检索与工具边界端到端测试
├── deployment/apache/     # Apache VirtualHost 配置、.htaccess 与 DEPLOY.md 部署指南
├── reports/               # 机器可读 CSV/JSON 与人类可读 V5.0 验收/站长接入报告（不进入 dist）
├── engineering/           # 工程架构、方法论、数据审计、QA 与路线图文档（不进入 dist）
└── research/              # 关键词矩阵、GEO 问答库、实体关系与内链图谱（不进入 dist）
```

---

## 本地运行、校验与 IndexNow 工具

> 环境要求：**Node.js >= 20**（推荐 Node 22 / 24 LTS）与 `npm`。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新开发模式
npm run dev

# 3. 执行全站构建（生成 dist/、sitemap.xml、rss.xml、robots.txt、_headers、.htaccess 与 Pagefind 索引）
npm run build

# 4. 本地预览静态产物（含 Pagefind 搜索与真实 404 测试）
npm run preview

# 5. 运行全量 9 道自动化发布门禁（TypeScript + 数据 + 构建 + 内容 + SEO + 内链 + 证据 + 上线前 V5.0 + Playwright E2E）
npm run verify

# 6. IndexNow 只读预演（不发送外部网络请求）
npm run indexnow:dry-run
```

---

## 部署指南与搜索平台验证

### 方案 A：Cloudflare Pages（推荐免运维静态托管）
- **Build command**：`npm run build`
- **Build output directory**：`docs/.vitepress/dist`
- **Environment variables**：`NODE_VERSION=22`
- 安全与缓存响应头已通过 [docs/public/_headers](./docs/public/_headers) 自动随构建分发至 `dist/_headers`（含 `/robots.txt`、`sitemap.xml` 与静态资源缓存策略，绝不输出 `X-Robots-Tag: noindex`）。

### 方案 B：Apache HTTP Server 2.4
- 构建产物自动包含根目录规则文件 `docs/.vitepress/dist/.htaccess`（同步自 [deployment/apache/.htaccess](./deployment/apache/.htaccess)），配置 `HTTP -> HTTPS`、`www -> jichangt.homes` 301 重定向、真实 `ErrorDocument 404 /404.html` 及压缩/缓存头。
- 完整虚拟主机配置与 TLS 部署步骤见 [deployment/apache/DEPLOY.md](./deployment/apache/DEPLOY.md) 与 [deployment/apache/jichangt.homes.conf](./deployment/apache/jichangt.homes.conf)。

### 搜索平台所有权验证（零占位符环境变量钩子）
[seo.ts](./docs/.vitepress/config/seo.ts) 仅在对应环境变量非空时向首页 `<head>` 注入验证 `<meta>` 标签，生产 HTML 中绝不写入假 Token：

```bash
SITE_VERIFY_GOOGLE="<Google_Token>" \
SITE_VERIFY_BING="<Bing_Token>" \
SITE_VERIFY_BAIDU="<Baidu_Token>" \
SITE_VERIFY_SHENMA="<Shenma_Token>" \
npm run verify
```

---

## 编辑独立性与联络披露

- 本站全部商业推荐位与推广外链严格遵守利益披露规范，展示顺位不代表客观测速或稳定性排名。
- 站方公共联络与数据纠错 Telegram：`@XXFF555333`（非本站收录任何机场品牌的官方客服）。
- 如发现价格过期、优惠码失效或测试资料边界问题，欢迎查阅 [编辑原则与纠错机制](https://jichangt.homes/editorial-policy/) 并通过联络渠道反馈核实。
