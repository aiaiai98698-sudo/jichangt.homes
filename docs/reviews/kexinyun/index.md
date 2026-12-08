---
title: 可信云深度评测：“缺乏AI/流媒体统一实测”的中立声明与 8-11 截图日期复核提醒｜机场塔
shortTitle: 可信云评测
description: 独立评测可信云（KexinYun）：解读非顶部13家在档定位、¥25/150GB IEPL+VLESS 第三方客户端生态、8/11截图底部缺年月日标review-required（evt-009）考证，以及全项AI/流媒体not_tested中立边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 可信云在机场塔 13 家商业推荐榜内吗？创立年份和优惠码是什么？
    a: 不在 13 家固定商业推荐顺序内。可信云（archiveOrder 22，commercialRank 为空）属于非顶部商业库但在档独立评测的品牌（active_record）。品牌资料记载自 2024 年起运营，主打 IEPL 专线、VLESS 协议与第三方客户端，入门月付参考为 ¥25/月 150GB，优惠码为 kkk333。
  - q: 为什么可信云的 8/11 测速截图被机场塔标注为“底部缺年月日”和 review-required？
    a: 站方合规审计检查原图（ev-kexinyun-0811）时发现，截图底部仅清晰印有时间“15:32:35 CST”，未能完整显示具体年月日。按站点 manifest 规范，其 dateConfidence 标记为 date-inferred-from-batch-time-visible-in-image（暂按同压缩包批次推记为 2026-08-11），并专门登记风险事件 evt-009（review-required），提示发布及阅读时必须保留日期复核声明，绝不假装完美无缺。
  - q: 可信云能解锁 ChatGPT、Claude、Gemini、Netflix 或 TikTok 吗？
    a: 未知。可信云在原始资料中罕见地附注了“AI 与流媒体目前缺乏统一实测数据，应保持中性描述”，因此在 data/availability.json 中全部 9 项平台（ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify）均标为 not_tested，不得夸大宣传其解锁能力。
  - q: 可信云提供专属客户端吗？支持 Clash Verge Rev 和 Shadowrocket 吗？
    a: 资料中未记录专属自研客户端（hasProprietaryClient 为 false，compatibility.json 中 proprietaryClient 为 not_reported），而是明确支持第三方订阅导入（supportsThirdPartySub 为 true）。Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。
  - q: 可信云在站内有完整的季付、年付或不限时按量套餐表吗？
    a: 目前没有。可信云在 data/plans.json 中的 hasFullPlanTable 为 false，仅收录了 1 条 status 为 entry_reference_only 的入门月付参考（¥25/月 150GB，折算 ¥16.67/100GB）。更多周期与流量档位须登录官方后台商城核实。
---

# 可信云（KexinYun）独立评测：“缺乏AI/流媒体统一实测”的中立声明与 8-11 截图日期复核提醒

> <strong>评测核心（Answer-First）</strong>：<strong>可信云（KexinYun）</strong>在机场塔全站档案库中位列第 22 号，<strong>不在 13 家固定商业推荐榜之列</strong>，归入在档独立评测（`active_record`）。品牌资料记载自 2024 年起运营，主打 <strong>IEPL 专线、VLESS 协议与第三方客户端生态（未见专属自研客户端记录）</strong>，入门月付参考为 <strong>¥25/月 150GB</strong>（折算 ¥16.67/100GB），优惠码为 `kkk333`。它在站内档案中以“极端诚实的中立与证据边界”著称：一方面，原始资料主动附注 <strong>“AI 与流媒体目前缺乏统一实测数据，应保持中性描述”</strong>；另一方面，<strong>其 `2026-08-11` 测速截图底部仅清晰印有 `15:32:35 CST` 而未完整显示年月日</strong>，站方严格遵守 manifest 规范与风险事件 `evt-009` 将其标注为 `review-required`，明确提示复核原始测试日期。同时，该品牌缺少完整多档价目表与 10/19 文字测速记录，购买前须实测验证。

<InfrastructureSnapshot brand-slug="kexinyun" />

---

## 一、品牌背景、技术定位与第三方生态特征

可信云（`kexinyun`）是站内第 22 号在档品牌（`commercialRank: null`），既没有列入 13 家商业主推榜单，也没有包装出华丽的“千兆全解锁”“零延迟”广告词。从 `data/brands.json` 的结构化记录看，它的核心特征非常朴素且偏向原生代理工具用户：

1. <strong>运营年份与定位</strong>：资料记载自 <strong>2024 年</strong>起运营，与极连云、隐形人、环球梯同属 2024 年建档梯队，但信息完整度介于“有入库测试图”与“缺全量套餐表”之间。
2. <strong>罕见的纯第三方客户端路线（`hasProprietaryClient: false`）</strong>：与本组评测中大多数锁死在“专属一键客户端”的品牌（如灵猫网络、Firefly、全球云、隐形人）截然不同，可信云没有登记专属自研客户端，而是直接主打 <strong>第三方客户端订阅生态（`supportsThirdPartySub: true`）</strong>。对已经熟练使用 Clash Verge Rev、Shadowrocket 或 v2rayN 的用户而言，无需额外在电脑或手机上安装未知闭源客户端，在软件隐私信任与规则自定义自由度上具有明显优势。
3. <strong>协议线索与空白参数</strong>：文字资料标称采用 <strong>IEPL 专线</strong> 与 <strong>VLESS 协议</strong>，但在 `ev-kexinyun-0811` 测速截图中，测速端识别并运行的协议为 <strong>Shadowsocks</strong>。这种混合或兼容映射模式说明其订阅池在第三方通用工具下具备一定的协议兼容性。不过，其设备同时在线数量上限（`deviceLimit`）、流量倍率（`trafficMultiplier`）、标称带宽上限（`nominalBandwidth`）、节点覆盖地区清单（`regions`）以及付款方式（`paymentMethods`）在现有档案中均为空白或 `null`，须注册登录后在面板内进一步核对。

---

## 二、¥25/150GB 入门成本核算与价目表缺口对比

在 `data/plans.json` 中，可信云的 `hasFullPlanTable` 为 `false`，仅收录了 1 条类型为 <strong>`entry_reference_only`（入门月付参考）</strong> 的价格数据：

| 参考套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均费用 | 折算每 GB 成本 | 折算每 100GB 成本 | 归档边界与对照评述 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>入门月付参考（缺完整表）</strong> | 月付 | ¥25.00 | 150GB（每月重置） | ¥25.00 / 月 | ¥0.167 / GB | <strong>¥16.67 / 100GB</strong> | 仅收录入门月付参考，缺季/年/大流量/不限时包 |

把这个 `¥25/150GB`（`¥16.67/100GB`）放到机场塔同价位段做一次横向标尺对照，立刻能看清它的竞争处境：
1. <strong>与同价位（¥25/月）品牌对比</strong>：
   - 商业第 01 位 [光速云](/reviews/guangsuyun/) 极速版同样售价 `¥25/月`，但给到 <strong>168GB</strong>（`¥14.88/100GB`），且同时支持自研端与 Clash/Shadowrocket 第三方订阅，并配有 6 份以上跨网实拍图与 7 档完整价格表；
   - 同属非顶部商业库的 [灵猫网络 Small](/reviews/civetnet/) 与 [Firefly Lite](/reviews/firefly/) 也卖 `¥25/月 150GB`，但这二者的价格与流量和可信云完全一致，区别在于灵猫与 Firefly 均锁死专属客户端而可信云开放第三方订阅。
2. <strong>与更低入门价（¥18–¥20/月）品牌对比</strong>：如果预算卡在 ¥20 以下且同样需要 Clash/Shadowrocket 第三方订阅，商业第 07 位的 [极连云](/reviews/jilianyun/)（¥18/100GB）与第 12 位的 [光年梯](/reviews/guangnianti/)（¥18/110GB，约 ¥16.36/100GB）门槛更低、每百 GB 单价也略低于可信云。
3. <strong>优惠码与面板核验</strong>：站内登记的优惠码为 `kkk333`，未明确标注折扣比例及是否限首月，建议在官方面板结账前填入核实是否减免，并确认商城是否有未在站内建档的季付、年付或不限时流量包。

---

## 三、原始测速与截图证据：8/11 截图日期复核提醒（`evt-009`）

<EvidenceLightbox brand-slug="kexinyun" />

可信云在性能证据方面<strong>没有 `2026-10-19` 文字测速表（`hasTextSpeedRecord: false`）</strong>，唯一的性能档案是 `batch-2026-08-11` 压缩包内的原始截图 `ev-kexinyun-0811`。正是这张截图，最能体现机场塔的数据审计原则：

1. <strong>为什么被单独标记 `evt-009` 与 `review-required`？</strong>
   - 根据 `data/evidence.json` 与 `data/risk-events.json` 的 `evt-009`（`evidence_review_notice`）记录，技术人员在核查 `可信云-节点测速实测.png`（SHA-256 哈希完整存证）时，发现该截图底部<strong>仅清晰打印了时间 `15:32:35 CST`，而完整的年月日字符未在图内清晰显现</strong>。
   - 按照站内反造假与严谨溯源规范，编辑部既没有人为 PS 补字，也没有隐瞒瑕疵，而是将 `dateConfidence` 明确写为 `date-inferred-from-batch-time-visible-in-image`（按同批 `2026-08-11` 压缩包测试序列暂推日期为 `2026-08-11`），并在 `reviewNote` 中明文写入 `"Full calendar date should be checked against the original test record before publication."`（发布前须对照原始测试记录复核完整日历日期），提示读者理性审视该图的时间确信度。
2. <strong>时间段与测试环境局限</strong>：即使暂按 `2026-08-11 15:32:35 CST` 采信，下午三点半同样属于工作日非晚高峰窗口，工具为 `MAI-TEST-BOT 2.0.0-dev`（珠海联通 5Gbps 后端、Shadowsocks 口径），且未附带机读 CSV/JSON 原表、未测试任何 AI/流媒体解锁。它不能代替晚高峰 20:00–23:00 的连续稳定性表现。

---

## 四、客户端兼容与可用性边界

- <strong>订阅与客户端政策</strong>：品牌资料记载支持第三方订阅导入，但具体节点新协议兼容性仍以订阅下发格式为准。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（品牌资料声明不等于独立逐节点实拍验证）。

<ServiceAvailabilityMatrix brand-slug="kexinyun" />

从兼容性与可用性两张矩阵的字段状态，可提炼出可信云最核心的“优劣分水岭”：
1. <strong>第三方客户端适配清晰度高</strong>：在 `data/compatibility.json` 中，可信云的 `proprietaryClient` 标为 `not_reported`（未报专属端），而 <strong>Clash Verge Rev、Shadowrocket（小火箭）与 v2rayN 均标记为 `vendor_reported_supported`</strong>，<strong>sing-box 系客户端标记为 `conditional_sub_format`</strong>。对于拒绝在主力手机或办公电脑上安装不明专属 App、坚持使用开源透明客户端的隐私敏感型用户来说，这是一项关键加分项（客户端安全与隐私边界可延展阅读 [代理客户端与隐私保护](/intel/privacy-protection/)）。
2. <strong>全项 AI 与流媒体中立标记为 `not_tested`</strong>：如正文开头所述，可信云在原始资料中明确附注“AI 与流媒体目前缺乏统一实测数据，应保持中性描述”。因此在可用性矩阵中，从 ChatGPT、Claude、Gemini 到 Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify，<strong>9 个平台全部严谨标注为 `not_tested`</strong>。这种“没测过就不胡乱打勾”的留白态度，虽然在营销吸引力上不如随手全标支持的品牌，但在合规与信息诚实度上远胜虚假承诺。

---

## 五、适用人群、避坑建议与常见问答

<strong>适合纳入月付备选验证的用户</strong>：
- 坚持使用 Clash Verge Rev、Shadowrocket、v2rayN 等第三方客户端，明确排斥闭源专属客户端的用户；
- 看重信息透明度与中立留白态度、愿意花 ¥25 买一个月试水并自行验证本地宽带速度与 AI/流媒体解锁状态的进阶玩家。

<strong>不建议直接盲选的用户</strong>：
- 希望在下单前就已经掌握完整多档报价、明确设备连接数/倍率说明以及全平台逐节点实拍解锁清单的省心派买家；
- 追求极低门槛（¥18 以下）或需要充分跨网三网实测图背书（如 [光速云](/reviews/guangsuyun/)）的用户。

<strong>下单前核查清单</strong>：
1. 注册登录面板后，优先核对两件事：一是在售是否除 ¥25/150GB 月付外还有年付/高流量档；二是节点列表是否有倍率标记及设备数限制；
2. 结账输入优惠码 `kkk333` 确认折扣情况，首单仅购 1 个月试水；
3. 导入 Clash / Shadowrocket 后，自行实测晚高峰 20:00–23:00 速率与 ChatGPT/Claude/Gemini/Netflix 的实际可用区；
4. 完整档案与对照工具：[查看 可信云 完整结构化档案与套餐明细表](/brands/kexinyun/) · [进入四品牌横向对比工具](/tools/#brand-compare) · 如持有更完整的可信云原始测试记录或最新套餐变更信息，欢迎通过 Telegram `@XXFF555333`（非官方客服）提交编辑部核验。

<AffiliateCta
  brand-name="可信云"
  brand-slug="kexinyun"
  register-url="https://guangs.kosingaff.com/#/register?code=UYDtNlCY"
  :coupons="['kkk333']"
  review-url="/reviews/kexinyun/"
  note=""
/>

<FaqAccordion :items="[
  { q: '可信云在机场塔 13 家商业推荐榜内吗？创立年份和优惠码是什么？', a: '不在 13 家固定商业推荐顺序内。可信云（archiveOrder 22，commercialRank 为空）属于非顶部商业库但在档独立评测的品牌（active_record）。品牌资料记载自 2024 年起运营，主打 IEPL 专线、VLESS 协议与第三方客户端，入门月付参考为 ¥25/月 150GB，优惠码为 kkk333。' },
  { q: '为什么可信云的 8/11 测速截图被机场塔标注为“底部缺年月日”和 review-required？', a: '站方合规审计检查原图（ev-kexinyun-0811）时发现，截图底部仅清晰印有时间“15:32:35 CST”，未能完整显示具体年月日。按站点 manifest 规范，其 dateConfidence 标记为 date-inferred-from-batch-time-visible-in-image（暂按同压缩包批次推记为 2026-08-11），并专门登记风险事件 evt-009（review-required），提示发布及阅读时必须保留日期复核声明，绝不假装完美无缺。' },
  { q: '可信云能解锁 ChatGPT、Claude、Gemini、Netflix 或 TikTok 吗？', a: '未知。可信云在原始资料中罕见地附注了“AI 与流媒体目前缺乏统一实测数据，应保持中性描述”，因此在 data/availability.json 中全部 9 项平台（ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify）均标为 not_tested，不得夸大宣传其解锁能力。' },
  { q: '可信云提供专属客户端吗？支持 Clash Verge Rev 和 Shadowrocket 吗？', a: '资料中未记录专属自研客户端（hasProprietaryClient 为 false，compatibility.json 中 proprietaryClient 为 not_reported），而是明确支持第三方订阅导入（supportsThirdPartySub 为 true）。Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。' },
  { q: '可信云在站内有完整的季付、年付或不限时按量套餐表吗？', a: '目前没有。可信云在 data/plans.json 中的 hasFullPlanTable 为 false，仅收录了 1 条 status 为 entry_reference_only 的入门月付参考（¥25/月 150GB，折算 ¥16.67/100GB）。更多周期与流量档位须登录官方后台商城核实。' }
]" />
