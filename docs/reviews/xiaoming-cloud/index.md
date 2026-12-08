---
title: 小明 Cloud深度评测：非顶部13家定位、超低价月付与365天全年总流量真相｜机场塔
shortTitle: 小明 Cloud评测
description: 深度评测非顶部13家在档品牌小明 Cloud（Xiaoming Cloud）：拆解月付5元600G至16元3000G与365天20元600G/40元2000G全年总流量（annual_total）机制差异、内网穿透专线与VLESS纯第三方客户端边界、Gomami线路自述未独立验证风险及10/19非晚高峰文字记录。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 小明 Cloud 在机场塔的 13 家商业推荐榜里吗？
    a: 不在。机场塔的 13 家固定商业推荐顺序为 01 光速云至 13 快狸，不包含小明 Cloud。小明 Cloud（总库第 14 号）属于“非顶部商业库但在档活跃”品牌（active_record），站内独立建档评测其参数与风险，旨在帮助读者识别超低价大流量套餐背后的真实计费口径与证据边界。
  - q: 小明 Cloud 的“365天-600G（¥20）”和“365天-2000G（¥40）”是每个月给 600GB 或 2000GB 吗？
    a: 绝对不是。根据 data/plans.json 严格核查，365天-600G（¥20）与 365天-2000G（¥40）的流量重置机制明确标为 annual_total（全年总流量池，用完即止，不会每月清零重置）。分摊到 12 个月，365天-600G 平均每月仅约 50GB（折合 ¥1.67/月），365天-2000G 平均每月仅约 166.7GB（折合 ¥3.33/月）；而每月重置 600GB–3000GB 的是它的 ¥5/¥7.9/¥16 月付系列。
  - q: 小明 Cloud 月付只要 5 元就给 600GB，为什么补充资料自注“原资料宣传未独立验证”？
    a: 5 元给 600GB 的单位成本低至约 ¥0.83/100GB，远低于行业常规 IEPL/IPLC 专线刚性带宽成本。同时在现有档案中，小明 Cloud 既未被收录进 2026-08-11 的 16 家原始实测截图包（0 份截图），也未提供官方设备限制与流量倍率明文（均为 null），仅有一组 2026-10-19 非晚高峰文字表及“香港/新加坡采用 Gomami 线路”的补充自述。因此在未见到晚高峰独立截图前，本站如实标注“原资料宣传未独立验证”，建议仅拿 ¥5 月付低沉没成本实测。
  - q: 小明 Cloud 有官方专属客户端吗？新手该用什么软件连接？
    a: 没有官方自研专属客户端（hasProprietaryClient 为 false）。小明 Cloud 走纯第三方客户端导入路线，档案明确列出支持 Clash 与 Shadowrocket，底层协议为 VLESS。Windows/macOS 建议使用 Clash Verge Rev、FlClash 或 v2rayN，iOS 需自备海外区 App Store 购买 Shadowrocket 或 Stash，Android 可用 FlClash 或 v2rayNG；若使用 sing-box 内核，仍需以订阅实际下发格式为准。
  - q: 小明 Cloud 能稳定解锁 ChatGPT 和 Gemini 吗？
    a: 根据 data/availability.json，小明 Cloud 的 ChatGPT 与 Gemini 均明确标注为 conditional（视节点而定），说明并非全节点稳定原生解锁 AI 服务；Claude、Netflix、Disney+、YouTube、TikTok 等则处于 vendor_reported（品牌资料记载支持）状态，尚未经由机场塔逐节点截图核验。
---

# 小明 Cloud（Xiaoming Cloud）独立评测：非顶部 13 家名单后的低价大流量真相（注意全年总流量陷阱）

> <strong>核心评测结论（Answer-First）</strong>：<strong>小明 Cloud（Xiaoming Cloud）</strong>在机场塔（`jichangt.homes`）原始总库编号为 <strong>#14</strong>，<strong>已不在本站 13 家固定商业推荐顺序内，而以“非顶部在档活跃品牌（`active_record`）”身份接受独立透明审计</strong>。资料记载自 2024 年起运营（优惠码 <code>xm688</code>），核心标签极为吸睛：月付 <strong>¥5/600GB</strong> 起至 <strong>¥16/3000GB</strong>，另有 <strong>365天 ¥20/600G</strong> 与 <strong>¥40/2000G</strong> 超低年费套餐，标称内网穿透专线与 <code>VLESS</code> 协议、<strong>纯第三方订阅（支持 Clash / Shadowrocket，无自研端）</strong>，补充资料中另提及香港/新加坡采用 <code>Gomami</code> 线路。但本评测必须把最致命的两道防线写在最前：<strong>① 365天 600G/2000G 属于“全年总流量（`annual_total`）”而非每月重置，误读会让可用额度被高估 12 倍；② 原资料明确自注“原资料宣传未独立验证”，站内目前 `0` 份原始测速截图，仅有 10/19 非晚高峰文字表，且 ChatGPT 与 Gemini 均标为 `conditional`（视节点而定）</strong>。

<InfrastructureSnapshot brand-slug="xiaoming-cloud" />

---

## 一、非顶部商业定位与基础档案核查

在 33 家全库档案中，小明 Cloud 排在第 14 位——恰好紧贴 13 家固定商业展示名单之后。正因为市面上大量低价机场容易借“5 元大流量”或“20 元包年”吸引新手盲目下单，机场塔刻意保留其客观独立评测页，将每项宣称、数据缺口与计费陷阱拆开呈现：

| 核查项目 | 小明 Cloud 档案记录值 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>全站序列定位</strong> | 非 13 家商业榜 / 总库第 14 号 | <code>active_record</code> | 非顶部商业主推，按客观在档样本独立披露 |
| <strong>运营资料年份</strong> | 2024 年 | <code>vendor_reported</code> | 覆盖香港、台湾、日本、新加坡、美国五地区 |
| <strong>标称线路与补充线索</strong> | 内网穿透专线 / 补充提 HK/SG 用 Gomami | <code>vendor_reported</code> | <strong>原资料自注“原资料宣传未独立验证”</strong> |
| <strong>传输协议与客户端</strong> | <code>VLESS</code> / <strong>无自研端，支持 Clash/小火箭</strong> | <code>vendor_reported</code> | 纯第三方工具路线，小白需自行安装开源客户端 |
| <strong>设备数、倍率与限速</strong> | 全部为 <code>null</code>（未披露） | <code>unknown</code> | 超低价下务必排查是否存在高倍率或 IP 并发风控 |
| <strong>截图证据与文字表</strong> | <strong>0 份原始截图</strong> / 含 10/19 非晚高峰表 | <code>user_supplied</code> | 未收录进 8/11 截图包，缺乏晚高峰硬件并发实测 |
| <strong>优惠码</strong> | <code>xm688</code> | <code>user_supplied</code> | 需在结账页面实测确认折扣适用范围 |

---

## 二、5 档套餐精算与 `annual_total` 全年总流量深度避坑

很多用户在浏览小明 Cloud 价格表时容易产生一个错觉：“365 天 20 元给 600G，那岂不是比 5 元/月买一年（60 元）还划算，每个月都有 600G？”——<strong>这是下单前最危险的口径误区！</strong> 让我们直接调取 `data/plans.json` 中的 `trafficReset` 字段逐行核算：

| 套餐名称 | 计费周期 | 标称价格 | 标注流量 | <strong>流量重置机制 (`trafficReset`)</strong> | 折合月均支出 | 月均可用流量与成本实算 |
|---|---|---:|---|---|---|---|
| <strong>月付-600G</strong> | 月付 | ¥5.00 | 600GB | <strong>每月重置 (`monthly_reset`)</strong> | ¥5.00 / 月 | 600GB/月（折合 <strong>¥0.83 / 100GB</strong>） |
| <strong>月付-1500G</strong> | 月付 | ¥7.90 | 1500GB | <strong>每月重置 (`monthly_reset`)</strong> | ¥7.90 / 月 | 1500GB/月（折合 <strong>¥0.53 / 100GB</strong>） |
| <strong>月付-3000G</strong> | 月付 | ¥16.00 | 3000GB | <strong>每月重置 (`monthly_reset`)</strong> | ¥16.00 / 月 | 3000GB/月（折合 <strong>¥0.53 / 100GB</strong>） |
| <strong>365天-600G</strong> | 1年 (365天) | ¥20.00 | 600GB | <strong>全年总流量 (`annual_total`)</strong> | ¥1.67 / 月 | <strong>年共 600GB（均摊仅 50GB/月，¥3.33 / 100GB）</strong> |
| <strong>365天-2000G</strong> | 1年 (365天) | ¥40.00 | 2000GB | <strong>全年总流量 (`annual_total`)</strong> | ¥3.33 / 月 | <strong>年共 2000GB（均摊约 166.7GB/月，¥2.00 / 100GB）</strong> |

### 从计费结构中看出的三条清醒事实

1. <strong>365 天档是“总池子按年计费”，用完即止</strong>：`365天-600G（¥20）` 相当于把 600GB 放在一个有效期 365 天的容器里——如果您在前两个月看视频用完了 600GB，后面 10 个月账号就不再有流量可用，它不会在每月 1 号给您刷新 600GB！均摊下来每月仅 50GB，实际上与飞猫云学生版（¥84/年，每月 50GB）以及大佬云等 ¥5.6 折算年付（每月 60GB）属于同一个流量容量级别，只是小明 Cloud 把年费绝对值压到了极限的 ¥20。
2. <strong>为什么月付 ¥5/600GB 反而在单位成本上吊打年付？</strong>：对比 `¥5/600GB`（¥0.83/100GB）与 `¥20/365天·600G`（¥3.33/100GB），月付的单位流量成本反而是年付的 <strong>四分之一</strong>！因此，如果您每月实际流量在 200GB 以上，买年付反而不划算；而如果您只是找一个纯网页文字轻量备用池，且一年消耗不超过 600GB，¥20 的一次性总价才是它真正的定位。
3. <strong>超低定价下的物理经济学警觉</strong>：无论“内网穿透专线”还是补充自述中提到的香港/新加坡“Gomami 线路”，高质量跨境中转的 IP、服务器和带宽成本都客观存在。当月付 1500GB 售价压低到 ¥7.90（每百 GB 不到五毛三）时，通常伴随<strong>更高的单节点复用密度、缺乏长期冗余担保或晚高峰高并发分流降速风险</strong>（延伸可参阅 [5.6 元级低预算全面横评](/compare/budget-56-tier-comparison/)）。这也正是编辑部强调<strong>“宁可花 ¥5 买一个月做单月试错，也不建议在未实测前把大量主力业务押注在超低价年付上”</strong>的原因。

---

## 三、性能证据现状：仅有 10/19 非晚高峰文字表，缺失原始截图

### 1. `2026-10-19` 五地区非晚高峰文字表

<PerformanceMonitoringChart brand-slug="xiaoming-cloud" />

在 `data/performance.json` 中，小明 Cloud 仅存一组采集自 `2026-10-19`、由用户整理提交的文字记录（`dataStatus: user_supplied`，时间窗明确标为 <strong>`non_peak_hours` 非晚高峰</strong>）：
- <strong>香港地区</strong>：延迟 `25ms`，下载 `429Mbps`；
- <strong>新加坡地区</strong>：延迟 `36ms`，下载 `287Mbps`；
- <strong>台湾地区</strong>：延迟 `31ms`，下载 `104Mbps`；
- <strong>日本地区</strong>：延迟 `67ms`，下载 `105Mbps`；
- <strong>美国地区</strong>：延迟 `123ms`，下载 `12Mbps`。

### 2. 原始测速截图状态（0 份实拍验证）

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

与商业榜内的 [极连云](/reviews/jilianyun/)（有 22:46 晚高峰图）、[U1S1](/reviews/u1s1/)（有 22:33 晚高峰图）或非商业榜内的 [无忧链接](/reviews/wuyou/)（有 21:40/21:47 晚高峰双图）相比，小明 Cloud 既未进入 `batch-2026-08-11` 16 家测速截图包，也没有任何 `MAI-TEST-BOT` 或 `MiaoKo` 原图保留。在缺乏晚高峰（20:00–23:00 CST）实验室并发截图以及本地运营商实测前，10/19 非晚高峰文字表上的 `429Mbps` 不能用来保证晚间不卡顿。

---

## 四、客户端生态与 AI/流媒体限制

<NetworkPathObservatory title="小明 Cloud 标称内网穿透专线 + VLESS 参考架构（未独立验证）" route-kind="内网穿透专线" upstream-note="纯第三方订阅模式；补充资料提及 HK/SG 采用 Gomami 线路，但原资料宣传未独立验证" />

### 1. 订阅与客户端政策（纯第三方工具门槛）

- <strong>订阅与客户端政策</strong>：品牌资料记载支持第三方订阅导入，但具体节点新协议兼容性仍以订阅下发格式为准。
- <strong>工具搭配实务</strong>：因为小明 Cloud <strong>没有自研客户端</strong>（`hasProprietaryClient: false`），所有设备必须借助第三方软件接入：
  - <strong>桌面端</strong>：推荐 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或 [v2rayN](/clients/v2rayn/)；
  - <strong>移动端</strong>：iOS 需使用海外区 App Store 购买的 [Shadowrocket（小火箭）](/clients/shadowrocket/) 或 [Stash](/clients/stash/)，Android 使用 [FlClash](/clients/flclash/) 或 [v2rayNG](/clients/v2rayng/)；
  - <strong>`sing-box` 内核提醒</strong>：兼容性矩阵将其 `singBoxClients` 标为 `conditional_sub_format`，使用 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 或 OpenWrt [HomeProxy](/clients/homeproxy/) 前需确保后台支持自动转换或 Clash/VLESS 标准格式导入。

### 2. AI 与流媒体状态（ChatGPT 与 Gemini 双 `conditional`）

<ServiceAvailabilityMatrix brand-slug="xiaoming-cloud" />

在 `data/availability.json` 中，有一个非常诚实且关键的细节：不同于许多品牌把 ChatGPT 一律写进支持清单，小明 Cloud 对 <strong>ChatGPT 与 Gemini 同时标注为 `conditional`（视节点而定）</strong>，其余 Claude、Netflix、Disney+、YouTube、TikTok 等则标为 `vendor_reported` 且未经过逐节点截图实拍核验。超低价机场普遍存在节点 IP 复用率偏高的问题，容易触发 OpenAI 与 Google 对共享出口的降智或人机风控，重度 AI 生产力用户不建议把小明 Cloud 当作唯一主力依赖。

---

## 五、适用人群与 5 元月付实操避坑建议

1. <strong>最适合的用法</strong>：已经熟练掌握 Clash / Shadowrocket 操作、手头已经有可靠主力线路、只想花 <strong>¥5 买一个月 `月付-600G`</strong> 测试本地晚高峰表现，或者当成普通下载/网页查询的廉价次级备用通道（若用 `¥20/365天` 档，务必牢记每月合理配额应控制在 `50GB` 以内）。
2. <strong>明确不推荐的人群</strong>：需要官方一键客户端的纯新手；强依赖晚高峰 4K 流媒体不卡顿或稳定 ChatGPT/Gemini 网页端的高强度办公用户（此类需求建议直接对照有晚高峰/多网实测截图的 [光速云](/reviews/guangsuyun/)、[无忧链接](/reviews/wuyou/) 或 [极连云](/reviews/jilianyun/)）。
3. <strong>进场验证三件事</strong>：第一，结算页尝试填写优惠码 `xm688`；第二，导入订阅后实测晚上 `20:30–22:30` 实际延迟与油管播放流畅度，并顺手验证哪些节点能正常登录 ChatGPT；第三，跑完 5–10GB 后回后台核对流量扣减比例，排查隐性高倍率。

## 完整档案与对照工具

- [查看 小明 Cloud 完整结构化档案与套餐明细表](/brands/xiaoming-cloud/)
- [阅读 5.6 元与超低价预算赛道全面横评](/compare/budget-56-tier-comparison/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="小明 Cloud"
  brand-slug="xiaoming-cloud"
  register-url="https://gs.xiaomingtg.com"
  :coupons="['xm688']"
  review-url="/reviews/xiaoming-cloud/"
  note=""
/>

<FaqAccordion :items="[
  { q: '小明 Cloud 在机场塔的 13 家商业推荐榜里吗？', a: '不在。机场塔的 13 家固定商业推荐顺序为 01 光速云至 13 快狸，不包含小明 Cloud。小明 Cloud（总库第 14 号）属于“非顶部商业库但在档活跃”品牌（active_record），站内独立建档评测其参数与风险，旨在帮助读者识别超低价大流量套餐背后的真实计费口径与证据边界。' },
  { q: '小明 Cloud 的“365天-600G（¥20）”和“365天-2000G（¥40）”是每个月给 600GB 或 2000GB 吗？', a: '绝对不是。根据 data/plans.json 严格核查，365天-600G（¥20）与 365天-2000G（¥40）的流量重置机制明确标为 annual_total（全年总流量池，用完即止，不会每月清零重置）。分摊到 12 个月，365天-600G 平均每月仅约 50GB（折合 ¥1.67/月），365天-2000G 平均每月仅约 166.7GB（折合 ¥3.33/月）；而每月重置 600GB–3000GB 的是它的 ¥5/¥7.9/¥16 月付系列。' },
  { q: '小明 Cloud 月付只要 5 元就给 600GB，为什么补充资料自注“原资料宣传未独立验证”？', a: '5 元给 600GB 的单位成本低至约 ¥0.83/100GB，远低于行业常规 IEPL/IPLC 专线刚性带宽成本。同时在现有档案中，小明 Cloud 既未被收录进 2026-08-11 的 16 家原始实测截图包（0 份截图），也未提供官方设备限制与流量倍率明文（均为 null），仅有一组 2026-10-19 非晚高峰文字表及“香港/新加坡采用 Gomami 线路”的补充自述。因此在未见到晚高峰独立截图前，本站如实标注“原资料宣传未独立验证”，建议仅拿 ¥5 月付低沉没成本实测。' },
  { q: '小明 Cloud 有官方专属客户端吗？新手该用什么软件连接？', a: '没有官方自研专属客户端（hasProprietaryClient 为 false）。小明 Cloud 走纯第三方客户端导入路线，档案明确列出支持 Clash 与 Shadowrocket，底层协议为 VLESS。Windows/macOS 建议使用 Clash Verge Rev、FlClash 或 v2rayN，iOS 需自备海外区 App Store 购买 Shadowrocket 或 Stash，Android 可用 FlClash 或 v2rayNG；若使用 sing-box 内核，仍需以订阅实际下发格式为准。' },
  { q: '小明 Cloud 能稳定解锁 ChatGPT 和 Gemini 吗？', a: '根据 data/availability.json，小明 Cloud 的 ChatGPT 与 Gemini 均明确标注为 conditional（视节点而定），说明并非全节点稳定原生解锁 AI 服务；Claude、Netflix、Disney+、YouTube、TikTok 等则处于 vendor_reported（品牌资料记载支持）状态，尚未经由机场塔逐节点截图核验。' }
]" />
