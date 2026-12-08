---
title: 云界线机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 云界线档案
description: 云界线（Yunjiexian）档案：总库#26 非前13商业榜，2024年运营，IEPL专线+VLESS双端支持，年付折算约5.6元/月（60GB），优惠码yjx888，缺完整价目表与实测截图。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 云界线在机场塔的定位是什么？与商业第 05 位大佬云或闪电鼠有差别吗？
    a: "云界线（Yunjiexian，yunjiexian）在机场塔原始总库编号为 #26，不在 01 光速云至 13 快狸固定商业榜内，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。在公开规格上，它与大佬云（#05）、闪电鼠（#25）、环球梯（#29）同属 2024 年 ¥5.6/月（60GB）年付折算、IEPL、VLESS 与双端支持镜像集群；主要档案差异在于云界线保留了双注册入口且原始 URL 不带 Hash（优惠码 yjx888），目前没有任何测速图能判定其中哪家速度更快。机场塔与 Telegram @XXFF555333 均非其官方客服。"
  - q: "为什么云界线的注册链接不像其他机场带 #/ Hash，而且同时记录了两个邀请码？"
    a: "根据 data/affiliate-links.json 审计备注“原始URL不带Hash，按原文保留”，云界线的主入口为 https://qwerty.yunjiexianaff.com/?code=aycnwNUi，备用入口为 https://qwerty.yunjiexianaff.com/?code=HBaZ91c6。这是因为其官网前端直接采用根路径查询参数 ?code= 传参而非 Vue Hash 路由，若人为加上 #/ 反而可能造成参数丢失，因此站方严格按原文保留双入口原貌。"
  - q: 云界线“¥5.6/月（60GB）”能按 5.6 元只买单月吗？有没有隐藏的倍率限制？
    a: "不能直接按单月 5.6 元估算。data/plans.json 明确将该条目（yunjiexian-entry）标为 yearly_monthly_equiv_ref（年付折算入门参考，状态 entry_reference_only），对应每月重置 60GB（年约 ¥67.2，每百 GB 折合 ¥9.33）。由于缺少完整多档价目表（hasFullPlanTable: false）且流量倍率（trafficMultiplier）与设备数（deviceLimit）均为 null，必须注册进入后台查看是否有短期试错档及节点倍率。"
  - q: 云界线支持 Clash Verge Rev、Shadowrocket、v2rayN 和自研专属端吗？
    a: 档案记载具备双端支持前提。在 data/compatibility.json 中，云界线的自研专属端为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format。由于明示协议为 VLESS，导入第三方客户端时请使用新版 Mihomo 或 Xray 内核。
  - q: 云界线有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁实测吗？
    a: "全部没有。云界线未收录在 2026-08-11 截图包、7/18-19 晚高峰批次及 2026-10-19 五地区文字表中（0 份截图，hasTextSpeedRecord: false），且 data/availability.json 的 9 项 AI 与流媒体全部标为 not_tested。选购前务必自行进后台实核并优先通过短周期试错。"
---

# 云界线（Yunjiexian）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：云界线在机场塔原始总库中编号 <strong>#26</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：2024 年运营 / <strong>IEPL 专线 + VLESS 协议</strong> / <strong>自研专属客户端 + 第三方订阅双支持</strong> / <strong>年付折算约 <code>¥5.6/月</code>（60GB/月，折合 <code>¥9.33/100GB</code>）</strong>低预算参考档，优惠码 <code>yjx888</code>。在档案工程规范上，云界线保留了 <strong>双推广入口且原始 URL 不带 <code>#/</code> Hash</strong>（主入口 <code>?code=aycnwNUi</code> 与备用入口 <code>?code=HBaZ91c6</code>，按原文原样保留）。但必须同时注意四项核心证据空白：<strong>① 缺完整多档价目表（<code>hasFullPlanTable: false</code>）；② 零原始测速截图（0 份）且无 10/19 文字测速表；③ 地区清单、设备限制、流量倍率与支付方式均留白；④ 9 项 AI 与流媒体全标 <code>not_tested</code></strong>。所有字段严格区分品牌自述、历史档案与实测证据，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="yunjiexian" />

---

## 一、实体坐标、双无 Hash 推广规范与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>云界线（Yunjiexian，<code>yunjiexian</code>）</strong>原始总库编号为 <code>#26</code>，商业顺位为 <code>null</code>（<code>isPrimaryCommercial: false</code>）。从数据结构来看，云界线与商业第 05 位 [大佬云](/brands/dalaoyun/)（#05）及非顶部在档的 [闪电鼠](/brands/shandianshu/)（#25）、[榴莲云](/brands/liulianyun/)（#27）、[环球梯](/brands/huanqiuti/)（#29）共同组成了站内的“2024 年 ¥5.6/月折算低预算镜像组”。同时，云界线在链接合规台账里具备极高辨识度——它是全站少数明确记录了 <strong>双邀请码</strong> 且 <strong>原始 URL 不带 `#/` Hash</strong> 的实体。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #26 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 与同集群五品牌同年建档，缺少跨年实测数据沉淀 |
| <strong>标称线路与地区覆盖</strong> | IEPL专线 / 地区数组为空（<code>[]</code>） | <code>vendor_reported</code> / <code>unknown</code> | 未公开国家/地区列表与节点总数，须进控制台核实 |
| <strong>公开协议与客户端政策</strong> | VLESS / 自研客户端 + 第三方订阅双支持 | <code>vendor_reported</code> | 协议与双端均明示，但未披露单账号同时在线设备数 |
| <strong>倍率、带宽与支付方式</strong> | 均未详列（<code>null</code> / 空数组） | <code>unknown</code> | <strong>流量倍率未知</strong>，若非全 1x 将直接压缩 60GB 净可用额 |
| <strong>优惠码与双无 Hash 入口</strong> | <code>yjx888</code> / 主 <code>?code=aycnwNUi</code>、备 <code>?code=HBaZ91c6</code> | <code>user_supplied</code> | <strong>原始 URL 不带 <code>#/</code> Hash，按原文保留</strong>；两个邀请码均留存溯源 |

### 关于“无 Hash 双推广入口”的档案审计说明

在 <code>data/affiliate-links.json</code> 中，多数机场链接采用 `#/?code=...` 或 `#/register?code=...` 的单页应用 Hash 路由结构，而云界线与 [环球梯](/brands/huanqiuti/)（#29）均采用根路径直接拼参数的形式（`https://qwerty.yunjiexianaff.com/?code=aycnwNUi` 与备用 `https://qwerty.yunjiexianaff.com/?code=HBaZ91c6`），并附有明确编辑注记：<code>原始URL不带Hash，按原文保留</code>。该规范保证了重定向与邀请码参数在后台注册接口中不被错误改写，同时保留主、备两套原始注册码供核对。

---

## 二、协议架构与“自研 + 第三方订阅”双端兼容边界

1. <strong>兼顾入门便利与第三方分流的双端模式</strong>：据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 核验，云界线并未走封闭专属端路线，而是同时保留了自研客户端与开放第三方订阅导入：
   - <strong>自研专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>（适合不愿折腾订阅导入的新手）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <code>vendor_reported_supported</code>（支持常规订阅链接导入）；
   - <strong>sing-box 系列客户端（SFI / SFA / SFM）</strong>：标记为 <code>conditional_sub_format</code>（需视后台是否提供 sing-box 格式输出或经过标准订阅转换）。
2. <strong>VLESS 协议配置提醒</strong>：云界线在档案中明确写出了 <code>VLESS</code> 协议（同组五品牌中仅榴莲云未明写协议）。在实际使用时，若要将其导入 OpenWrt 软路由（OpenClash / PassWall2 / Nikki / HomeProxy）或桌面端 Clash Verge Rev / FlClash / v2rayN，请务必选用支持 VLESS 现代传输参数的 <strong>Mihomo（Clash Meta）或 Xray 最新内核</strong>，并在导入后确认实际下发节点格式与延迟可用性（参考 [第三方客户端百科全书](/clients/)）。

---

## 三、入门参考价格账本与“缺完整价目表”审计

据 <code>data/plans.json</code> 记录，云界线缺失完整多档价目表（<code>hasFullPlanTable: false</code>），仅存一条入门参考（<code>yunjiexian-entry</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算年约总价 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考 | ¥5.6 | 60GB | 每月重置 | 约 ¥67.2/年（720GB） | ¥9.33 | entry_reference_only |

### 价格口径与成本敏感点解析

- <strong><code>yearly_monthly_equiv_ref</code> 的真实支付门槛</strong>：同闪电鼠一样，<code>¥5.6/月</code> 并不是“月付 5.6 元随买随走”的零售价，而是基于长周期（年付约 ¥67.2，结合同组资料常见“季付及以上 7 折”及优惠码 <code>yjx888</code> 口径）分摊后的月均参考。至于云界线后台是否另设有 ¥10–¥15 档的短周期单月试错包，以及更高流量档位（如 200GB/500GB）如何定价，目前公开档案均无从得知，须注册进入控制台查看实时商城列表。
- <strong>60GB 小流量与未知倍率的风险联动</strong>：按账面 <code>¥5.6/60GB</code> 计算，每 100GB 折合 <strong>¥9.33</strong>；对于日常网页查阅、代码仓库同步与文本 AI 对话而言，60GB/月（日均约 2GB）通常足够，但一旦开启 4K 视频流媒体或存在未知高倍率节点（如 <code>2x</code> 倍率扣费），净可用流量会迅速被腰斩，因此进后台核查节点倍率是下单前的必修步骤。

---

## 四、原始测试证据空白与流媒体/AI 解锁边界

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

<ServiceAvailabilityMatrix brand-slug="yunjiexian" />

在机场塔的客观实测通道中，云界线目前处于全部留白状态：既不在 <code>batch-2026-08-11</code> 16 家实测截图包中，也未进入 <code>7/18-19</code> 晚高峰批次，且没有 <code>2026-10-19</code> 非晚高峰五地区文字记录（<code>hasTextSpeedRecord: false</code>）。同时，<code>data/availability.json</code> 中的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>not_tested</code></strong>（现有资料未提供统一逐项 AI 或流媒体实测数据）。任何未基于实测图作出的速度或解锁承诺均不符合本站审计规范。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>缺图缺表缺地区与倍率信息</strong>，在看不到任何客观实测前，切勿盲目预付全年账单，建议注册后先核实后台有无月付或季付低成本试错档；第二，<strong>核实优惠码 <code>yjx888</code> 实际减免与双注册入口状态</strong>，确保结算页显示的计费周期、总价与流量重置说明无误；第三，<strong>不要把每月重置 60GB 与全年总流量概念混淆</strong>，若希望对比写明 <code>annual_total</code>（365天全年总流量）的超低预算非商业方案，可查阅 [小明 Cloud档案](/brands/xiaoming-cloud/)（#14，不在 13 家商业榜内）。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 云界线 独立深度评测文章](/reviews/yunjiexian/)
   - <strong>同“5.6 元折算集群”横向参照</strong>：可对比商业序列内的 [大佬云档案](/brands/dalaoyun/)（#05），以及同在非顶部库的 [闪电鼠档案](/brands/shandianshu/)（#25）、[榴莲云档案](/brands/liulianyun/)（#27）与 [环球梯档案](/brands/huanqiuti/)（#29，同样无 Hash URL 原样保留）；全组深度拆解请阅读 [5.6 元级低预算全面横评](/compare/budget-56-tier-comparison/)。
   - <strong>具备实测截图与完整表的替代选择</strong>：若需要带实测截图且开放第三方订阅的入门方案，可优先查看第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，含 5 份 MiaoKo 三网截图与 ¥99/年轻量版）、商业序列 [极连云档案](/brands/jilianyun/)（#07，¥18/月含 22:46 晚高峰图）或非商业组 [二猫云档案](/brands/ermaoyun/)（#15，¥89/年 60GB/月含 8/11 截图）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="云界线"
  brand-slug="yunjiexian"
  register-url="https://qwerty.yunjiexianaff.com/?code=aycnwNUi"
  :coupons="['yjx888']"
  review-url="/reviews/yunjiexian/"
  note="原始URL不带Hash，按原文保留"
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '云界线在机场塔的定位是什么？与商业第 05 位大佬云或闪电鼠有差别吗？', a: '云界线（Yunjiexian，yunjiexian）在机场塔原始总库编号为 #26，不在 01 光速云至 13 快狸固定商业榜内，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。在公开规格上，它与大佬云（#05）、闪电鼠（#25）、环球梯（#29）同属 2024 年 ¥5.6/月（60GB）年付折算、IEPL、VLESS 与双端支持镜像集群；主要档案差异在于云界线保留了双注册入口且原始 URL 不带 Hash（优惠码 yjx888），目前没有任何测速图能判定其中哪家速度更快。机场塔与 Telegram @XXFF555333 均非其官方客服。' },
  { q: '为什么云界线的注册链接不像其他机场带 #/ Hash，而且同时记录了两个邀请码？', a: '根据 data/affiliate-links.json 审计备注“原始URL不带Hash，按原文保留”，云界线的主入口为 https://qwerty.yunjiexianaff.com/?code=aycnwNUi，备用入口为 https://qwerty.yunjiexianaff.com/?code=HBaZ91c6。这是因为其官网前端直接采用根路径查询参数 ?code= 传参而非 Vue Hash 路由，若人为加上 #/ 反而可能造成参数丢失，因此站方严格按原文保留双入口原貌。' },
  { q: '云界线“¥5.6/月（60GB）”能按 5.6 元只买单月吗？有没有隐藏的倍率限制？', a: '不能直接按单月 5.6 元估算。data/plans.json 明确将该条目（yunjiexian-entry）标为 yearly_monthly_equiv_ref（年付折算入门参考，状态 entry_reference_only），对应每月重置 60GB（年约 ¥67.2，每百 GB 折合 ¥9.33）。由于缺少完整多档价目表（hasFullPlanTable: false）且流量倍率（trafficMultiplier）与设备数（deviceLimit）均为 null，必须注册进入后台查看是否有短期试错档及节点倍率。' },
  { q: '云界线支持 Clash Verge Rev、Shadowrocket、v2rayN 和自研专属端吗？', a: '档案记载具备双端支持前提。在 data/compatibility.json 中，云界线的自研专属端为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format。由于明示协议为 VLESS，导入第三方客户端时请使用新版 Mihomo 或 Xray 内核。' },
  { q: '云界线有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁实测吗？', a: '全部没有。云界线未收录在 2026-08-11 截图包、7/18-19 晚高峰批次及 2026-10-19 五地区文字表中（0 份截图，hasTextSpeedRecord: false），且 data/availability.json 的 9 项 AI 与流媒体全部标为 not_tested。选购前务必自行进后台实核并优先通过短周期试错。' }
]" />
