---
title: 全站数据与内容更新记录（Changelog）｜机场塔
shortTitle: 更新记录
description: 记录机场塔 JichangT 的真实架构上线、数据审计修正、原始证据接入及内容版本迭代历史（绝不虚构自动刷新日期）。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: Article
faqs:
  - q: 机场塔为什么没有每天自动更新的“今日最新推荐”时间戳？
    a: 机场塔将日期真实性视为编辑底线。许多推广站会通过构建脚本每天凌晨自动把全站日期改成当天，以此制造虚假新鲜度。本站严格禁止这种行为：只有在底层结构化数据（data/*.json）、原始证据图片或评测正文经过真实人工核验修订后，才会更新对应页面及本更新日志的日期。
  - q: 2026-12-08 v1.0.0 首版上线包含了哪些核心数据底座与验证资产？
    a: v1.0.0 完成了 Signal Tower 五层观测架构建设，具体落库资产包括：33 家品牌档案与 33 篇独立评测（29 家活跃档案、4 家 historical 历史归档）、140 条在售套餐、100 条历史/冲突价格、4 批次共 24 张未改动原始截图与 85 条 10/19 非晚高峰文字记录、6 大平台 24 款客户端核查、35 篇网络学院指南、10 个本地研究工具以及 10 条风控审计台账。
  - q: 为什么在 v1.0.0 更新记录里特别提到“剔除参考样式示例数字”与“修正快狸双 https 前缀”？
    a: 因为在首次全库工程审计中，编辑部严格依照 source-registry.json 对输入源进行了清洗隔离：将《机场品牌图表样式.txt》（含飞猫云旧图表样式）定性为 design_reference_only 并剔除出计算与实测库；同时在核对推广链接清单时发现了快狸注册链接存在重复 https:// 前缀的笔误，在不改变其推广码 AiqyM8oG 的前提下予以修正并登记为 evt-010。
  - q: 后续版本更新会如何区分小修勘误和重大数据批次接入？
    a: 本站采用语义化版本规则记录迭代：修订单条价格、修正优惠码或澄清单个页面文案错漏计为修订版（Patch，如 v1.0.1）；新增或复核整批原始截图、完成缺失完整价目表品牌的补全或更新客户端维护状态计为次版本（Minor，如 v1.1.0）；站点架构升级或数据模型重大重构计为主版本（Major）。
  - q: 为什么目前 site-config.json 中的 indexable 处于 false 状态？后续何时会变更？
    a: "indexable: false 是开发与全库质量验收期的防误收录安全阀，确保站点在完成所有链接检查、SEO 结构化数据校验、CJK 内容厚度检查与证据哈希核验并正式对外发布之前，不会被搜索引擎索引到未完成状态。正式发布切换状态时，将同步在本更新日志记录对应版本变更。"
---

# 全站数据与内容更新记录（Changelog）

> <strong>日期真实性承诺（Answer-First）</strong>：机场塔（<code>jichangt.homes</code>）<strong>严禁使用构建脚本每天自动刷新日期制造“虚假新鲜度”</strong>。全站每一条时间标记（<code>publishedAt</code>、<code>updatedAt</code>、<code>verifiedAt</code>）以及 <code>data/editorial-updates.json</code> 台账均严格对应一次真实的数据入库、证据核验或内容修订动作；如无实质变更，日期绝不无故变动。

---

## `v1.0.0` — 2026-12-08（Signal Tower 基础工程与全库首版建成）

本次发布标志着<strong>机场塔（JichangT）Network Observatory</strong> 第一版完整结构化数据底座、原始证据资产库与自动化质量门禁正式建成。核心建设明细与审计留痕如下（数据基准日期 <code>2026-12-08</code>）：

### 1. Signal Tower 架构与静态站点基础设施
- 完成基于 <strong>Signal Tower（信号观测塔）</strong> 五层内容结构（F01 机场选择层、F02 套餐价格层、F03 性能观测层、F04 网络技术层、F05 风险情报层）与 VitePress 纯静态架构的全站搭建；
- 上线 10 类暗色 Network Lab 可视化观测组件（<code>EvidenceCoverageReport</code>、<code>LatencyDistributionChart</code>、<code>NetworkPathObservatory</code>、<code>PeakHourComparisonChart</code>、<code>RiskEventTimeline</code> 等）及本地托管的 <strong>Pagefind 中文全文检索索引</strong>；
- 依据 <code>data/site-config.json</code> 配置，当前处于开发验收期保护状态（<code>indexable: false</code>），全站统一输出 <code>noindex, nofollow</code>。

### 2. 33 家机场品牌档案库与商业边界确立
- 完成全部 <strong>33 家品牌</strong>结构化建档（<code>data/brands.json</code>）及 <strong>33 篇独立原创深度评测</strong>（含万字旗舰级[光速云深度评测](/reviews/guangsuyun/)）；
- 在 <code>site-config.json</code> 中确立并公示 <strong>13 家固定商业推荐顺序</strong>：01 光速云（第一商业主推）、02 暮光加速、03 飞猫云、04 微风网络、05 大佬云、06 星岛梦、07 极连云、08 速界、09 隐形人、10 U1S1、11 唯兔云、12 光年梯、13 快狸；
- 将未在顶部 13 家商业榜内的小明 Cloud、二猫云、无忧链接、Firefly 等 16 家现役品牌（共计 29 家 <code>active_record</code>）纳入平等的独立档案与评测体系；同时将缺乏当期在售核验的宇宙云、灵动云、浪网（入门流量缺失标 <code>null</code>）、边缘节点 4 家品牌正式隔离至 <code>historical</code> 历史归档池。

### 3. 140 条在售套餐与 100 条历史/冲突价格入库
- 建立 <code>data/plans.json</code>（140 条在售套餐），严格按计费重置模型物理隔离：月重置 <code>monthly_reset</code> 107 条、一次性总流量 <code>total_one_time</code> 30 条、全年总流量 <code>annual_total</code> 2 条（小明 Cloud 365 天 20 元 600G 与 40 元 2000G）、重置周期未知 <code>unknown</code> 1 条（快狸年付 120 元 30GB）；
- 建立 <code>data/price-history.json</code>（100 条历史与冲突价格），完整保存 Firefly（20 条）、灵动云（29 条）、浪网（29 条）、边缘节点（18 条）以及微风网络、灵猫网络、U1S1、宇宙云（各 1 条）的跨时期版本记录。

### 4. 四批次 24 张只读原始截图与 85 条文字档案接入
- 接入 <code>data/evidence.json</code> 共 <strong>24 张未改动原始测试与解锁截图</strong>，生成无裁切 WebP 预览并逐一绑定 64 位 SHA-256 哈希摘要：
  - <strong>Batch 1（<code>batch-2026-08-11</code>）</strong>：16 张原始 PNG（来源压缩包 SHA-256 <code>22BBBCDF...6F0D9D4</code>），涵盖 <code>MAI-TEST-BOT 2.0.0-dev</code>（SS 14 家）与 <code>main 4.3.3 / miaosu 4.7.0</code>（VLESS 2 家），并显式标出可信云缺年月日需复核（<code>evt-009</code>）；
  - <strong>Batch 2（<code>batch-2026-07-18-19</code>）</strong>：3 张珠海联通 9Gbps 32 线程补充图（微风网络 18:38 测速及无忧链接 21:40 晚高峰测速与 21:47 御三家解锁双图）；
  - <strong>Batch 3（<code>guangsuyun-miaoko-2026-08-19</code>）</strong>：5 张光速云 MiaoKo 三网 2Gbps 与珠海联通 9Gbps 70 节点图，因图内无打印时间戳锁定为 <code>user_supplied</code> / <code>review-required</code>；
- 接入 <code>data/performance.json</code> 共 <strong>85 条 2026-10-19 非晚高峰文字测速记录</strong>（17 家品牌 × 5 地区，隐形人 5 项均保持 <code>null</code>）；
- 依据 <code>data/source-registry.json</code> 完成八大信息源溯源，明确将《机场品牌图表样式.txt》（含飞猫云旧图表样式）锁定为 <code>design_reference_only</code>，彻底禁止其进入实测数据库。

### 5. 客户端百科、网络学院、10 大工具与首轮审计纠错
- 完成六大系统（Windows / macOS / Android / iOS / Linux / OpenWrt）共 <strong>24 款第三方客户端</strong>官方仓库与商店核查（<code>data/clients.json</code>，含 21 款 <code>active</code>、2 款 <code>watch_maintenance</code> 与 1 款 <code>limited_maintenance</code> 风险提示）及 33×5 兼容性矩阵（<code>data/compatibility.json</code>）；
- 上线 <strong>35 篇网络学院</strong>原创技术科普与排错手册、AI 办公与流媒体专题，以及 <strong>10 个浏览器本地交互计算与查询工具</strong>；
- 同步落库 <code>data/risk-events.json</code> 共 10 条风控审计事件（<code>evt-001</code> 至 <code>evt-010</code>），完成首轮格式纠错（含 <code>evt-010</code> 修正快狸注册链接重复 <code>https://</code> 前缀并保持推广码 <code>AiqyM8oG</code> 不变），并通过五道自动化验证门禁。

### 6. 全站 258 页 SEO/GEO 深化与上线前搜索基础设施 V5.0 初始化
- 完成全站 258 篇内容页的分级深度扩写与 UI 阅读升级（<code>YYYY-MM-DD</code> 日期规范化、阅读时长与右侧实时 H2/H3 章节目录）；
- 修复全库外链 <code>rel="nofollow sponsored noopener"</code> 属性闭合与嵌套 <code>&lt;a&gt;</code> 标签消除，补充 <code>https://jichangt.homes/evidence/</code> 至 <code>sitemap.xml</code>；
- 配置正式上线前搜索引擎基础设施 V5.0：生成 512×512 PNG 站点图标（<code>mark.png</code>）用于 Schema.org 实体关联，配置 Apache <code>.htaccess</code> 与 Cloudflare Pages <code>_headers</code> 双环境缓存及安全响应头规则，预置零占位符平台验证环境变量钩子（Google / Bing / 百度 / 神马）与本地 <code>--dry-run</code> IndexNow 提交工具，并正式切换至 <code>indexable: true</code> 可索引发布就绪状态（仍严格遵循“未获部署授权绝不自动上线”原则）。

---

## 二、后续版本迭代规范与变更触发条件

为确保读者清晰理解本日志未来的演进节奏，机场塔按以下三档语义化版本规则记录每次实质更新：

| 版本级别 | 示例版本号 | 触发更新的典型实质事件 | 同步刷新范围 |
|---|---|---|---|
| <strong>修订版（Patch）</strong> | <code>v1.0.x</code> | 单家品牌价格/优惠码核实修订、双优惠码冲突确认、单个客户端仓库状态变更或错漏纠错。 | 仅更新受影响品牌/客户端页面、<code>risk-events.json</code> 与本更新日志。 |
| <strong>次版本（Minor）</strong> | <code>v1.x.0</code> | 新批次带完整时间戳的原始测速截图接入、多家品牌完整套餐表补全、新研究工具或学院专题上线。 | 更新相关专题页、<code>evidence.json</code> / <code>test-sessions.json</code> 与本更新日志。 |
| <strong>主版本（Major）</strong> | <code>v2.0.0</code> | 全站架构升级、数据模型重构或站点索引保护开关正式对外切换（<code>indexable</code> 状态变更）。 | 全站核心配置与受影响架构文档同步更新记录。 |

延伸阅读：[联系与纠错通道](/contact/) · [编辑原则与事实核查](/editorial-policy/) · [评测方法论中心](/methodology/) · [风险情报中心](/intel/)

<FaqAccordion :items="[
  { q: '机场塔为什么没有每天自动更新的“今日最新推荐”时间戳？', a: '机场塔将日期真实性视为编辑底线。许多推广站会通过构建脚本每天凌晨自动把全站日期改成当天，以此制造虚假新鲜度。本站严格禁止这种行为：只有在底层结构化数据（data/*.json）、原始证据图片或评测正文经过真实人工核验修订后，才会更新对应页面及本更新日志的日期。' },
  { q: '2026-12-08 v1.0.0 首版上线包含了哪些核心数据底座与验证资产？', a: 'v1.0.0 完成了 Signal Tower 五层观测架构建设，具体落库资产包括：33 家品牌档案与 33 篇独立评测（29 家活跃档案、4 家 historical 历史归档）、140 条在售套餐、100 条历史/冲突价格、4 批次共 24 张未改动原始截图与 85 条 10/19 非晚高峰文字记录、6 大平台 24 款客户端核查、35 篇网络学院指南、10 个本地研究工具以及 10 条风控审计台账。' },
  { q: '为什么在 v1.0.0 更新记录里特别提到“剔除参考样式示例数字”与“修正快狸双 https 前缀”？', a: '因为在首次全库工程审计中，编辑部严格依照 source-registry.json 对输入源进行了清洗隔离：将《机场品牌图表样式.txt》（含飞猫云旧图表样式）定性为 design_reference_only 并剔除出计算与实测库；同时在核对推广链接清单时发现了快狸注册链接存在重复 https:// 前缀的笔误，在不改变其推广码 AiqyM8oG 的前提下予以修正并登记为 evt-010。' },
  { q: '后续版本更新会如何区分小修勘误和重大数据批次接入？', a: '本站采用语义化版本规则记录迭代：修订单条价格、修正优惠码或澄清单个页面文案错漏计为修订版（Patch，如 v1.0.1）；新增或复核整批原始截图、完成缺失完整价目表品牌的补全或更新客户端维护状态计为次版本（Minor，如 v1.1.0）；站点架构升级或数据模型重大重构计为主版本（Major）。' },
  { q: '为什么之前 site-config.json 中的 indexable 曾处于 false 状态？上线前如何切换？', a: 'indexable: false 是开发与全库质量验收期的防误收录安全阀，确保站点在完成所有链接检查、SEO 结构化数据校验、CJK 内容厚度检查与证据哈希核验前不被搜索引擎抓取。通过上线前 SEO 基础设施 V5.0 全量检查后，已切换为 indexable: true 就绪状态并同步生成允许抓取的 robots.txt 与完整 sitemap.xml，正式上线部署仍等待人工最终授权。' }
]" />
