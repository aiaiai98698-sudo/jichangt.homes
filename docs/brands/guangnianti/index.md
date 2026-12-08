---
title: 光年梯机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 光年梯档案
description: 光年梯（Guangnianti）完整品牌档案：总库#12、商业展示第12位，2025年运营 / 18元/月110GB入门参考（比极连云同价多10GB） / IEPL+VLESS / 自研端与第三方订阅双支持。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 光年梯在机场塔的编号和商业位序是多少？是否缺完整套餐表？
    a: "光年梯（Guangnianti）在机场塔总库编号 #12，位于 13 家固定商业推荐顺序的第 12 位（active_record），资料记载自 2025 年起运营。是的，在 data/brands.json 中光年梯的 hasFullPlanTable 为 false，站内目前仅收录 1 条 entry_reference_only 的 ¥18/月 110GB 入门参考档，缺少高流量月付、年付及一次性不限时包价格明细。"
  - q: 光年梯和商业第 07 位的极连云都是 18 元/月，两份档案的核心差异在哪里？
    a: 两者均为 IEPL 专线且支持自研端加第三方订阅，但在档案中有三处明确差异：第一，光年梯 ¥18/月给 110GB（折合 ¥16.36/100GB），比极连云 ¥18/月 100GB 多出 10GB；第二，光年梯资料写明 2025 年运营并标明 VLESS 协议（极连云记为 2024 年且文字未单列协议）；第三，光年梯 8/11 截图拍于 14:38:04 CST 午后非高峰，极连云拍于 22:46:50 CST 晚高峰。
  - q: 光年梯支持 Clash Verge Rev、Shadowrocket 和 sing-box 客户端吗？
    a: 根据 data/brands.json 与 data/compatibility.json，光年梯明确支持自研专属客户端与第三方订阅导入：Clash Verge Rev、Shadowrocket、v2rayN 均标记为 vendor_reported_supported，sing-box 客户端标记为 conditional_sub_format（需确认后台下发格式是否兼容）。
  - q: 为什么光年梯文字档案写的是 VLESS 协议，8/11 实测图却显示 Shadowsocks？
    a: 品牌资料记载公开协议为 VLESS，而 ev-guangnianti-0811 截图中的 MAI-TEST-BOT 2.0.0-dev 界面显示测试协议为 Shadowsocks。这意味着其后端订阅可能同时混合下发多协议节点，或测速机器人接入了 Shadowsocks 协议端口，具体节点类型需在购入后导入订阅核验。
  - q: 光年梯的 8/11 测速截图和流媒体解锁记录完整吗？
    a: 不完整。8/11 截图拍摄于 14:38:04 CST 午后时段（非晚高峰），且站内没有 10/19 文字测速记录；在 data/availability.json 中，仅 ChatGPT、Claude、Netflix、YouTube 标为 vendor_reported，而 Gemini、Disney+、TikTok、HBO Max 与 Spotify 均标为 unknown，且无任何独立逐节点解锁截图。
---

# 光年梯（Guangnianti）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：光年梯在机场塔原始总库中编号 <strong>#12</strong>，当前定位为 <strong>商业展示第 12 位</strong>（属 01 光速云至 13 快狸固定商业序）。核心特征记录：2025年运营 / 18元/月110GB 入门月付参考（比商业第 07 位极连云同价多 10GB） / IEPL专线 + VLESS / 自研端与第三方订阅双支持。当前档案最关键的审计缺口在于：<strong>缺完整多档价格表（仅 1 条 <code>entry_reference_only</code> 记录）、无 <code>2026-10-19</code> 文字测速、8/11 截图拍于 <code>14:38:04 CST</code> 午后非高峰</strong>，且地区列表、设备数、流量倍率与支付方式均未详列。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="guangnianti" />

---

## 一、实体坐标、商业位序与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家品牌中，<strong>光年梯（Guangnianti，`guangnianti`）</strong>总库编号为 <code>#12</code>，在 13 家固定商业推荐顺序中固定处于第 <code>12</code> 位（<code>active_record</code>）。在消费结构上，光年梯与第 <code>07</code> 位 [极连云](/brands/jilianyun/)（#07）形成全站最直接的“¥18/月 IEPL 双端开放”对标样本；但必须重申，第 12 位只是商业合作固定展示序，不代表主观评分或测速排名第 12。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #12 / 商业推荐第 12 位 | <code>user_supplied</code> | 固定商业推荐展示位，独立保留信息缺口不做美化补全 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 运营记录较新，缺乏长期历史价格时间轴与多批次跨月对比 |
| <strong>标称线路与协议</strong> | IEPL专线 / VLESS | <code>vendor_reported</code> | 8/11 实测图另见 Shadowsocks，提示实际订阅可能多协议并存 |
| <strong>设备限制、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | 入门购买前须在控制台确认设备上限与节点流量倍率 |
| <strong>地区覆盖与支付方式</strong> | 基础字段均为空数组（<code>[]</code>） | <code>unknown</code> | 节点地区分布与支付方式需注册后在官网用户中心实时核查 |
| <strong>资料记载优惠码</strong> | <code>gnt6666</code> | <code>user_supplied</code> | 原档案未明示折扣比例与适用门槛，需在结账页面实测 |

---

## 二、线路架构、协议矩阵与客户端兼容边界

1. <strong>线路定位与信息透明度边界</strong>：光年梯标称为 <strong>IEPL 专线</strong>（国际以太网专线），在传输效率上与 [极连云](/brands/jilianyun/)（#07）、[速界](/brands/speedworld/)（#08）同属主流专线架构。但其基础档案存在较多 <code>null</code> 留白——既没有列出具体覆盖地区列表，也没有写明并发设备上限、标称带宽或流量倍率，这在 13 家商业序列中属于“核心参数披露偏简略”的样本（同类单参考简化档案还包括第 05 位 [大佬云](/brands/dalaoyun/) 与第 08 位速界）。
2. <strong>协议矩阵双口径提示</strong>：文字档案明确标注公开协议为 <strong>VLESS</strong>，但 <code>ev-guangnianti-0811</code> 截图内 <code>MAI-TEST-BOT 2.0.0-dev</code> 界面显示的测速协议为 <strong>Shadowsocks</strong>。在未见官方公告解释前，只能确认其节点池在 2026-08-11 曾通过 Shadowsocks 口径完成拉取测试，而品牌宣称主协议为 VLESS。
3. <strong>明确的第三方订阅双端兼容</strong>：相比未明确开放第三方订阅的 [U1S1](/brands/u1s1/)（#10）和 [唯兔云](/brands/weituyun/)（#11），光年梯在客户端开放度上立场清晰——在 <code>data/brands.json</code> 中同时标为 <code>hasProprietaryClient: true</code> 与 <code>supportsThirdPartySub: true</code>。对应到 <code>data/compatibility.json</code>：
   - <strong>自有专属客户端</strong>：<code>supported</code>（支持）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：<code>vendor_reported_supported</code>（品牌资料记载支持）；
   - <strong>sing-box 系客户端</strong>（如 [HomeProxy](/clients/homeproxy/)、[Karing](/clients/karing/)）：<code>conditional_sub_format</code>，即虽开放第三方订阅，但导入时需确保后台能输出通用节点 URI 或兼容 JSON 格式，而非仅提供 Clash YAML。

---

## 三、结构化套餐记录与完整价目表缺口考证

按照 <code>data/plans.json</code> 严格核对，光年梯当前的 <code>hasFullPlanTable</code> 字段为 <strong><code>false</code></strong>，<code>planCount: 1</code>、<code>historicalPlanCount: 0</code>。站内仅收录了 1 条入门月付参考价格，绝不靠推测补造季付、半年付、年付或一次性不限时价格表：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 入门月付参考（缺完整表） | 月付 | ¥18.0 | 110.0GB | 每月重置 | ¥18.00 | ¥16.36 | entry_reference_only |

### 价格坐标与同价位横比解析

- <strong>与极连云的 ¥18 细微差额</strong>：在全库 33 家档案中，仅光年梯（#12）与 [极连云](/brands/jilianyun/)（#07）精确锁定 <strong>¥18/月</strong> 入门带。光年梯账面给出 110GB/月（折合 <strong>¥16.36/100GB</strong>），比极连云 ¥18/100GB（¥18.00/100GB）多出 10GB 额度。但需警惕：由于光年梯的流量倍率（<code>trafficMultiplier</code>）为 <code>null</code>，如果后台存在高倍率节点，账面多出的 10GB 在实际消耗中可能被抵消，故必须在面板内核实倍率后才能下定论。
- <strong>缺失高阶套餐与不限时包的客观边界</strong>：机场塔当前没有光年梯的任何季付、年付或永久不限时按量包入库记录。在 [极连云 vs 光年梯专题对比](/compare/jilianyun-vs-guangnianti/) 中亦特别提醒：如果读者正在寻找公开透明的多档价目表或确定在售的不限时套餐，应先登录光年梯官网用户中心核对实时商品列表，或横向对照有完整 5–10 档价目表的 [光速云](/brands/guangsuyun/)（#01）、[微风网络](/brands/breezenet/)（#04）与 [唯兔云](/brands/weituyun/)（#11）。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-08-11 午后原始测速截图（`ev-guangnianti-0811`）与文字表空白

<EvidenceLightbox brand-slug="guangnianti" />

- <strong>证据覆盖现状</strong>：光年梯拥有 1 张 <code>batch-2026-08-11</code> 批次原始测速截图（<code>光年梯-节点测速实测.png</code>，SHA-256 <code>541D2D2461B978954D1C81BA7F151CAB30B2243D1B87E08FE455BEB347FC9BD5</code>），但<strong>没有 <code>2026-10-19</code> 五地区文字测速记录</strong>（<code>hasTextSpeedRecord: false</code>），亦无 <code>7/18-19</code> 晚高峰或 <code>8/19 MiaoKo</code> 三网实测图。
- <strong>时间戳与实验室条件</strong>：原图底部清晰打印测试时间为 <strong><code>2026-08-11 14:38:04</code>（CST）</strong>，属工作日午后低并发非高峰窗口（<code>daytime_or_evening</code>），工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，协议显示 <code>Shadowsocks</code>，完整保留节点延迟、下载吞吐与 UDP/NAT 字段。当前 <code>reviewStatus</code> 标为 <code>review-required</code>，因缺乏机读 CSV/JSON 原表，且午后 14:38 单次快照不能推论为晚高峰 20:00–23:00 的真实抗压能力。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="guangnianti" />

在 <code>data/availability.json</code> 中，光年梯属于流媒体/AI 资料披露较窄的一类：仅 <strong>ChatGPT、Claude、Netflix、YouTube</strong> 4 项标为 <code>vendor_reported</code>（品牌资料提及支持常见 AI 与主流流媒体），而 <strong>Gemini、Disney+、TikTok、HBO Max、Spotify</strong> 5 项均因缺少明确书面记录或测试证据而标为 <strong><code>unknown</code></strong>，且全库尚无光年梯的任何独立逐节点解锁截图。

---

## 五、风险提示、关联实体与替代路径

1. <strong>审计与消费避坑提示</strong>：第一，<strong>完整价目表缺失</strong>（<code>hasFullPlanTable: false</code>），且地区、设备数、倍率与支付方式均为 <code>unknown</code>，注册后、付款前务必先核验官网商城商品与节点倍率说明；第二，<strong>仅凭 14:38 午后截图无法评估晚高峰表现</strong>，切忌未经本地晚高峰月付测试就直接考虑长期续费；第三，对 Gemini、Disney+ 或 TikTok 有刚性需求的用户，鉴于其站内均标为 <code>unknown</code>，应将月付试错放在第一位。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 光年梯 独立深度评测文章](/reviews/guangnianti/) ｜ [进入「机场转达」光年梯 商业介绍页](/offers/guangnianti/)
   - <strong>核心对标与替代</strong>：[极连云 vs 光年梯 ¥18 IEPL 专项对比](/compare/jilianyun-vs-guangnianti/) ｜ [极连云档案](/brands/jilianyun/)（#07，含 22:46 晚高峰截图） ｜ [速界档案](/brands/speedworld/)（#08，¥25/150GB IEPL+VLESS） ｜ [光速云档案](/brands/guangsuyun/)（#01，完整 7 档与 6 张原图）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="光年梯"
  brand-slug="guangnianti"
  register-url="https://guangs.gntaff.com/#/?code=X1FoxjGE"
  :coupons="['gnt6666']"
  review-url="/reviews/guangnianti/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '光年梯在机场塔的编号和商业位序是多少？是否缺完整套餐表？', a: '光年梯（Guangnianti）在机场塔总库编号 #12，位于 13 家固定商业推荐顺序的第 12 位（active_record），资料记载自 2025 年起运营。是的，在 data/brands.json 中光年梯的 hasFullPlanTable 为 false，站内目前仅收录 1 条 entry_reference_only 的 ¥18/月 110GB 入门参考档，缺少高流量月付、年付及一次性不限时包价格明细。' },
  { q: '光年梯和商业第 07 位的极连云都是 18 元/月，两份档案的核心差异在哪里？', a: '两者均为 IEPL 专线且支持自研端加第三方订阅，但在档案中有三处明确差异：第一，光年梯 ¥18/月给 110GB（折合 ¥16.36/100GB），比极连云 ¥18/月 100GB 多出 10GB；第二，光年梯资料写明 2025 年运营并标明 VLESS 协议（极连云记为 2024 年且文字未单列协议）；第三，光年梯 8/11 截图拍于 14:38:04 CST 午后非高峰，极连云拍于 22:46:50 CST 晚高峰。' },
  { q: '光年梯支持 Clash Verge Rev、Shadowrocket 和 sing-box 客户端吗？', a: '根据 data/brands.json 与 data/compatibility.json，光年梯明确支持自研专属客户端与第三方订阅导入：Clash Verge Rev、Shadowrocket、v2rayN 均标记为 vendor_reported_supported，sing-box 客户端标记为 conditional_sub_format（需确认后台下发格式是否兼容）。' },
  { q: '为什么光年梯文字档案写的是 VLESS 协议，8/11 实测图却显示 Shadowsocks？', a: '品牌资料记载公开协议为 VLESS，而 ev-guangnianti-0811 截图中的 MAI-TEST-BOT 2.0.0-dev 界面显示测试协议为 Shadowsocks。这意味着其后端订阅可能同时混合下发多协议节点，或测速机器人接入了 Shadowsocks 协议端口，具体节点类型需在购入后导入订阅核验。' },
  { q: '光年梯的 8/11 测速截图和流媒体解锁记录完整吗？', a: '不完整。8/11 截图拍摄于 14:38:04 CST 午后时段（非晚高峰），且站内没有 10/19 文字测速记录；在 data/availability.json 中，仅 ChatGPT、Claude、Netflix、YouTube 标为 vendor_reported，而 Gemini、Disney+、TikTok、HBO Max 与 Spotify 均标为 unknown，且无任何独立逐节点解锁截图。' }
]" />
