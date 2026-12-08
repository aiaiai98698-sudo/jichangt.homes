---
title: 宇宙云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 宇宙云档案
description: 宇宙云（YuzouCloud）完整历史归档品牌档案：总库#18、historical历史归档（停止现役推荐），现存96元/年起缺月流量（null）与完整套餐表、2026-08-11 21:04 CST 晚高峰 VLESS 原图溯源、evt-001 风险台账及客户端/解锁全部 unknown 边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 宇宙云目前还在机场塔推荐购买名单内吗？为什么标注为 historical 历史归档？
    a: "不在，且已停止现役推荐。宇宙云（YuzouCloud）在总库编号 #18，是机场塔 4 家明确划定的 historical 历史归档品牌之一（另三家为灵动云、浪网、边缘节点），不在 13 家固定商业推荐榜内。依据风险台账 evt-001，该品牌现存文字仅见 ¥96/年起步与历史片段，关键的月流量配额（null）、完整在售套餐表（planCount 为 0）、客户端开放政策与 AI/流媒体数据全部无法确定，因此必须严格隔离并停止现役推荐。机场塔与 Telegram @XXFF555333 均非宇宙云官方客服。"
  - q: 宇宙云既有一张 2026-08-11 21:04 CST 的晚高峰测速图，为什么依然不能算作现役推荐？
    a: 在机场塔合规准则中，单张历史时间点的测试截图不能替代完整的在售规格与可持续运维核验。ev-yuzoucloud-0811 原图（SHA-256 3ABBBFBF...）仅能证明 2026-08-11 21:04:24 CST 时测速端抓取过其 VLESS 节点状态（且 reviewStatus 为 review-required），但我们依然不知道 ¥96/年到底包含每月多少 GB 流量、是否支持 Clash 订阅、以及 2026 年 12 月之后是否正常售卖，因此不得将其放回现役榜单。
  - q: 宇宙云历史资料的“¥96/年起”每月给多少流量？优惠码 YUZHOU553 还有效吗？
    a: "每月流量未知（trafficGb: null，trafficReset: unknown）。在 data/price-history.json 中，yuzoucloud-entry 标为 historical，未写明单月配额或是否限制总流量，亦无完整多档套餐表；优惠码 YUZHOU553 来源于历史新用户 8 折记录，当前是否依然适用及是否存在现役续费变化均未核实，不可按现役报价核算单位成本。"
  - q: 宇宙云支持 Clash Verge Rev、Shadowrocket 或专属客户端吗？
    a: 全部未知（unknown）。data/brands.json 中宇宙云的 hasProprietaryClient 与 supportsThirdPartySub 均为 null，data/compatibility.json 五项兼容指标（专属端、Clash Verge Rev、Shadowrocket、v2rayN、sing-box）全部标记为 unknown，不可默认归入 Clash 兼容机场。
  - q: 如果原本关注 ¥96/年 档位或晚高峰实测截图，有哪些现役在档的替代品牌？
    a: 建议转向拥有 active_record 现役状态、完整套餐表与 2026-08-11 晚高峰原图的品牌：例如商业第 10 位 U1S1（¥96/年·60GB/月，含 22:33:29 CST 晚高峰原图与完整 5 档表）、商业第 07 位极连云（¥18/月·100GB，含 22:46:50 CST 晚高峰图且明确支持 Clash）、商业第 01 位光速云（轻量版 ¥99/年·69GB/月，含 6 份三网及 70 节点解锁原图）或非商业在档的无忧链接（7/18 21:40/21:47 双晚高峰截图）。
---

# 宇宙云（YuzouCloud）品牌结构化档案

> <strong>档案摘要与历史隔离声明（Answer-First）</strong>：宇宙云（YuzouCloud，`yuzoucloud`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#18</strong>，当前定位为 <strong><code>historical</code> 历史归档品牌（不参与在售榜，已停止现役主力推荐）</strong>，与 [灵动云](/brands/lingdongyun/)、[浪网](/brands/wavenet/)、[边缘节点](/brands/edgenova/) 同属全库 4 家历史隔离实体。现有档案仅保留 <code>¥96/年起</code> 历史年付参考（<strong>月流量额度为 <code>null</code>、在售套餐 <code>planCount: 0</code></strong>）、三网优化(历史资料)、<code>VLESS</code>、<code>60+ 节点(历史资料)</code>、历史新用户 8 折码 <code>YUZHOU553</code>，以及一张拍摄于 <strong><code>2026-08-11 21:04:24 CST</code> 晚高峰</strong>的 <code>VLESS</code> 原始测速图（<code>ev-yuzoucloud-0811</code>，<code>reviewStatus: review-required</code>）。鉴于关键流量参数、完整定价、客户端政策与 AI/流媒体信息全数缺失（风险事件 <code>evt-001</code>），本档案严格保留历史隔离标识与 <code>:is-historical="true"</code> 锁定态，仅作历史证据考证，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="yuzoucloud" />

---

## 一、基础实体编号、历史隔离定位与风险台账核查

在机场塔 Signal Tower 架构中，编号 <code>#18</code> 曾处于前中段建档序号，但依据“时间失效与残缺资料隔离原则”，编辑部在 <code>2026-12-08</code> 审计中明确将其 `operationStatus` 与 `dataStatus` 均置为 <strong><code>historical</code></strong>（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。即使它保留了一张 8/11 截图，也绝不破例回归现役推荐序列。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与历史隔离边界 |
|---|---|---|---|
| <strong>实体编号与隔离状态</strong> | 总库 #18 / <strong>历史归档（<code>historical</code>，停止现役推荐）</strong> | <code>historical</code> | 风险台账 <code>evt-001</code>；不在 13 家商业榜亦不在现役在档列 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>foundedYear: null</code>） | <code>unknown</code> | 缺乏明确的创立年份与长期连续运营证明 |
| <strong>标称线路与协议</strong> | 三网优化(历史资料) / <code>VLESS</code> | <code>historical</code> / <code>measured</code> | 8/11 截图实测协议亦显示为 <code>VLESS</code>，两者相互印证 |
| <strong>节点规模（历史资料）</strong> | 60+ 节点(历史资料) | <code>historical</code> | 未列出具体国家/地区分布明细 |
| <strong>设备限制、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | 并发设备上限、扣费倍率与入口带宽均未记载 |
| <strong>支付方式资料</strong> | 未详列（<code>paymentMethods: []</code>） | <code>unknown</code> | 无法确认支持的结算渠道与售后规则 |
| <strong>资料记载优惠码</strong> | <code>YUZHOU553</code>（历史新用户 8 折） | <code>historical</code> | 推广链接 <code>status: historical</code>，页面组件强制锁定历史态 |

<RiskEventTimeline brand-slug="yuzoucloud" />

---

## 二、客户端兼容未知边界与历史架构特征

1. <strong>三网优化(历史资料)与 VLESS 特征</strong>：宇宙云历史档案记载“三网优化(历史资料)”及“60+ 节点(历史资料)”，但并未提供具体的三网测试图（如 8/19 MiaoKo 三网对比）或分地区节点表，且未标明创立年份与运维变更史。唯一得到旁证的技术字段是 <code>VLESS</code> 协议——既存在于文字建档字段，又直接出现在 <code>2026-08-11 21:04:24 CST</code> 测试截图中。
2. <strong>订阅与客户端全部未知（<code>unknown</code>）</strong>：据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容。宇宙云的 <strong><code>proprietaryClient</code>（专属客户端）、<code>clashVergeRev</code>、<code>shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 五项兼容字段全部标记为 <code>unknown</code></strong>。在不能确认订阅导出是否开放、或是否必须安装未知专属软件前，用户无法判断能否接入桌面端或路由器设备。

---

## 三、历史价格考证与缺失流量（`null`）的审计红线

> 该品牌当前无确认在售标准套餐表（<code>planCount: 0</code>），请查看下方历史归档记录。本档案严格停止将其列入任何现役比价排序。

<PriceHistoryTimeline brand-slug="yuzoucloud" />

按 <code>data/price-history.json</code> 核对，宇宙云仅留存 <strong>1 条历史价格记录（<code>historicalPlanCount: 1</code>）</strong>，无任何月付、季付、半年付或高阶大流量套餐的详表记录：

| 历史参考条目 | 计费周期 | 历史标价 | 月流量额度 | 重置周期 | 单位流量成本 | 数据状态与审计红线 |
|---|---|---|---|---|---|---|
| 历史年付起价参考（缺流量与完整表） | 年付（<code>yearly</code>） | ¥96 | <strong><code>null</code>（缺失）</strong> | 未知（<code>unknown</code>） | <strong>无法核算</strong> | <code>historical</code>（严禁臆测补填 GB 数） |

- <strong>为什么绝不估算“¥96/年”的每百 GB 单价？</strong>：因为月流量配额（<code>trafficGb</code>）与重置规则（<code>trafficReset</code>）均为缺失状态。按机场塔“宁可留白 `null`、绝不编造数字”的审计原则，我们不知道这 ¥96/年对应的是每月 30GB、50GB 还是 100GB，也无法验证历史优惠码 <code>YUZHOU553</code>（历史新用户 8 折，若套用理论约 ¥76.8）在当期是否依然生效，因此彻底停止现役推荐与比价参与。

---

## 四、<code>2026-08-11 21:04:24 CST</code> 原始测速截图溯源与可用性空白

### 1. 原始测速与解锁截图证据

<EvidenceLightbox brand-slug="yuzoucloud" />

在全部 4 家 <code>historical</code> 历史归档品牌中，<strong>宇宙云是唯一留有一份原始测速截图（<code>ev-yuzoucloud-0811</code>）的实体</strong>：
- <strong>图片元信息（<code>data/evidence-assets.meta.json</code>）</strong>：原图文件名 <code>宇宙云-节点测速实测.png</code>（<code>1122 × 1402</code>），SHA-256 为 <code>3ABBBFBF0E42F4B01AB0DFCDBB097BCF31EF547953C2875E1FDAFB132892C84A</code>，属 <code>batch-2026-08-11</code> 批次；
- <strong>测试环境与时间窗</strong>：拍摄于 <strong><code>2026-08-11 21:04:24+08:00</code></strong>（精确落入 <code>peak_hours</code> 晚高峰窗口），测试工具族为 <strong><code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code></strong>，显示协议为 <strong><code>VLESS</code></strong>，审校标记为 <strong><code>review-required</code></strong>；
- <strong>必须遵守的三重证据边界</strong>：第一，该图记录的是 2026 年 8 月 11 日单晚单后端的快照，不代表当前仍在正常运营或所有地区宽带表现；第二，该图仅包含延迟、吞吐与 UDP/NAT 字段并如实保留异常值，<strong>未测试任何 AI 或流媒体解锁</strong>；第三，未附带机读 CSV/JSON 文件，不得目测拼凑平均速度排名，亦无 <code>10/19</code> 文字速率记录（<code>hasTextSpeedRecord: false</code>）。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="yuzoucloud" />

据 <code>data/availability.json</code> 记录，宇宙云的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>unknown</code></strong>（说明：“历史档案未提供完整 AI 与流媒体逐项说明”）。

---

## 五、历史隔离提示、关联实体与现役替代路径

1. <strong>停止现役推荐合规重申</strong>：对于搜索到“宇宙云”旧资料的读者，本站明确建议<strong>不要依据残缺的 ¥96/年历史起价直接预付</strong>。历史档案保留原推广链接及 <code>YUZHOU553</code> 仅用于档案完整性核查，组件已启用 <code>:is-historical="true"</code> 历史隔离标记，请勿误解为当期主推入口。
2. <strong>关联实体内链与现役替代路径</strong>：
   - <strong>同品牌深度考证</strong>：[阅读 宇宙云 独立历史考证评测](/reviews/yuzoucloud/)
   - <strong>其余 3 家历史归档对照</strong>：[灵动云档案](/brands/lingdongyun/)（#31，29 档历史价与 7 月分化摘要） ｜ [浪网档案](/brands/wavenet/)（#32，入门流量缺字 <code>null</code>） ｜ [边缘节点档案](/brands/edgenova/)（#33，18 档历史价与周期倒挂）
   - <strong>现役同预算或晚高峰有图替代</strong>：[U1S1 档案](/brands/u1s1/)（#10，现役 <code>active_record</code>，同样 ¥96/年·60GB/月＋8/11 22:33 晚高峰截图） ｜ [极连云档案](/brands/jilianyun/)（#07，¥18/月·100GB＋8/11 22:46 晚高峰截图） ｜ [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋6 份原图）
   - <strong>站内合规记录与工具</strong>：[历史归档与服务记录总览](/intel/service-records/) ｜ [前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="宇宙云"
  brand-slug="yuzoucloud"
  register-url="https://wzjc.yuzoucloud.cc/#/?code=yrThwMP1"
  :coupons="['YUZHOU553']"
  review-url="/reviews/yuzoucloud/"
  :is-historical="true"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '宇宙云目前还在机场塔推荐购买名单内吗？为什么标注为 historical 历史归档？', a: '不在，且已停止现役推荐。宇宙云（YuzouCloud）在总库编号 #18，是机场塔 4 家明确划定的 historical 历史归档品牌之一（另三家为灵动云、浪网、边缘节点），不在 13 家固定商业推荐榜内。依据风险台账 evt-001，该品牌现存文字仅见 ¥96/年起步与历史片段，关键的月流量配额（null）、完整在售套餐表（planCount 为 0）、客户端开放政策与 AI/流媒体数据全部无法确定，因此必须严格隔离并停止现役推荐。机场塔与 Telegram @XXFF555333 均非宇宙云官方客服。' },
  { q: '宇宙云既有一张 2026-08-11 21:04 CST 的晚高峰测速图，为什么依然不能算作现役推荐？', a: '在机场塔合规准则中，单张历史时间点的测试截图不能替代完整的在售规格与可持续运维核验。ev-yuzoucloud-0811 原图（SHA-256 3ABBBFBF...）仅能证明 2026-08-11 21:04:24 CST 时测速端抓取过其 VLESS 节点状态（且 reviewStatus 为 review-required），但我们依然不知道 ¥96/年到底包含每月多少 GB 流量、是否支持 Clash 订阅、以及 2026 年 12 月之后是否正常售卖，因此不得将其放回现役榜单。' },
  { q: '宇宙云历史资料的“¥96/年起”每月给多少流量？优惠码 YUZHOU553 还有效吗？', a: '每月流量未知（trafficGb: null，trafficReset: unknown）。在 data/price-history.json 中，yuzoucloud-entry 标为 historical，未写明单月配额或是否限制总流量，亦无完整多档套餐表；优惠码 YUZHOU553 来源于历史新用户 8 折记录，当前是否依然适用及是否存在现役续费变化均未核实，不可按现役报价核算单位成本。' },
  { q: '宇宙云支持 Clash Verge Rev、Shadowrocket 或专属客户端吗？', a: '全部未知（unknown）。data/brands.json 中宇宙云的 hasProprietaryClient 与 supportsThirdPartySub 均为 null，data/compatibility.json 五项兼容指标（专属端、Clash Verge Rev、Shadowrocket、v2rayN、sing-box）全部标记为 unknown，不可默认归入 Clash 兼容机场。' },
  { q: '如果原本关注 ¥96/年 档位或晚高峰实测截图，有哪些现役在档的替代品牌？', a: '建议转向拥有 active_record 现役状态、完整套餐表与 2026-08-11 晚高峰原图的品牌：例如商业第 10 位 U1S1（¥96/年·60GB/月，含 22:33:29 CST 晚高峰原图与完整 5 档表）、商业第 07 位极连云（¥18/月·100GB，含 22:46:50 CST 晚高峰图且明确支持 Clash）、商业第 01 位光速云（轻量版 ¥99/年·69GB/月，含 6 份三网及 70 节点解锁原图）或非商业在档的无忧链接（7/18 21:40/21:47 双晚高峰截图）。' }
]" />
