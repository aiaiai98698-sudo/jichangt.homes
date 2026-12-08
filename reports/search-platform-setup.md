# search-platform-setup — 搜索引擎平台验证、Sitemap 提交与 IndexNow 操作手册

> 重要边界声明：**截至本报告生成，所有外部站长平台操作均为“待用户人工执行（`awaiting-deployment`）”状态**。站点尚未部署至公网生产服务器，未修改 DNS/CDN，也未向任何搜索引擎发送真实外部提交请求。

---

## 一、环境变量验证钩子清单（零占位符设计）

`docs/.vitepress/config/seo.ts` 已在首页（`/`）`<head>` 预留了四家主流搜索平台的真实 Meta 验证渲染逻辑；**当且仅当对应环境变量非空时才输出 `<meta>` 标签，生产 HTML 中绝不写入任何假验证码占位符**。

| 平台名称 | 环境变量名称 | 生成 `<meta name=...>` 字段 | 当前构建状态 |
|---|---|---|---|
| **Google Search Console** | `SITE_VERIFY_GOOGLE` | `<meta name="google-site-verification" content="...">` | 未配置（等待真实 Token） |
| **Bing Webmaster Tools** | `SITE_VERIFY_BING` | `<meta name="msvalidate.01" content="...">` | 未配置（等待真实 Token） |
| **百度搜索资源平台** | `SITE_VERIFY_BAIDU` | `<meta name="baidu-site-verification" content="...">` | 未配置（等待真实 Token） |
| **神马站长平台** | `SITE_VERIFY_SHENMA` | `<meta name="shenma-site-verification" content="...">` | 未配置（以神马平台实际可用能力为准） |

### 使用方法（构建时注入）
若采用 HTML 标签（Meta Tag）方式验证所有权，可在生产构建前传入真实平台分配的验证码（或将平台提供的 TXT 记录直接配入域名 DNS、或将平台下载的验证 `.html` / `.txt` 放入 `docs/public/`）：

```bash
SITE_VERIFY_GOOGLE="<平台真实Token>" \
SITE_VERIFY_BING="<平台真实Token>" \
SITE_VERIFY_BAIDU="<平台真实Token>" \
npm run verify
```

---

## 二、各搜索平台分步接入与人工清单

> 前提：必须**先完成公网 HTTPS 部署**并确认 `curl -I https://jichangt.homes/`、`https://jichangt.homes/robots.txt`、`https://jichangt.homes/sitemap.xml` 均返回真实 `HTTP 200` 且非开发拦截页面后，再执行下列提交。

### 1. Google Search Console（GSC）
- **官方入口**：https://search.google.com/search-console
- **操作步骤**：
  1. 添加资源：优先选择 **域（Domain）资源** `jichangt.homes`（按向导将 Google 提供的 DNS TXT 记录添加至域名 DNS 解析）；若无法操作 DNS，可选“网址前缀” `https://jichangt.homes/` 配合 `SITE_VERIFY_GOOGLE` 重新构建上传。
  2. 完成所有权验证后，进入左侧 **站点地图（Sitemaps）**，填入 `sitemap.xml`（完整地址 `https://jichangt.homes/sitemap.xml`）并提交。
  3. 使用顶部 **网址检查（URL Inspection）** 抽检 `https://jichangt.homes/`、`https://jichangt.homes/reviews/guangsuyun/`、`https://jichangt.homes/evidence/`，确认“Google 是否已抓取 / 规范网址是否一致 / 页面渲染无阻塞”。
- **合规提示**：不要对博客/评测类文章调用 Indexing API 批量推送（Indexing API 仅面向 JobPosting / BroadcastEvent）；Google 不接入 IndexNow。

### 2. Bing Webmaster Tools & IndexNow
- **官方入口**：https://www.bing.com/webmasters
- **操作步骤**：
  1. 添加站点 `https://jichangt.homes/`（若 GSC 已验证且账号授权，也可选择从 GSC 导入，或使用 `SITE_VERIFY_BING` / DNS CNAME 验证）。
  2. 在 **Sitemaps** 面板提交 `https://jichangt.homes/sitemap.xml`。
  3. **可选 IndexNow 增量通知**：
     - 首先生成一个 8–128 位字母数字/连字符随机 key（例如 `openssl rand -hex 16`）；
     - 将纯文本文件 `docs/public/<INDEXNOW_KEY>.txt`（内容仅为该 key 本身）随站构建部署至 `https://jichangt.homes/<INDEXNOW_KEY>.txt` 并确认返回 HTTP 200；
     - 本地先用环境变量执行只读预演：
       ```bash
       INDEXNOW_KEY="<真实Key>" npm run indexnow:dry-run
       ```
     - 确认公网 key 文件与网页已上线且 HTTP 200 可达后，方可执行真实提交（或使用 `--limit=N` 仅针对本次实际新增/变更 URL 推送，不重复全站轰炸）：
       ```bash
       INDEXNOW_KEY="<真实Key>" node scripts/submit-indexnow.mjs --execute
       ```

### 3. 百度搜索资源平台
- **官方入口**：https://ziyuan.baidu.com/
- **操作步骤**：
  1. 站点管理中添加 `https://jichangt.homes`（注意选择 HTTPS 协议头），按当前账号实际可用的验证方式（DNS TXT、文件验证或 `SITE_VERIFY_BAIDU` HTML Meta 标签）完成验证。
  2. 查看当前账号实际开放的 **资源提交** 权限（如普通收录 Sitemap 提交或手工提交入口，以账号当期实际权益为准，不假设一定开放配额）。
  3. 确保服务器防火墙/WAF 未误拦截 `Baiduspider` 真实 IP，并核查中国大陆网络连通性。

### 4. 神马站长平台 / UC / 夸克抓取兼容
- **技术兼容说明**：`dist/robots.txt` 使用通配符 `User-agent: * / Allow: /`，默认放行 `YisouSpider` 及通用合规爬虫，并且已在 `docs/.vitepress/config/seo.ts` 预留 `SITE_VERIFY_SHENMA` 钩子。
- **人工待核实项**：神马及 UC/夸克当前的站点验证入口、Sitemap 提交配额与真实收录门槛需以登录神马站长平台后当期页面实际功能为准；在未登录核实前标记为 `pending_platform_verification`，不编造平台链接或提交额度。
