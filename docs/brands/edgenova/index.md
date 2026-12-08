---
title: 边缘节点机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 边缘节点档案
description: 边缘节点（EdgeNova）完整历史归档品牌档案：总库#33、historical历史归档（停止现役推荐），完整收录2026-08-09历史库18档限时与极界多周期定价及半年付倒挂现象、TH888八折码、evt-004风险台账与0实测客户端未知边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 边缘节点（EdgeNova）还在机场塔的现役推荐名单内吗？为什么归为 historical 历史归档？
    a: "不在，且已明确停止现役推荐。边缘节点在机场塔总库编号 #33，属于 4 家 historical 历史归档品牌之一（另三家为宇宙云、灵动云、浪网），不在 13 家固定商业推荐榜内。依据风险台账 evt-004，该品牌档案停留在 2026-08-09 历史资料，缺少后续独立测速证据、当期在售核验及客户端/协议明细，因此被严格隔离为 historical。机场塔与 Telegram @XXFF555333 均非边缘节点官方客服。"
  - q: 边缘节点 2026-08-09 历史价格表里的 18 档套餐包括什么？现在还能按限时 15 元购买吗？
    a: 不能保证当期有效，已停止作为现役报价推荐。2026-08-09 历史价格库共保留 18 条记录：2 档限时参考（限时月付 ¥15/72G、限时年付 ¥108/45G）以及极界·标准（120G）、进阶（250G）、高级（500G）、极限（1000G）四个等级各 4 个周期（月/季/半年/年付）共 16 条 historical 记录，现役 planCount 为 0。
  - q: 为什么边缘节点历史表里“极界·标准”和“极界·进阶”的半年付比年付更便宜？
    a: 按 2026-08-09 历史原始数据核算：极界·标准半年付 ¥130（月均 ¥21.67，2 个半年共 ¥260），而年付却标为 ¥270（月均 ¥22.50）；极界·进阶半年付 ¥280（2 个半年共 ¥560），年付却标为 ¥570；极界·极限半年付 ¥1150 与年付 ¥2300 月均完全相等。这反映出早期历史价目表存在明显的周期定价倒挂与无阶梯优惠问题。
  - q: 边缘节点支持 Clash Verge Rev、Shadowrocket 或官方专属客户端吗？
    a: "全部无法确认（unknown）。data/brands.json 中边缘节点的传输协议（protocols: []）、专属端状态（hasProprietaryClient: null）及第三方订阅支持状态（supportsThirdPartySub: null）全为空白，data/compatibility.json 五项兼容指标全部标为 unknown。"
  - q: 边缘节点有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试吗？
    a: 全部缺失。边缘节点既没有 2026-08-11 原始测速截图（0 份截图），也没有 2026-10-19 文字速率记录，且宣传地区列表亦为空；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。寻 ¥15–¥25 月付替代可参考现役的极连云（¥18/100GB）、光年梯（¥18/110GB）或光速云（¥25/168GB）。
---

# 边缘节点（EdgeNova）品牌结构化档案

> <strong>档案摘要与历史隔离声明（Answer-First）</strong>：边缘节点（EdgeNova，`edgenova`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#33</strong>（全库最末位），当前定位为 <strong><code>historical</code> 历史归档品牌（不参与在售榜，已停止现役主力推荐）</strong>，与 [宇宙云](/brands/yuzoucloud/)、[灵动云](/brands/lingdongyun/)、[浪网](/brands/wavenet/) 同属全库 4 家历史隔离实体。档案停留在 <code>2026-08-09</code> 历史快照，记录标称“高速直连 / IPLC”、支付方式（支付宝 / 微信 / USDT）、优惠码 <code>TH888(8折)</code>，以及包含 <strong>限时月付 ¥15/72G、限时年付 ¥108/45G 与极界 4 档多周期共 18 条历史价格记录</strong>（现役 <code>planCount: 0</code>）。鉴于该品牌缺少后续独立测速证据、无当期在售核验、协议与地区全部留白且客户端兼容全为 <code>unknown</code>（风险事件 <code>evt-004</code>），本页严格保留历史隔离标识与 <code>:is-historical="true"</code> 锁定态，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="edgenova" />

---

## 一、基础实体编号、历史隔离定位与风险台账核查

在机场塔 Signal Tower 架构 33 家全库序列中，<strong>边缘节点（EdgeNova）</strong>编号为 <code>#33</code>，属于 <code>operationStatus: historical</code>、<code>dataStatus: historical</code>、<code>commercialRank: null</code> 的收尾历史归档实体。据 <code>data/risk-events.json</code> 中的 <code>evt-004</code> 记录（事件日期 <code>2026-08-09</code>，审计观察日期 <code>2026-12-08</code>），边缘节点自 8 月留存历史价格清单后，未在 <code>8/11</code> 实测包、<code>10/19</code> 速率表及年末核验中取得持续运营确认，因此严格停止现役推荐。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与历史隔离边界 |
|---|---|---|---|
| <strong>实体编号与隔离状态</strong> | 总库 #33 / <strong>历史归档（<code>historical</code>，停止现役推荐）</strong> | <code>historical</code> | 风险台账 <code>evt-004</code>；不参与 13 家商业榜与现役排行 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>foundedYear: null</code>） | <code>unknown</code> | 创立年份缺失，缺少跨年长期运维履历 |
| <strong>标称线路与协议</strong> | 高速直连 / IPLC · 协议原文未明标（<code>[]</code>） | <code>historical</code> / <code>unknown</code> | 混合标称“高速直连”与“IPLC”，实际节点占比与协议未披露 |
| <strong>地区清单、设备与倍率</strong> | 均未详列（<code>regions: []</code>，其余均 <code>null</code>） | <code>unknown</code> | 甚至连国家/地区覆盖名单都未在历史资料中列出 |
| <strong>支付方式资料</strong> | 支付宝 / 微信 / USDT | <code>historical</code> | 支付渠道较全，但未验证当前收银台活跃状态 |
| <strong>优惠码与入口状态</strong> | <code>TH888</code>（8 折）· 入口 <code>status: historical</code> | <code>historical</code> | 推广链接 <code>work.edgenovaaff.cc</code> 组件已强制锁定历史态 |

<RiskEventTimeline brand-slug="edgenova" />

---

## 二、协议留白与客户端兼容性全部未知边界

1. <strong>“高速直连 / IPLC”混标与协议缺失</strong>：在 <code>data/brands.json</code> 中，边缘节点的线路标签同时出现了 <strong>高速直连</strong> 与 <strong>IPLC</strong> 两种完全不同成本量级的传输路径，却未说明哪些套餐或地区走 IPLC、哪些走普通直连，且底层协议数组（<code>protocols</code>）与地区清单（<code>regions</code>）均为空数组。
2. <strong>客户端开放政策全项未知（<code>unknown</code>）</strong>：依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，边缘节点的 <code>hasProprietaryClient</code> 与 <code>supportsThirdPartySub</code> 均记为 <code>null</code>，档案明确提示“资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容”。因此，<strong><code>proprietaryClient</code>、<code>clashVergeRev</code>、<code>shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 五项指标全部标为 <code>unknown</code></strong>。

---

## 三、2026-08-09 历史 18 条价格记录考证与周期倒挂审计

> 该品牌当前无确认在售标准套餐表（<code>planCount: 0</code>），请查看下方历史归档记录。下表全部源自 <code>2026-08-09</code> 历史快照（其中 2 条限时档在原始快照标为 <code>limited / vendor_reported</code>，16 条极界档标为 <code>historical</code>），严禁当作当前实时在售价格参考。

<PriceHistoryTimeline brand-slug="edgenova" />

按 <code>data/price-history.json</code> 中 <code>edgenova-130</code> 批次逐条核算，边缘节点共有 <strong>18 条历史价格记录</strong>：

| 历史套餐名称 | 计费周期 | 历史标价 | 流量配额与重置 | 折算月均成本 | 折算每 100GB 成本 | 档案状态与审计批注 |
|---|---|---:|---|---:|---:|---|
| <strong>限时月付</strong> | 月付 | ¥15.0 | 72G（每月重置） | ¥15.00 | ¥20.83 | <code>limited</code>（<code>vendor_reported</code>） |
| <strong>限时年付</strong> | 年付 | ¥108.0 | 45G/月（年共 540G） | ¥9.00 | ¥20.00 | <code>limited</code>（<code>vendor_reported</code>） |
| <strong>极界·标准（月/季）</strong> | 月付 / 季付 | ¥25.0 / ¥70.0 | 120G/月（每月重置） | ¥25.00 / ¥23.33 | ¥20.83 / ¥19.44 | <code>historical</code> |
| <strong>极界·标准（半年/年）</strong> | 半年付 / 年付 | ¥130.0 / ¥270.0 | 120G/月（每月重置） | <strong>¥21.67 / ¥22.50</strong> | <strong>¥18.06 / ¥18.75</strong> | <strong>半年折合低于年付（倒挂）</strong> |
| <strong>极界·进阶（月/季）</strong> | 月付 / 季付 | ¥50.0 / ¥145.0 | 250G/月（每月重置） | ¥50.00 / ¥48.33 | ¥20.00 / ¥19.33 | <code>historical</code> |
| <strong>极界·进阶（半年/年）</strong> | 半年付 / 年付 | ¥280.0 / ¥570.0 | 250G/月（每月重置） | <strong>¥46.67 / ¥47.50</strong> | <strong>¥18.67 / ¥19.00</strong> | <strong>半年折合低于年付（倒挂）</strong> |
| <strong>极界·高级（月/季）</strong> | 月付 / 季付 | ¥100.0 / ¥290.0 | 500G/月（每月重置） | ¥100.00 / ¥96.67 | ¥20.00 / ¥19.33 | <code>historical</code> |
| <strong>极界·高级（半年/年）</strong> | 半年付 / 年付 | ¥580.0 / ¥1100.0 | 500G/月（每月重置） | ¥96.67 / ¥91.67 | ¥19.33 / ¥18.33 | 半年月均与季付持平 |
| <strong>极界·极限（月/季）</strong> | 月付 / 季付 | ¥200.0 / ¥580.0 | 1000G/月（每月重置） | ¥200.00 / ¥193.33 | ¥20.00 / ¥19.33 | <code>historical</code> |
| <strong>极界·极限（半年/年）</strong> | 半年付 / 年付 | ¥1150.0 / ¥2300.0 | 1000G/月（每月重置） | ¥191.67 / ¥191.67 | ¥19.17 / ¥19.17 | <strong>年付单价与半年付无降幅</strong> |

### 历史价格结构审计的三大发现

1. <strong>单位流量成本整体居高（¥18.06–¥20.83/100GB）</strong>：即便是 1000G/月 的“极界·极限”年付（¥2,300），每百 GB 历史单价依然停留在 ¥19.17，明显高于站内现役主流专线如 [光速云](/brands/guangsuyun/) 量子版（¥68/568GB，¥11.97/100GB）或 [U1S1](/brands/u1s1/) 我全都要包（¥180/1500GB，¥12.00/100GB）。即便套用历史 8 折码 <code>TH888</code>，折后单价也仅贴近常规现役平价线。
2. <strong>明显的“半年付倒挂年付”算术缺陷</strong>：在“极界·标准”中，购买两个半年付只需 <code>¥130 × 2 = ¥260</code>，比直接年付 <code>¥270</code> 便宜 ¥10；“极界·进阶”中两个半年付为 <code>¥280 × 2 = ¥560</code>，同样低于年付 <code>¥570</code>；而“极界·极限”半年付 <code>¥1,150 × 2 = ¥2,300</code> 与年付完全持平。这种定价倒挂常见于早期未经严谨校验的手工表，进一步说明该档案缺乏当期维护更新。

---

## 四、原始测试证据覆盖度与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表状态（无逐地区测速证据）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

在全库四大测试批次（<code>7/18-19</code>、<code>8/11</code>、<code>8/19 MiaoKo</code> 与 <code>10/19</code> 文字记录）中，边缘节点均为 <strong>零证据留存</strong>（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）。无任何逐地区延迟、丢包或晚高峰速率可资核查。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="edgenova" />

据 <code>data/availability.json</code> 记录，边缘节点的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>not_tested</code></strong>（备注：“现有资料未提供统一逐项 AI 或流媒体实测数据”）。

---

## 五、历史隔离警示、关联实体与现役替代路径

1. <strong>停止现役推荐明确界线</strong>：边缘节点已被锁定为 <code>historical</code> 历史归档状态，既缺当期运营与在售套餐验证，又缺全部测速与客户端兼容记录。<strong>绝不建议根据 2026-08-09 旧表对其预付半年付、年付或更高金额款项</strong>；底部组件已严格保留 <code>:is-historical="true"</code> 历史隔离标记。
2. <strong>关联实体内链与现役替代方案</strong>：
   - <strong>同品牌深度考证</strong>：[阅读 边缘节点 独立历史考证评测](/reviews/edgenova/)
   - <strong>其余 3 家历史归档对照</strong>：[宇宙云档案](/brands/yuzoucloud/)（#18） ｜ [灵动云档案](/brands/lingdongyun/)（#31） ｜ [浪网档案](/brands/wavenet/)（#32）
   - <strong>同预算现役替代参考</strong>：若寻 ¥15–¥25 档位现役月付，建议优先评估 [极连云档案](/brands/jilianyun/)（#07，¥18/100GB＋8/11 22:46 晚高峰原图）、[光年梯档案](/brands/guangnianti/)（#12，¥18/110GB＋VLESS＋8/11 原图）、[U1S1 档案](/brands/u1s1/)（#10，¥20/120GB＋8/11 22:33 晚高峰原图）或第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，¥25/168GB 月付或 ¥99/年·69GB/月）
   - <strong>站内工具与历史规范</strong>：[停服与历史归档研究](/intel/operations-archive/) ｜ [历史归档与服务记录总览](/intel/service-records/) ｜ [前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="边缘节点"
  brand-slug="edgenova"
  register-url="https://work.edgenovaaff.cc/#/register?code=cl3iB5YG"
  :coupons="['TH888']"
  review-url="/reviews/edgenova/"
  :is-historical="true"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '边缘节点（EdgeNova）还在机场塔的现役推荐名单内吗？为什么归为 historical 历史归档？', a: '不在，且已明确停止现役推荐。边缘节点在机场塔总库编号 #33，属于 4 家 historical 历史归档品牌之一（另三家为宇宙云、灵动云、浪网），不在 13 家固定商业推荐榜内。依据风险台账 evt-004，该品牌档案停留在 2026-08-09 历史资料，缺少后续独立测速证据、当期在售核验及客户端/协议明细，因此被严格隔离为 historical。机场塔与 Telegram @XXFF555333 均非边缘节点官方客服。' },
  { q: '边缘节点 2026-08-09 历史价格表里的 18 档套餐包括什么？现在还能按限时 15 元购买吗？', a: '不能保证当期有效，已停止作为现役报价推荐。2026-08-09 历史价格库共保留 18 条记录：2 档限时参考（限时月付 ¥15/72G、限时年付 ¥108/45G）以及极界·标准（120G）、进阶（250G）、高级（500G）、极限（1000G）四个等级各 4 个周期（月/季/半年/年付）共 16 条 historical 记录，现役 planCount 为 0。' },
  { q: '为什么边缘节点历史表里“极界·标准”和“极界·进阶”的半年付比年付更便宜？', a: '按 2026-08-09 历史原始数据核算：极界·标准半年付 ¥130（月均 ¥21.67，2 个半年共 ¥260），而年付却标为 ¥270（月均 ¥22.50）；极界·进阶半年付 ¥280（2 个半年共 ¥560），年付却标为 ¥570；极界·极限半年付 ¥1150 与年付 ¥2300 月均完全相等。这反映出早期历史价目表存在明显的周期定价倒挂与无阶梯优惠问题。' },
  { q: '边缘节点支持 Clash Verge Rev、Shadowrocket 或官方专属客户端吗？', a: '全部无法确认（unknown）。data/brands.json 中边缘节点的传输协议（protocols: []）、专属端状态（hasProprietaryClient: null）及第三方订阅支持状态（supportsThirdPartySub: null）全为空白，data/compatibility.json 五项兼容指标全部标为 unknown。' },
  { q: '边缘节点有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试吗？', a: '全部缺失。边缘节点既没有 2026-08-11 原始测速截图（0 份截图），也没有 2026-10-19 文字速率记录，且宣传地区列表亦为空；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。寻 ¥15–¥25 月付替代可参考现役的极连云（¥18/100GB）、光年梯（¥18/110GB）或光速云（¥25/168GB）。' }
]" />
