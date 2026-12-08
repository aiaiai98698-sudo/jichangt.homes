---
title: 榴莲云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 榴莲云档案
description: 榴莲云（Liulianyun）完整品牌档案：总库#27、非顶部13家商业榜在档，2024年运营 / 年付折算约5.6元/月（60GB） / 5.6元低预算集群中唯一协议类型未统一标明（protocols为空） / 双端支持与0截图未实测边界核查。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 榴莲云在机场塔 13 家商业推荐榜内吗？总库编号与当前状态是什么？
    a: "不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；榴莲云（Liulianyun）在总库编号 #27，属于“完整品牌库在档（非顶部 13 家商业名单）”的活跃记录（active_record，commercialRank 为 null），信息来源为 user_supplied（src-brand-list-2026-12-08）。机场塔与 Telegram @XXFF555333 均非榴莲云官方客服。"
  - q: 榴莲云“¥5.6/月（60GB）”可以直接只买单月 5.6 元吗？折合年付总价与每百 GB 成本是多少？
    a: 不可以按单月 ¥5.6 零售理解。根据 data/plans.json，榴莲云唯一登记条目 liulianyun-entry 的计费方式明确标为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表按整年预付后均摊到每月的参考价，对应理论年付约 ¥67.2/年（每月重置 60GB，全年合计 720GB，每 100GB 折合成本约 ¥9.33）。后台是否存在低门槛单月付及优惠码 ll88 的具体折后规则，须登录官网收银台核实。
  - q: 榴莲云“协议类型品牌资料未统一提供”具体会影响哪些客户端？
    a: 在 data/brands.json 中，榴莲云是 5 家 ¥5.6/月 同价位集群里唯一 protocols 为空数组（[]）的品牌，因此 data/compatibility.json 对其采取分级审慎标注：官方自研客户端为 supported，Clash Verge Rev 与 Shadowrocket 为 vendor_reported_supported，v2rayN 保守降级为 unknown，sing-box 系客户端标为 conditional_sub_format。第三方用户建议优先使用最新 Mihomo 内核工具或先核实后台下发格式。
  - q: 榴莲云有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试结果吗？
    a: 全部为空。榴莲云未收录进 2026-08-11 批次 16 家原始测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图或 2026-10-19 五地区文字记录（hasTextSpeedRecord 为 false）；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。
  - q: "为什么榴莲云的原始注册链接域名后面没有斜杠就接 #/?code=？这正常吗？"
    a: "正常且按原样保留。根据 data/affiliate-links.json 核查备注，榴莲云主入口 https://qwerty.liulianyunaff.com#/?code=hS5pvbfE 在原始入库资料中就是域名后不加斜杠直接拼接 #/?code=，机场塔按“原始 URL 零篡改”原则保留原样并附加提示，切勿手动修改链接结构。"
---

# 榴莲云（Liulianyun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：榴莲云（Liulianyun，`liulianyun`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#27</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（即不在 01 光速云至 13 快狸固定商业推荐序列内，<code>operationStatus: active_record</code>，<code>commercialRank: null</code>）。核心特征记录：2024 年运营 / 标称 IEPL 专线 / 年付折算入门参考 <code>¥5.6/月（60GB/月）</code> / <strong>5.6 元低预算五品牌集群中唯一协议字段为空（<code>protocols: []</code>，“协议类型品牌资料未统一提供”）</strong> / 自研客户端与第三方订阅双支持 / 优惠码 <code>ll88</code>。证据覆盖方面，站内 <strong>0 份原始测速截图、无 10/19 文字测速、9 项 AI 与流媒体全部标为 <code>not_tested</code></strong>，且缺完整多档价格表。所有字段严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="liulianyun" />

---

## 一、基础实体编号、非商业在档定位与数据来源核查

在机场塔 Signal Tower 架构 33 家品牌总库中，<strong>榴莲云（Liulianyun）</strong>排在全库实体第 <code>#27</code> 位，属于 <code>2026-12-08</code> 入库批次（<code>sourceId: src-brand-list-2026-12-08</code>，<code>dataStatus: user_supplied</code>）的现役建档实体。它没有进入 01 光速云至 13 快狸固定商业合作顺位（<code>isPrimaryCommercial: false</code>），但在完整品牌库与独立评测库中按完全一致的字段口径公开审计。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #27 / 非顶部 13 家商业榜 | <code>user_supplied</code> | 独立在档（<code>active_record</code>），不占商业主推排序 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 与大佬云、闪电鼠、云界线、环球梯同批次建档 |
| <strong>标称线路类型</strong> | IEPL 专线 | <code>vendor_reported</code> | 未公开中转入口城市、落地 ASN 及具体上游供应商 |
| <strong>公开协议矩阵</strong> | <strong>原文未明确标注（<code>[]</code>）</strong> | <code>unknown</code> | <strong>同价带唯一未统写 VLESS 的品牌</strong>，影响老旧客户端预判 |
| <strong>节点地区与标称带宽</strong> | 均未详列（<code>regions: []</code> / <code>nominalBandwidth: null</code>） | <code>unknown</code> | 购前须登录后台核实具体覆盖地区与节点数量 |
| <strong>设备与流量倍率</strong> | 设备限制未详列 · 流量倍率未标明（均 <code>null</code>） | <code>unknown</code> | 低单价下若存在多倍扣费节点，实际净流量会成倍缩水 |
| <strong>支付方式资料</strong> | 未详列（<code>paymentMethods: []</code>） | <code>unknown</code> | 需进入官网结算页核实支付宝、微信或 USDT 可用性 |
| <strong>资料记载优惠码</strong> | <code>ll88</code>（主入口 <code>status: active</code>） | <code>user_supplied</code> | 原始 URL 域名后无斜杠直连 <code>#/?code=hS5pvbfE</code> |

---

## 二、线路类型、协议留白与客户端兼容边界

1. <strong>专线定位与基础信息留白</strong>：榴莲云在 <code>data/brands.json</code> 中标称采用 <strong>IEPL 专线</strong>，但并未列出具体入口运营商（三网优化/BGP 入口细节）及节点国家地区列表（<code>regions: []</code>），标称带宽、流量倍率与设备并发上限也全部为 <code>null</code>。在缺乏 8/11 截图与地区清单的情况下，用户无法从外部确认其是否覆盖冷门落地（如台湾、韩国、欧洲或家宽住宅 IP）。
2. <strong>“协议未统一提供”引发的兼容分级</strong>：在机场塔收编的 5 家同处 <code>¥5.6/月（60GB）</code> 低预算参考档品牌中，商业第 05 位的 [大佬云](/brands/dalaoyun/) 与非商业在档的 [闪电鼠](/brands/shandianshu/)、[云界线](/brands/yunjiexian/)、[环球梯](/brands/huanqiuti/) 均在原始资料中标明了 <code>VLESS</code>，唯独榴莲云在 <code>protocols</code> 字段保持空数组（<code>[]</code>）。基于此信息缺口，<code>data/compatibility.json</code> 对榴莲云采取了比其余四家更保守的兼容标记：
   - <strong>官方自研客户端</strong>：<code>supported</code>（<code>hasProprietaryClient: true</code>），新手可直接依赖官方客户端登录连接，规避协议格式差异；
   - <strong>Clash Verge Rev / Shadowrocket</strong>：<code>vendor_reported_supported</code>（品牌资料记载支持第三方订阅导入），推荐在 [Clash Verge Rev](/clients/clash-verge-rev/)（Mihomo 内核）或新版 [Shadowrocket](/clients/shadowrocket/) 中导入测试；
   - <strong>v2rayN</strong>：<strong><code>unknown</code>（审慎降级）</strong>——由于未能明确写明底层是否采用 VLESS Reality/Vision、Trojan 或 Hysteria 2，老版本 [v2rayN](/clients/v2rayn/) 核心存在订阅解析失败的可能；
   - <strong>sing-box 客户端</strong>（如 [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)）：<code>conditional_sub_format</code>，导入前须在面板确认是否提供纯节点 URI 或兼容 JSON 格式（具体可对照 [第三方订阅导入指南](/academy/subscription-guide/)）。

---

## 三、结构化套餐参考记录与单位成本精算

按 <code>data/plans.json</code> 核对，榴莲云当前 <code>hasFullPlanTable</code> 为 <code>false</code>，<code>planCount: 1</code>，仅收录了 1 条类型为 <code>entry_reference_only</code> 的年付折算参考条目，暂无完整多档月付/季付/不限时定价矩阵，亦无历史价格冲突记录（<code>historicalPlanCount: 0</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算理论年总额 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考（<code>yearly_monthly_equiv_ref</code>） | ¥5.6 | 60GB | 每月重置（<code>monthly_reset</code>） | 约 ¥67.2 / 年 | ¥9.33 | <code>entry_reference_only</code>（<code>vendor_reported</code>） |

### 计费口径与同价带横向算账解析

- <strong>切勿误读为“每月 5.6 元随用随停”</strong>：<code>¥5.6/月</code> 明确标注为 <code>yearly_monthly_equiv_ref</code>（年付折算月均参考价），即以整年预付总额均摊到 12 个月的数字（约 ¥67.2/年，每月重置 60GB，全年理论总流量 720GB，每 GB 折合约 ¥0.093），并非“可以只付 ¥5.6 购买单月体验”。若后台缺少 ¥15–¥20 以内的单月试错档，用户需一次性承担约 ¥67 级别的年付试错门槛。
- <strong>优惠码 <code>ll88</code> 与折扣叠加待核实</strong>：档案同步记录了优惠码 <code>ll88</code>（部分同集群资料亦提及季付/年付折扣规则），但 <code>discountEligible</code> 标记为 <code>null</code>。在缺乏完整价格表的情况下，无法从外部确认 <code>¥5.6/月</code> 是原价折算还是折扣后折算，以及 <code>ll88</code> 是否适用于所有周期，下单前必须在结算页实填核验。
- <strong>60GB 配额与站内全谱系对照</strong>：对比同站拥有完整多档表的百元内年付产品，例如 [小明 Cloud](/brands/xiaoming-cloud/) 的 <code>365天-600G（¥20）</code> 与 <code>365天-2000G（¥40）</code> 属于 <strong>全年总流量不重置（<code>annual_total</code>）</strong>，而榴莲云属于每月重置 60GB；对比商业第 01 位 [光速云](/brands/guangsuyun/) 轻量版（¥99/年·69GB/月，每百 GB 约 ¥11.96，明确 <code>1x</code> 倍率与 6 份实测图）或第 06 位 [星岛梦](/brands/xingdaomeng/)（¥96/年·60GB/月，完整 9 档表＋8/11 截图），榴莲云账面单价低出约 ¥2.6–¥4.0/100GB，但缺乏多档选择与倍率透明度。

---

## 四、原始测试证据覆盖度与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表覆盖状态（全面空白）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

按机场塔四大测试批次（<code>2026-07-18/19</code> 晚高峰、<code>2026-08-11</code> 16 家截图包、<code>2026-08-19</code> MiaoKo 三网图、<code>2026-10-19</code> 非晚高峰文字表）逐一盘点，榴莲云在全部四个维度上均为 <strong>零覆盖</strong>（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）。本站严禁把商业第 05 位 [大佬云](/brands/dalaoyun/) 或其余 5.6 元档品牌的任何推测结论套用至榴莲云，亦不作任何未经实测的高可用或高速率书面担保。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="liulianyun" />

据 <code>data/availability.json</code> 记录，榴莲云的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均严格标为 <code>not_tested</code></strong>（说明：“现有资料未提供统一逐项 AI 或流媒体实测数据”）。连厂商自述解锁声明亦未附带，因此任何将其用于 AI 生产力或流媒体追剧的需求，均须购后逐节点实测。

---

## 五、风险提示、关联实体与替代路径

1. <strong>四大核心风险边界</strong>：第一，<strong>协议类型未统一标明</strong>，第三方 <code>v2rayN</code> 与 <code>sing-box</code> 用户导入前需准备现代 Mihomo 客户端兜底；第二，<strong>0 份原始测速截图且 9 项解锁全未实测</strong>，电信、联通、移动晚高峰（<code>20:00–23:00 CST</code>）实际吞吐与丢包率完全未知；第三，<strong>缺完整套餐表、设备上限与倍率留白</strong>，若遇仅限年付且隐藏高倍率扣费，60GB 额度会快速耗尽；第四，无明确公开的退款担保条款，预付前务必以官方后台实际条款为准（可参阅 [退款与售后政策核查](/intel/refund-policies/)）。
2. <strong>关联实体内链与替代对照路径</strong>：
   - <strong>同品牌深度评测</strong>：[阅读 榴莲云 独立深度评测文章](/reviews/liulianyun/)
   - <strong>同价带集群横评</strong>：[5.6 元级低预算五品牌专题横评](/compare/budget-56-tier-comparison/) ｜ [大佬云档案](/brands/dalaoyun/)（#05，同价参考且明文 VLESS） ｜ [闪电鼠档案](/brands/shandianshu/)（#25） ｜ [云界线档案](/brands/yunjiexian/)（#26） ｜ [环球梯档案](/brands/huanqiuti/)（#29）
   - <strong>有实测截图替代参照</strong>：若需要 <code>2026-08-11</code> 实测原图或完整价目表，可对比 [极连云档案](/brands/jilianyun/)（#07，¥18/100GB 月付＋22:46 晚高峰图）、[U1S1 档案](/brands/u1s1/)（#10，¥96/年·60GB/月＋22:33 晚高峰图）或第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋6 份原图）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="榴莲云"
  brand-slug="liulianyun"
  register-url="https://qwerty.liulianyunaff.com#/?code=hS5pvbfE"
  :coupons="['ll88']"
  review-url="/reviews/liulianyun/"
  note="原始URL域名后无斜杠直接#/?code=，按原文保留"
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '榴莲云在机场塔 13 家商业推荐榜内吗？总库编号与当前状态是什么？', a: '不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；榴莲云（Liulianyun）在总库编号 #27，属于“完整品牌库在档（非顶部 13 家商业名单）”的活跃记录（active_record，commercialRank 为 null），信息来源为 user_supplied（src-brand-list-2026-12-08）。机场塔与 Telegram @XXFF555333 均非榴莲云官方客服。' },
  { q: '榴莲云“¥5.6/月（60GB）”可以直接只买单月 5.6 元吗？折合年付总价与每百 GB 成本是多少？', a: '不可以按单月 ¥5.6 零售理解。根据 data/plans.json，榴莲云唯一登记条目 liulianyun-entry 的计费方式明确标为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表按整年预付后均摊到每月的参考价，对应理论年付约 ¥67.2/年（每月重置 60GB，全年合计 720GB，每 100GB 折合成本约 ¥9.33）。后台是否存在低门槛单月付及优惠码 ll88 的具体折后规则，须登录官网收银台核实。' },
  { q: '榴莲云“协议类型品牌资料未统一提供”具体会影响哪些客户端？', a: '在 data/brands.json 中，榴莲云是 5 家 ¥5.6/月 同价位集群里唯一 protocols 为空数组（[]）的品牌，因此 data/compatibility.json 对其采取分级审慎标注：官方自研客户端为 supported，Clash Verge Rev 与 Shadowrocket 为 vendor_reported_supported，v2rayN 保守降级为 unknown，sing-box 系客户端标为 conditional_sub_format。第三方用户建议优先使用最新 Mihomo 内核工具或先核实后台下发格式。' },
  { q: '榴莲云有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试结果吗？', a: '全部为空。榴莲云未收录进 2026-08-11 批次 16 家原始测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图或 2026-10-19 五地区文字记录（hasTextSpeedRecord 为 false）；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。' },
  { q: '为什么榴莲云的原始注册链接域名后面没有斜杠就接 #/?code=？这正常吗？', a: '正常且按原样保留。根据 data/affiliate-links.json 核查备注，榴莲云主入口 https://qwerty.liulianyunaff.com#/?code=hS5pvbfE 在原始入库资料中就是域名后不加斜杠直接拼接 #/?code=，机场塔按“原始 URL 零篡改”原则保留原样并附加提示，切勿手动修改链接结构。' }
]" />
