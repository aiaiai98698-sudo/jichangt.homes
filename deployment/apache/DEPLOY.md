# Apache 静态部署与上线切换指南（jichangt.homes）

> **重要状态说明**：本项目目前处于**本地开发、构建与测试阶段**，`data/site-config.json` 中 `"indexable": false`，因此输出产物默认带有 `<meta name="robots" content="noindex, nofollow">` 与保护性 `robots.txt`。**未经项目负责人明确授权，严禁自动部署至公网服务器或向搜索引擎提交收录。**

## 1. 静态构建产物目录
- 本地打包输出目录：`docs/.vitepress/dist/`
- 内含全部静态 HTML、Pagefind 中文索引分片（`pagefind/`）、`sitemap.xml`、`rss.xml`、`robots.txt`、`404.html`、品牌矢量资源（`brand/`）及证据图预览与原图（`evidence/`）。
- 工程内部文件（`engineering/`、`research/`、`reference/`、`scripts/`、`tests/`、`deployment/`、`data/` 原始 JSON）**不部署到 Web 根目录**。

## 2. 经用户授权后切换正式上线（indexable: true）流程
1. 修改 `data/site-config.json`：将 `"indexable": false` 改为 `"indexable": true`。
2. 重新执行完整构建与验收：
   ```bash
   export PATH="$HOME/.local/bin:$PATH"
   npm run build
   npm run audit:seo
   ```
3. 核对 `docs/.vitepress/dist/robots.txt` 已自动切换为：
   ```txt
   User-agent: *
   Allow: /

   Sitemap: https://jichangt.homes/sitemap.xml
   ```
4. 核对正式页面 `<meta name="robots" content="index, follow">`。

## 3. Apache 服务器部署、备份与回滚步骤
1. **备份当前线上目录**：
   ```bash
   sudo cp -a /var/www/jichangt.homes/dist /var/www/jichangt.homes/dist.bak.$(date +%Y%m%d%H%M)
   ```
2. **同步新构建产物**（使用临时目录原子切换或 `rsync --delete`）：
   ```bash
   rsync -avz --delete docs/.vitepress/dist/ user@server:/var/www/jichangt.homes/dist/
   ```
3. **配置 VirtualHost**：将 `deployment/apache/jichangt.homes.conf` 放至 `/etc/apache2/sites-available/`，启用 `ssl`、`rewrite`、`headers`、`expires`、`deflate` 模块，执行 `sudo apache2ctl configtest && sudo systemctl reload apache2`。
4. **回滚流程**：若上线后发现异常，立刻恢复备份目录并重载 Apache：
   ```bash
   sudo rm -rf /var/www/jichangt.homes/dist && sudo mv /var/www/jichangt.homes/dist.bak.YYYYMMDDHHMM /var/www/jichangt.homes/dist && sudo systemctl reload apache2
   ```

## 4. Google Search Console、Bing Webmaster Tools 与 IndexNow 说明
- **Google Search Console**：建议采用 DNS TXT 记录验证域资源 `jichangt.homes`，上线并放行索引后提交 `https://jichangt.homes/sitemap.xml`。
- **Bing Webmaster Tools**：支持从 GSC 同步或 DNS/HTML 验证，提交 `https://jichangt.homes/sitemap.xml`。
- **IndexNow 适用范围提示**：IndexNow 仅适用于支持该协议的搜索引擎（如 Bing、Yandex、Naver 等），**Google 目前不接入 IndexNow 协议**，不可将 IndexNow 描述为向 Google 提交索引的工具。
