---
title: 环球梯深度评测：¥5.6/月低预算集群与原始无 Hash 入口保留｜机场塔
shortTitle: 环球梯评测
description: 独立评测环球梯（Huanqiuti）：解析非顶部13家在档定位、年付折算¥5.6/月(60GB/月)计费口径防误解、IEPL+VLESS双端开放记录、无Hash原始注册链接保留原则及实测证据全缺失风险提示。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 环球梯宣传的 ¥5.6/月 是可以按月只充 5.6 元购买吗？
    a: 不是。根据 data/plans.json 标注，¥5.6/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，即按整年一次性预付后的月均摊算（对应约 ¥67.2/年级别，每月重置 60GB），并非支持每月单独支付 ¥5.6 购买单月套餐。且站内目前缺少完整价目表（hasFullPlanTable 为 false），实际年付总额与是否有单月付档位须登录官方面板核实。
  - q: "环球梯在机场塔的商业排名是多少？为什么注册链接里没有 #/ Hash 符号？"
    a: "环球梯（archiveOrder 29）不在 13 家固定商业推荐顺序内（commercialRank 为空），属于非顶部商业库但在档的独立评测品牌（active_record）。其推广链接 https://qwerty.huanqiutiaff.com/?code=9I4KRNPH 在原始资料中就不带 #/ Hash 路由，机场塔按原文原样保留以确保与原始建档完全一致，切勿自行改写 URL。"
  - q: 环球梯支持 Clash Verge Rev、Shadowrocket 或 v2rayN 第三方订阅吗？
    a: 品牌资料记载支持自研客户端与第三方订阅导入，并写明了 IEPL 专线与 VLESS 协议。在兼容性矩阵中，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。
  - q: 环球梯有 8/11 实测截图、10/19 文字测速或 ChatGPT/Netflix 解锁数据吗？
    a: 全部缺失。环球梯既没有 2026-08-11 MAI-TEST-BOT 测速截图，也没有 2026-10-19 文字测速记录；在可用性矩阵中，ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标记为 not_tested（未实测）。
  - q: 环球梯和同站的小明 Cloud 同样属于低预算档，两者计费口径有什么关键区别？
    a: 环球梯的 ¥5.6/月 折算档属于“按月重置 60GB”的年付折算参考口径；而同站小明 Cloud 的 ¥20/365天 600GB 与 ¥40/365天 2000GB 属于“全年总流量包”口径（而非每月 600GB），且两家均不在 13 家商业推荐榜内，挑选低预算机场时务必看清是“每月重置”还是“全年总量”以及是否支持先月付试水。
---

# 环球梯（Huanqiuti）独立评测：¥5.6/月低预算集群与原始无 Hash 入口保留

> <strong>评测核心（Answer-First）</strong>：<strong>环球梯（Huanqiuti）</strong>在机场塔全站档案库中位列第 29 号，<strong>不在 13 家固定商业推荐榜之内</strong>，归入在档独立评测（`active_record`）。品牌资料记载自 2024 年起运营，主打 <strong>IEPL 专线、VLESS 协议、自研端与第三方订阅双支持</strong>，优惠码为 `HQ66`。其核心价格线索为 <strong>年付折算约 `¥5.6/月`（`60GB/月` 每月重置，折算约 `¥9.33/100GB`）</strong>，但需高度警惕该口径属于<strong>年付月均摊算参考</strong>而非按月 ¥5.6 单买，且站内缺乏完整多档价格表。此外，环球梯原始注册 URL（`https://qwerty.huanqiutiaff.com/?code=9I4KRNPH`）<strong>不带 `#/` Hash 符号，站方严格按原文保留</strong>；目前站内缺少其全部测速截图、文字测速与 AI/流媒体解锁实证，选型须严守“先核实面板在售月付、绝不盲目直接年付”的风控底线。

<InfrastructureSnapshot brand-slug="huanqiuti" />

---

## 一、品牌背景、非商业位序与原始 URL 留痕规范

在机场塔（`https://jichangt.homes`）33 家建档品牌中，第 25–32 位区间聚集了多家定位极致低价预算或细分小众线路的在档品牌，<strong>环球梯（`huanqiuti`）</strong>即位于第 29 号（`archiveOrder: 29`，`commercialRank: null`）。它不参与前 13 位商业固定展示顺位，站内对其所有档案的收录原则均以“忠实还原原始提交资料、明确暴露实证空白”为第一准则。

审视环球梯的基础档案（`data/brands.json` 与 `data/affiliate-links.json`），有两项细节非常值得记录：
1. <strong>无 Hash 原始入口严格保真</strong>：在机场塔收录的多数 V2Board / 常见机场面板推广链接中，URL 往往带有 `/#/?code=...` 或 `/#/register?code=...` 结构；而环球梯的原始注册链接 `https://qwerty.huanqiutiaff.com/?code=9I4KRNPH` 并不包含 `#/` Hash 片段。站方在 `affiliate-links.json` 中特别附注 `原始URL不带Hash，按原文保留`，既防止人工或脚本误改跳转路径导致邀请码失效，也体现了档案溯源的严肃性。
2. <strong>基础字段信息颗粒度有限</strong>：环球梯资料明确记载了 <strong>2024 年运营</strong>、<strong>IEPL 专线</strong>、<strong>VLESS 协议</strong> 以及支持 <strong>自研端与第三方订阅</strong>；但对于同时在线设备数上限（`deviceLimit`）、流量倍率（`trafficMultiplier`）、标称带宽上限（`nominalBandwidth`）、节点覆盖国家/地区列表（`regions`）以及结算面板支付渠道（`paymentMethods`），当前档案均为 `null` 或空值。对于依赖特定地区节点（如台湾、日本冷门落地）或需要明确不限设备数的用户而言，这些空白字段必须登录其后台面板后逐一核实。

---

## 二、¥5.6/月折算口径拆解与低预算集群横向对比

在 `data/plans.json` 中，环球梯的 `hasFullPlanTable` 为 `false`，仅收录了 1 条类型为 <strong>`entry_reference_only`</strong> 的年付折算参考：

| 参考条目名称 | 计费口径类型 | 折算参考价 | 流量额度与重置方式 | 折算每 GB 成本 | 折算每 100GB 成本 | 消费误区与审计警示 |
|---|---|---:|---|---:|---:|---|
| <strong>年付折算入门参考（缺完整表）</strong> | `yearly_monthly_equiv_ref` | ¥5.60 / 月 | 60GB/月（每月重置） | ¥0.093 / GB | <strong>¥9.33 / 100GB</strong> | <strong>非按月付 ¥5.6</strong>；需一次性付整年费用，且缺月付/高阶表 |

针对低预算机场消费者最容易踩中的三个概念陷阱，这里给出逐条拆解：
1. <strong>“年付折算 ¥5.6/月”不等于“每月花 ¥5.6 随用随停”</strong>：按 ¥5.6 × 12 个月估算，实际一次性年付预付款项大约在 ¥67.2 上下（具体精确定价及能否叠加优惠码 `HQ66` 以官网商城页面为准）。虽然 ¥67 元级别的年付总额看起来不高，但一旦缺乏月付小额试错渠道或未提前实测本地宽带连通性，整年订阅若在数月后出现线路拥塞、节点缩水或运维停摆，资金同样无法退回，详见 [退款与售后政策核查](/intel/refund-policies/)。
2. <strong>与同站低预算集群的计费口径对照</strong>：在机场塔 [低预算 5.6 元档横向对比](/compare/budget-56-tier-comparison/) 与同站档案内，不同超低价品牌的计费逻辑差异很大——例如同样在档案库中但不在 13 家商业榜内的 <strong>小明 Cloud（`xiaoming-cloud`）</strong>，其 `365天 ¥20/600G` 与 `¥40/2000G` 标注的是 <strong>全年总流量</strong>（用完即止，而非每月重置 600G）；而环球梯此处记录的则是 <strong>每月重置 60GB（12 个月累计理论可用 720GB）</strong>。两者虽然都主打低总价门槛，但“每月 60GB 限额”与“全年 600GB 自由分配”适合截然不同的使用节奏：前者适合每月稳定轻量浏览，后者适合某几个月集中下载、其他月份极少使用的波峰波谷型用户。
3. <strong>为何不将 ¥9.33/100GB 直接等同于“高性价比 IEPL”</strong>：按每 100GB 仅 ¥9.33 计算，环球梯的账面流量单价几乎只有常规 ¥20–¥25 月付 IEPL 机场（约 ¥15–¥16.7/100GB）的六成。但在机场行业中，极低单价的专线标签往往伴随着“部分节点共享负载较高”、“存在未标注的高倍率专线分组”或“实际仅有少数地区直连/公网中转混用”的潜在可能。在没有看到站内任何测速图和实测数值前，账面单价低绝不等于真实体验优于高价专线。

---

## 三、性能证据现状

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

把环球梯的客观测试档案摊开来看，其性能维度的透明度目前处于 <strong>完全空白状态</strong>：
1. <strong>无 2026-08-11 测速截图（`screenshotEvidenceIds: []`）</strong>：环球梯未被纳入 `2026-08-11` 的 16 家 `MAI-TEST-BOT` 实测批处理包，也无 `MiaoKo` 或其他测试 bot 的补测截图。
2. <strong>无 2026-10-19 文字测速记录（`hasTextSpeedRecord: false`）</strong>：在 `data/performance.json` 中，没有任何一条环球梯的香港、台湾、新加坡、日本或美国延迟/下载参考值。
3. <strong>编辑部中立原则</strong>：正因为既无原始截图也无文字记录，机场塔严禁在此用“应该能跑 200Mbps”或“IEPL 专线延迟肯定低于 50ms”等模版式推论词句误导读者。所有速度表现、丢包率与晚高峰可用性，全部属于未验证未知数。

---

## 四、客户端兼容与可用性边界

- <strong>订阅与客户端政策</strong>：品牌资料记载支持第三方订阅导入，但具体节点新协议兼容性仍以订阅下发格式为准。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（品牌资料声明不等于独立逐节点实拍验证）。

<ServiceAvailabilityMatrix brand-slug="huanqiuti" />

从兼容性与可用性矩阵中，可以看到环球梯呈现出“端侧开放声明完整、内容解锁实测全空”的鲜明反差：
1. <strong>支持自研与第三方主流订阅生态</strong>：品牌资料明确标注拥有自研端（`proprietaryClient: supported`）并开放第三方订阅（`supportsThirdPartySub: true`），结合 `VLESS` 协议标签，在兼容性矩阵中 <strong>Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 `vendor_reported_supported`</strong>，而 <strong>sing-box 系客户端标记为 `conditional_sub_format`</strong>（需注意部分新版 VLESS/Reality/参数格式在不同客户端内核下可能需核对订阅转换或原生兼容）。如果您习惯用小火箭或 Clash Verge Rev 管理多机场备用订阅，至少在理论协议框架上具备导入基础。
2. <strong>AI 与流媒体解锁全部 `not_tested`</strong>：不同于还会做厂商自述的同行，环球梯在 `data/availability.json` 中的 9 大平台（ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify）<strong>全部标为 `not_tested`</strong>，且说明“现有资料未提供统一逐项 AI 或流媒体实测数据”。如果您购买的核心目标是解锁流媒体原生区或稳定使用 Claude/Gemini，绝不能依赖该低价年付去赌解锁率。

---

## 五、适用人群、风控提醒与常见问答

<strong>可能考虑关注环球梯的场景</strong>：
- 已经拥有成熟主力专线（如 [光速云](/reviews/guangsuyun/) 等有实测证据的服务商），仅想低预算寻找一条支持第三方 Clash/Shadowrocket 导入的轻度备用路线做研究验证；
- 熟悉面板操作、能够接受登录后自行核验是否存在单月付试错档位再做决定。

<strong>明确不建议优先选择的场景</strong>：
- 寻找唯一主力工作梯、重度依赖晚高峰稳定低延迟会议或海外 AI 高频协作的用户；
- 认为“¥5.6/月”就能按月付试错、或者要求购买前必须先看清多张带时间戳测速截图与流媒体解锁报告的用户。

<strong>下单前 4 项严格自保核对</strong>：
1. 仅通过原始保留入口 `https://qwerty.huanqiutiaff.com/?code=9I4KRNPH` 访问（勿自行修改 URL 中的无 Hash 路径），注册后第一时间核查商城是否有低总价月付档；
2. 确认官网实际的年付总价与优惠码 `HQ66` 的折扣适用条件，避免误以为可按月付 ¥5.6 充值；
3. 检查后台节点列表是否标明了地区覆盖范围（香港/日本/新加坡/美国等）以及是否有 2x/3x 高倍率说明、设备在线数限制；
4. 查阅相关低预算横向资料：[查看 环球梯 完整结构化档案与套餐明细表](/brands/huanqiuti/) · [低预算 5.6 元档横向对比](/compare/budget-56-tier-comparison/) · [进入四品牌横向对比工具](/tools/#brand-compare)。

<AffiliateCta
  brand-name="环球梯"
  brand-slug="huanqiuti"
  register-url="https://qwerty.huanqiutiaff.com/?code=9I4KRNPH"
  :coupons="['HQ66']"
  review-url="/reviews/huanqiuti/"
  note="原始URL不带Hash，按原文保留"
/>

<FaqAccordion :items="[
  { q: '环球梯宣传的 ¥5.6/月 是可以按月只充 5.6 元购买吗？', a: '不是。根据 data/plans.json 标注，¥5.6/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，即按整年一次性预付后的月均摊算（对应约 ¥67.2/年级别，每月重置 60GB），并非支持每月单独支付 ¥5.6 购买单月套餐。且站内目前缺少完整价目表（hasFullPlanTable 为 false），实际年付总额与是否有单月付档位须登录官方面板核实。' },
  { q: '环球梯在机场塔的商业排名是多少？为什么注册链接里没有 #/ Hash 符号？', a: '环球梯（archiveOrder 29）不在 13 家固定商业推荐顺序内（commercialRank 为空），属于非顶部商业库但在档的独立评测品牌（active_record）。其推广链接 https://qwerty.huanqiutiaff.com/?code=9I4KRNPH 在原始资料中就不带 #/ Hash 路由，机场塔按原文原样保留以确保与原始建档完全一致，切勿自行改写 URL。' },
  { q: '环球梯支持 Clash Verge Rev、Shadowrocket 或 v2rayN 第三方订阅吗？', a: '品牌资料记载支持自研客户端与第三方订阅导入，并写明了 IEPL 专线与 VLESS 协议。在兼容性矩阵中，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。' },
  { q: '环球梯有 8/11 实测截图、10/19 文字测速或 ChatGPT/Netflix 解锁数据吗？', a: '全部缺失。环球梯既没有 2026-08-11 MAI-TEST-BOT 测速截图，也没有 2026-10-19 文字测速记录；在可用性矩阵中，ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标记为 not_tested（未实测）。' },
  { q: '环球梯和同站的小明 Cloud 同样属于低预算档，两者计费口径有什么关键区别？', a: '环球梯的 ¥5.6/月 折算档属于“按月重置 60GB”的年付折算参考口径；而同站小明 Cloud 的 ¥20/365天 600GB 与 ¥40/365天 2000GB 属于“全年总流量包”口径（而非每月 600GB），且两家均不在 13 家商业推荐榜内，挑选低预算机场时务必看清是“每月重置”还是“全年总量”以及是否支持先月付试水。' }
]" />
