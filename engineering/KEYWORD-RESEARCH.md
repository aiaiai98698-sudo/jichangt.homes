# KEYWORD-RESEARCH — 中文搜索关键词与 SERP 研究综述

研究日期：2026-12-08  
研究工具：Google/Bing 公开搜索结果观察 + 候选词库扩展 + 意图聚类  
核心声明：本文件记录搜索意图、竞争页面类型、目标 URL 归属与内容缺口；**真实月度搜索量、KD 难度与实际排名未接入商业付费 API（如 Ahrefs/Semrush/GSC 历史数据），相关数值字段统一标注 `unverified`，绝不编造数字。**

## 1. 研究规模
- 首轮筛选核心候选关键词：215 组（已全部映射至 `research/keyword-research.csv`、`keyword-priority.csv`、`keyword-url-map.csv`）。
- GEO 自然语言问题库：60 组（已全部映射至 `research/geo-question-bank.json`）。

## 2. 核心发现与差异化内容缺口
通过分析现有中文搜索结果（`机场推荐`、`IEPL与IPLC区别`、`晚高峰测速`、`Clash Verge Rev` 等公开结果）：
1. **同质化严重**：多数竞争站点仅堆砌 5–10 家推广榜单与“测速满速截图”，缺少测试日期、测试后端、失败节点及三网运营商差异说明。
2. **机场塔差异化切入点**：
   - 以“网络观测塔 + 原始截图证据 + 历史冲突台账”填补“测速可信度”与“单次测速 vs 长期稳定性”高价值信息缺口；
   - 明确区分周期折合月价与一次性总流量成本，填补“隐性计费陷阱”科普缺口；
   - 对 24 款客户端提供核实后的官方 GitHub/App Store 来源与维护状态警示（如 Mihomo Party 维护状态提醒、NekoBox Google Play 假冒警告、OpenWrt Nikki 对 24.10+ 版本依赖）。

## 3. 防关键词内耗（Cannibalization）铁律
每个独立搜索意图只对应一个规范 Pillar/Subpage URL（详见 `research/keyword-cannibalization-report.md`）。同义词（如“机场推荐/靠谱机场推荐/好用梯子推荐”）统一汇聚到 `/recommend/` 主页面及清晰分节，绝不拆出重复页面。
