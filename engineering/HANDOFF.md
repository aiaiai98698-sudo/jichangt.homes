# HANDOFF — 机场塔工程交接与上线前人工核实清单

## 1. 本地预览与验证命令
在项目根目录执行：
```bash
npx vitepress preview docs --port 4175
# 本地预览地址：http://localhost:4175/ （亦可使用 npm run preview 启动默认 4173 端口）
# 全站最新规模：258 篇内容页全部达标（渲染正文 1,183,125 纯汉字 / underTarget=0 / 258 Sitemap URLs）、Pagefind 15,633 词索引
```

## 2. 未经授权不自动上线声明
当前构建产物位于 `docs/.vitepress/dist/`，已完成上线前 SEO 基础设施 V5.0 初始化并切换为 `indexable: true` 就绪态（阶段：`awaiting-deployment`）。**本项目尚未部署至任何远程服务器，也未向 Google/Bing/百度/神马提交收录**。正式上线与站长验证请按 [reports/prelaunch-final-report.md](../reports/prelaunch-final-report.md)、[reports/search-platform-setup.md](../reports/search-platform-setup.md) 及 [deployment/apache/DEPLOY.md](../deployment/apache/DEPLOY.md) 执行。

## 3. 正式上线前建议人工复核清单（待核实项）
1. **证据状态 `review-required` 复核**：24 张实测截图当前均标为 `review-required`（含 `可信云` 8/11 截图底部完整日期核对，及光速云 5 张 MiaoKo 图无图内打印时间戳说明）。
2. **12 家缺完整套餐表品牌**：大佬云、极连云、速界、光年梯、宇宙云、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云目前仅含入门价/参考规格，后续如有官方价目表可补充至 `data/plans.json`。
3. **晚高峰连续观测计划**：当前多数品牌尚无跨越连续 7 日 20:00–23:00 CST 的配对实测样本，可按 `PERFORMANCE-METHODOLOGY.md` 逐步采录真实数据后解锁“高峰速度保留率”统计指标。
4. **多候选优惠码/推广链接核实**：隐形人（`yxr888` / `moon80`）、灵猫网络（`lmao888` / `lingmao`）、SOGO云（`SOGO10000` / `sss777`）、全球云（`qq88` / `qqy7777`）、Firefly 与云界线双入口可在下次与渠道核对后确定唯一有效版本。
