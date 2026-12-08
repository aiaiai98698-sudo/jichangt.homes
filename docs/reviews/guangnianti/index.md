---
title: 光年梯深度评测：18元 110GB 定位与极连云同价位直接博弈｜机场塔
shortTitle: 光年梯评测
description: 独立评测光年梯（Guangnianti）：解析商业第12位定位、¥18/110GB IEPL+VLESS 入门配置与极连云（¥18/100GB）差异、自研端＋第三方订阅双支持、8/11 下午14:38截图边界及完整价目表缺失提示。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 光年梯在机场塔的商业展示顺位和运营年份是什么？
    a: 光年梯在机场塔 13 家固定商业推荐顺序中位列第 12 位（archiveOrder 12），品牌资料记载自 2025 年起运营，优惠码为 gnt6666。需特别声明：商业展示顺位仅代表透明合作排序，不代表客观节点测速排名第 12。
  - q: 光年梯和第 07 位的极连云同样卖 ¥18/月，核心区别在哪里？
    a: 两者均为 IEPL 专线＋双端开放（自研端＋第三方订阅）且月付同为 ¥18，但差异有三点：其一，光年梯入门流量给到 110GB/月（折算 ¥16.36/100GB），比极连云的 100GB/月多出 10GB；其二，光年梯资料记载 2025 年运营并明文写出 VLESS 协议（极连云记为 2024 年且文字档未单列协议）；其三，光年梯 8/11 测速图拍于 14:38:04 CST 午后非高峰时段，而极连云 8/11 截图拍于 22:46:50 CST 晚高峰时段。
  - q: 光年梯在机场塔有完整的季付、年付或不限时按量套餐表吗？
    a: 目前没有。在 data/plans.json 中光年梯的 hasFullPlanTable 为 false，站内仅收录了 1 条 status 为 entry_reference_only 的入门月付参考（¥18/月 110GB）。若需确认更高流量月付、季付、年付或一次性不限时包，须注册登录后在官方商城面板实时核实。
  - q: 光年梯支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？
    a: 品牌资料记载同时支持自研客户端与第三方订阅导入。在兼容性矩阵中，Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系标为 conditional_sub_format（需以实际订阅下发格式为准），可搭配常见第三方规则客户端使用。
  - q: 光年梯 8/11 测速截图能否证明其晚高峰稳定性？对 AI 与流媒体支持如何？
    a: 不能直接证明晚高峰。光年梯的 8/11 截图（ev-guangnianti-0811）拍摄时间为 2026-08-11 14:38:04 CST，属于午后非高峰时段，且站内无 10/19 文字测速记录；可用性方面，品牌资料仅提及支持 ChatGPT、Claude、Netflix 与 YouTube（标为 vendor_reported），而 Gemini、Disney+、TikTok、HBO Max 与 Spotify 均标为 unknown，缺少逐节点实拍测试。
---

# 光年梯（Guangnianti）独立评测：18元 110GB 定位与极连云同价位直接博弈

> <strong>评测核心（Answer-First）</strong>：<strong>光年梯（Guangnianti）</strong>位列机场塔 13 家固定商业推荐顺序第 12 位（透明商业合作顺位，不代表客观速度排名），品牌资料记载自 2025 年起运营。它与商业第 07 位的 [极连云](/reviews/jilianyun/) 同打 <strong>`¥18/月`</strong> 细分入门价位，但光年梯将月付参考流量定为 <strong>110GB（比极连云多 10GB，折算 ¥16.36/100GB）</strong>，并明确标出 <strong>IEPL 专线、VLESS 协议以及“自研客户端＋第三方订阅”双支持</strong>，优惠码为 `gnt6666`。站内保留了 `2026-08-11 14:38:04 CST` 午后测速截图（`ev-guangnianti-0811`），但缺少 10/19 文字测速表、完整多档价目表以及逐项 AI/流媒体实拍解锁记录，定位介于 ¥5.6 级低预算年付折算档与 ¥25 以上多档专线之间，选购前须明确其时间窗口与信息缺口边界。

<InfrastructureSnapshot brand-slug="guangnianti" />

---

## 一、品牌背景、商业定位与同价位赛跑格局

在机场塔 13 家商业序列与 33 家全站目录中，主流 IEPL/IPLC 综合品牌（如 [光速云](/reviews/guangsuyun/)、[微风网络](/reviews/breezenet/)、[飞猫云](/reviews/flycat/)）大多将月付起点放在 `¥20–¥27/月` 区间，而光年梯（`guangnianti`）则精准卡位 <strong>`¥18/月` 兼顾开放订阅</strong> 的轻中度试错市场。

从基础档案（`data/brands.json`）审视光年梯的工程轮廓与信息透明度：
1. <strong>运营年份与商业顺位</strong>：档案记载自 <strong>2025 年</strong>起运营，与灵猫网络同属 2025 年建档的新近批次服务商；商业排序为第 12 位（`commercialRank: 12`），站内同时设有对应商业直达页（`/offers/guangnianti/`），但本站一贯坚持“商业展示顺位与客观性能排名彻底脱钩”的编辑准则。
2. <strong>协议与线路说明</strong>：文字档案明确标注 <strong>IEPL 专线</strong> 与 <strong>VLESS 协议</strong>；与此同时，在 `2026-08-11` 的 `MAI-TEST-BOT 2.0.0-dev` 测速截图 `ev-guangnianti-0811` 中，测速工具显示的协议标签为 `Shadowsocks`。这种现象说明其节点组或测速兼容层同样支持 Shadowsocks 协议映射，对老旧路由或特定第三方端也有潜在适配可能，而 VLESS 标签则体现了现代加密协议的兼容声明。
3. <strong>待核实空白字段较多</strong>：在当前档案中，光年梯的设备数上限（`deviceLimit`）、流量计费倍率（`trafficMultiplier`）、标称带宽上限（`nominalBandwidth`）、完整覆盖地区清单（`regions`）以及付款方式列表（`paymentMethods`）均为 `null` 或空数组。这意味着您在下单前无法仅靠站内建档判断“是否限 3 台设备”或“是否某些专线节点按 2x 倍率扣流量”，必须在面板后台自行核验。

---

## 二、¥18/110GB 入门成本核算与价目表缺失边界

与拥有 6–9 档完整表的品牌不同，光年梯在 `data/plans.json` 中标记为 <strong>`hasFullPlanTable: false`</strong>，目前站内仅收录了 1 条定位为 <strong>`entry_reference_only`（入门月付参考）</strong> 的价格记录：

| 参考套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均费用 | 折算每 GB 成本 | 折算每 100GB 成本 | 归档边界说明 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>入门月付参考（缺完整表）</strong> | 月付 | ¥18.00 | 110GB（每月重置） | ¥18.00 / 月 | ¥0.164 / GB | <strong>¥16.36 / 100GB</strong> | 仅收录入门月付参考，缺季/年/高阶档与不限时包 |

为了看清光年梯这档 `¥18/110GB` 在站内所处的真实性价比位置，我们可以把它与几家核心参考系放到同一把尺子下度量：
1. <strong>与同价位商业第 07 位 [极连云](/reviews/jilianyun/) 直接对比</strong>：极连云同为 `¥18/月`、同样标称 IEPL 专线与开放第三方订阅，但极连云入门流量为 `100GB/月`（`¥18.00/100GB`），光年梯多给 `10GB/月`，把每百 GB 账面成本压低到了 `¥16.36`（降幅约 9.1%）。关于两者的完整 30 维对照与时段分析，可参阅专题页 [极连云 vs 光年梯深度对比](/compare/jilianyun-vs-guangnianti/)。
2. <strong>与 ¥20–¥25 综合多档专线对比</strong>：光速云极速版 ¥25/168GB 折合 `¥14.88/100GB`，全球云入门 ¥20/120GB 折合 `¥16.67/100GB`，二猫云白猫 ¥20/130GB 折合 `¥15.38/100GB`。可见光年梯把绝对支出门槛压到了 ¥20 以内，而单位流量单价处于 ¥16 区间中位，既不如大流量档便宜，也没有高溢价。
3. <strong>价目表缺失与优惠码核实</strong>：因为站内未归档光年梯的多周期阶梯价与不限时流量包，若面板实际存在季付、年付或不限时套餐，切勿套用其他机场的折扣惯例猜测，更不要在尚未体验首月表现前购买长周期。注册结算时可尝试填写档案记载优惠码 `gnt6666`，以结账页真实减免为准。

---

## 三、原始测速与截图证据：8/11 午后 14:38 快照边界

<EvidenceLightbox brand-slug="guangnianti" />

在性能证据维度上，光年梯目前仅有 <strong>1 份原始测速截图（`ev-guangnianti-0811`）</strong>，而 <strong>没有 `2026-10-19` 五地区文字测速表（`hasTextSpeedRecord: false`）</strong>。对 `ev-guangnianti-0811` 的技术核验结论如下：
1. <strong>时间窗局限：14:38:04 CST 午后非高峰时段</strong>：图片底部清晰印有 `2026-08-11 14:38:04 CST`。下午两点半属于工作日典型日间低并发时段，跨境专线出口与上游服务器几乎不存在晚间 21:00 的拥塞竞争。对比同样拍自 `2026-08-11` 批次、但触发于 `22:46:50 CST` 晚高峰窗口的极连云截图，光年梯的午后截图在“抗晚高峰压力验证”这一项上说服力明显更弱。
2. <strong>测试控制变量固定</strong>：该截图采用 `MAI-TEST-BOT 2.0.0-dev` 在 `珠海联通 5Gbps` 后端下以 `Shadowsocks` 口径跑测，包含各节点延迟、下载速率与 UDP/NAT 状态，并按站点数据规范原样保留异常波动项，审核标记为 `review-required`。
3. <strong>无机读原表与解锁实拍</strong>：截图未附带原始 CSV/JSON 机读数据，亦未测试任何 AI 或流媒体解锁项，不能将单日午后珠海联通的单点快照泛化为全国电信/移动用户全天候的网速保障。

---

## 四、客户端兼容与可用性边界

- <strong>订阅与客户端政策</strong>：品牌资料记载支持第三方订阅导入，但具体节点新协议兼容性仍以订阅下发格式为准。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（品牌资料声明不等于独立逐节点实拍验证）。

<ServiceAvailabilityMatrix brand-slug="guangnianti" />

从兼容性与服务可用性两张矩阵来看，光年梯的核心优势与风险点都十分直观：
1. <strong>双端开放优势明显</strong>：光年梯同时支持官方自研客户端（`proprietaryClient: supported`）与第三方订阅导入（`supportsThirdPartySub: true`）。在兼容矩阵中，桌面端常用的 <strong>Clash Verge Rev</strong>、iOS 端常用的 <strong>Shadowrocket（小火箭）</strong> 与 Windows 端的 <strong>v2rayN</strong> 均标为 `vendor_reported_supported`，而 <strong>sing-box 系客户端</strong> 标为 `conditional_sub_format`。对于预算在 ¥18 左右、又坚决不想被锁死在封闭专属客户端里的用户而言，光年梯在软硬件适配自由度上明显胜过灵猫网络、Firefly 和隐形人。
2. <strong>流媒体与 AI 覆盖信息高度不完整</strong>：在 `data/availability.json` 中，光年梯仅在品牌资料中泛泛提及支持 <strong>ChatGPT、Claude、Netflix 与 YouTube</strong>（标记为 `vendor_reported`），而对 <strong>Gemini、Disney+、TikTok、HBO Max 与 Spotify 五项全部标记为 `unknown`（未知）</strong>，同时缺少任何独立逐节点解锁截图。若您购买机场的核心刚需是稳定使用 Gemini、TikTok 直播或 Disney+ 合集，必须先开单月实测后再决定是否续费。

---

## 五、适用人群、选购建议与常见问答

<strong>适合优先测试光年梯的用户</strong>：
- 预算严格控制在 <strong>¥18–¥20/月</strong> 以内、需要大约 <strong>100–110GB</strong> 月流量且要求必须支持 Clash Verge Rev / Shadowrocket / v2rayN 第三方订阅的个人用户；
- 希望对比极连云与光年梯实际晚高峰线路差异、愿意花 ¥18 低门槛做本地宽带（电信/联通/移动）A/B 实测的理智派用户。

<strong>不建议盲目入手光年梯的用户</strong>：
- 购买前就必须看到完整多档价格表、明确节点地区列表、明确设备数与倍率规则以及 20:00–23:00 晚高峰连续测速的严谨派买家；
- 重度依赖 Gemini、TikTok 运营或需要已实拍验证的多区域流媒体解锁矩阵的用户。

<strong>下单前核查动作清单</strong>：
1. 登录注册面板后，先查看商城全部在售周期，核实是否除 ¥18/110GB 外还有季/年付或不限时套餐，同时在面板公告确认设备连接数与节点倍率；
2. 结账尝试输入优惠码 `gnt6666` 查看实付扣减金额，首单只买 1 个月，切勿直接长期预付；
3. 导入 Clash / Shadowrocket 后，分别在晚间 21:00–22:30 连续三天测试香港、日本/新加坡/美国等节点延迟及 ChatGPT/Gemini 实际可用性；
4. 完整资料入口：[查看 光年梯 完整结构化档案与套餐明细表](/brands/guangnianti/) · [查看 极连云 vs 光年梯深度对比](/compare/jilianyun-vs-guangnianti/) · [进入四品牌横向对比工具](/tools/#brand-compare)。

<AffiliateCta
  brand-name="光年梯"
  brand-slug="guangnianti"
  register-url="https://guangs.gntaff.com/#/?code=X1FoxjGE"
  :coupons="['gnt6666']"
  review-url="/reviews/guangnianti/"
  note=""
/>

<FaqAccordion :items="[
  { q: '光年梯在机场塔的商业展示顺位和运营年份是什么？', a: '光年梯在机场塔 13 家固定商业推荐顺序中位列第 12 位（archiveOrder 12），品牌资料记载自 2025 年起运营，优惠码为 gnt6666。需特别声明：商业展示顺位仅代表透明合作排序，不代表客观节点测速排名第 12。' },
  { q: '光年梯和第 07 位的极连云同样卖 ¥18/月，核心区别在哪里？', a: '两者均为 IEPL 专线＋双端开放（自研端＋第三方订阅）且月付同为 ¥18，但差异有三点：其一，光年梯入门流量给到 110GB/月（折算 ¥16.36/100GB），比极连云的 100GB/月多出 10GB；其二，光年梯资料记载 2025 年运营并明文写出 VLESS 协议（极连云记为 2024 年且文字档未单列协议）；其三，光年梯 8/11 测速图拍于 14:38:04 CST 午后非高峰时段，而极连云 8/11 截图拍于 22:46:50 CST 晚高峰时段。' },
  { q: '光年梯在机场塔有完整的季付、年付或不限时按量套餐表吗？', a: '目前没有。在 data/plans.json 中光年梯的 hasFullPlanTable 为 false，站内仅收录了 1 条 status 为 entry_reference_only 的入门月付参考（¥18/月 110GB）。若需确认更高流量月付、季付、年付或一次性不限时包，须注册登录后在官方商城面板实时核实。' },
  { q: '光年梯支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？', a: '品牌资料记载同时支持自研客户端与第三方订阅导入。在兼容性矩阵中，Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系标为 conditional_sub_format（需以实际订阅下发格式为准），可搭配常见第三方规则客户端使用。' },
  { q: '光年梯 8/11 测速截图能否证明其晚高峰稳定性？对 AI 与流媒体支持如何？', a: '不能直接证明晚高峰。光年梯的 8/11 截图（ev-guangnianti-0811）拍摄时间为 2026-08-11 14:38:04 CST，属于午后非高峰时段，且站内无 10/19 文字测速记录；可用性方面，品牌资料仅提及支持 ChatGPT、Claude、Netflix 与 YouTube（标为 vendor_reported），而 Gemini、Disney+、TikTok、HBO Max 与 Spotify 均标为 unknown，缺少逐节点实拍测试。' }
]" />
