---
title: 极连云 vs 光年梯深度对比：商业顺位(07 vs 12)、18元月付、不限时边界与8/11时段对照｜机场塔
shortTitle: 极连云 vs 光年梯
description: 客观横评商业第07位极连云与第12位光年梯：¥18/月100GB与110GB参数差、核清不限时按量套餐归档边界、2026-08-11 22:46晚高峰截图与14:38午后截图控制变量剖析及18元档选型SOP。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: "极连云（商业 #07）和光年梯（商业 #12）同样卖 ¥18/月，为什么说两者绝对不能混为一谈？"
    a: 它们在机场塔 13 家固定商业推荐顺序中分居第 07 位与第 12 位，属于两家独立运营的品牌。极连云资料记载 2024 年运营、¥18/月 100GB、优惠码 ji8888，其 2026-08-11 截图拍于 22:46:50 CST 晚高峰时段；光年梯资料记载 2025 年运营、¥18/月 110GB（多 10GB）、优惠码 gnt6666 且明确写明 VLESS 协议，其 2026-08-11 截图拍于 14:38:04 CST 午后非高峰时段。
  - q: 极连云或光年梯在站内有可核验的“不限时按量套餐”吗？
    a: 截至 2026-12-08 归档版本，没有。在 data/plans.json（140 条记录）中，极连云与光年梯的 hasFullPlanTable 均为 false，目前各仅收录了一条 status 为 entry_reference_only 的 ¥18/月入门月付参考（100GB 与 110GB，每月重置），尚未归档任何不限时按量或年付明细表。如需核实官网后台是否新增不限时包，必须在购买前自行登录面板商城确认，切勿未核实就按传闻预算。
  - q: 极连云 22:46 晚高峰截图与光年梯 14:38 午后截图（部分简记为14:35档）能直接比出谁更快吗？
    a: 不能直接拿数字压倒另一方。极连云的 ev-jilianyun-0811 拍摄于 2026-08-11 22:46:50 CST（正式落入 20:00–23:00 CST 晚高峰窗口，是同批 16 机场中仅有的两家现役晚高峰样本之一），而光年梯的 ev-guangnianti-0811 拍摄于 2026-08-11 14:38:04 CST 午后低负载时段。两者虽然都使用 MAI-TEST-BOT 2.0.0-dev 珠海联通 5Gbps 后端跑测 Shadowsocks，但时间窗口并发压力完全不同，且均缺少机读 CSV/JSON 原表。
  - q: 极连云文字档案没写协议，为什么 8/11 截图里显示 Shadowsocks？光年梯的 VLESS 又意味着什么？
    a: 极连云基础文本仅写了 IEPL 专线与自研+第三方双支持，未单列传输协议名称（protocols 为空数组），但 8/11 MAI-TEST-BOT 实际测出了它的 Shadowsocks 节点，证明其订阅至少包含可被第三方工具识别的 Shadowsocks 节点；光年梯则在资料中明文标出了 VLESS（同时 8/11 截图里同样测到了 Shadowsocks），说明光年梯兼容 VLESS 现代协议生态（v2rayN 在 compatibility.json 中也标为 vendor_reported_supported）。
  - q: 两家都支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？
    a: 根据 data/brands.json 与 data/compatibility.json，两家均明确支持自研端与第三方订阅双模式（supportsThirdPartySub 均为 true），Clash Verge Rev 与 Shadowrocket 均标为 vendor_reported_supported，sing-box 系客户端标为 conditional_sub_format（需以实际订阅下发格式为准）。对需要把 18 元档接入 Clash、小火箭或 OpenWrt 软路由的用户而言，两家都具备基础兼容性。
  - q: 极连云和光年梯都没有标明流量倍率和设备数限制，购买前应该怎么自保？
    a: 两家在 data/brands.json 中的 trafficMultiplier 与 deviceLimit 均记为 null（未公开）。因为它们月付门槛仅 ¥18，最稳妥的做法是：首单仅开 1 个月 ¥18 套餐，登录后台面板核实各节点是否存在 2x 高倍率、查看允许同时在线的设备数以及是否有更高阶月付/季付/不限时按量商品，再在本地宽带的晚高峰时段连续测试 3 天。
---

# 极连云 vs 光年梯深度对比：18 元同价位 IEPL 双端与 8/11 时段背景解析

> <strong>核心结论（Answer-First）</strong>：在机场塔（`https://jichangt.homes`）建档的 33 家品牌里，<strong>[极连云（`jilianyun` · 商业第 07 位）](/reviews/jilianyun/)</strong>与<strong>[光年梯（`guangnianti` · 商业第 12 位）](/reviews/guangnianti/)</strong>是唯二精准卡位 <strong>¥18/月 IEPL 专线＋双端开放（自研端＋第三方订阅）</strong> 细分赛道的品牌。两者同价不同侧重：<strong>极连云</strong>运营记录早一年（`2024 年`），优惠码 `ji8888`，核心护城河在于 `batch-2026-08-11` 保留了一张拍摄于 <strong>`2026-08-11 22:46:50 CST` 晚高峰窗口</strong>的 Shadowsocks 实测截图；<strong>光年梯</strong>记录为 `2025 年` 运营，优惠码 `gnt6666`，账面月流量多给 `10GB`（`110GB` vs `100GB`）且明确标明 `VLESS` 协议，但其 `8/11` 截图拍于 <strong>`14:38:04 CST` 午后非高峰时段</strong>。同时必须如实澄清：<strong>两家在 `data/plans.json` 中目前均缺完整多档价格表（`hasFullPlanTable: false`），站内尚未归档极连云或光年梯的任何“不限时按量”套餐</strong>，AI 与流媒体也均未完成逐节点实拍。

---

## 一、商业顺位与核心档案全字段同台对照

在 13 家固定商业推荐序列中，第 01–06 位的在售多档品牌（光速云、暮光加速、飞猫云、微风网络、星岛梦，以及偏年付折算的 #05 大佬云）把月付起购门槛普遍放在了 `¥20–¥27/月`；而排在第 07 位的极连云与第 12 位的光年梯，共同撑起了 `¥18/月` 这一“20 元以下真月付 IEPL”门槛区间。下表直接提取 `data/brands.json`、`data/compatibility.json` 与 `data/availability.json` 做严格字段对照：

| 对比维度 | 极连云 (`jilianyun` · 商业 #07) | 光年梯 (`guangnianti` · 商业 #12) | 对照差异解析 |
|---|---|---|---|
| <strong>商业展示顺位</strong> | <strong>第 07 位</strong> | 第 12 位 | 商业展示位序差 5 位，均属于 13 家商业序列 |
| <strong>资料记载运营年份</strong> | <strong>`2024 年`</strong> | `2025 年` | 极连云品牌资料记录早一年 |
| <strong>已核入门月付口径</strong> | `¥18 / 月 · 100GB`（`¥0.180/GB`） | <strong>`¥18 / 月 · 110GB`（`¥0.164/GB`）</strong> | 同价下光年梯账面每月多 10GB 流量 |
| <strong>完整多档表与不限时</strong> | `hasFullPlanTable: false`（仅 1 条入门参考） | `hasFullPlanTable: false`（仅 1 条入门参考） | <strong>两家目前在站内均无已归档的不限时按量包明细</strong> |
| <strong>标称线路类型</strong> | `IEPL 专线` | `IEPL 专线` | 两者均标称 IEPL 跨境专线 |
| <strong>档案明示协议</strong> | <strong>未单列（`protocols: []`）</strong>；8/11 图实见 `Shadowsocks` | <strong>明确标明 `VLESS`</strong>；8/11 图实见 `Shadowsocks` | 光年梯在文字协议透明度和 v2rayN 适配记录上占优 |
| <strong>客户端与订阅政策</strong> | 自研客户端 ＋ <strong>第三方客户端双支持</strong> | 自研客户端 ＋ <strong>第三方订阅双支持</strong> | 均标示支持 Clash Verge Rev / Shadowrocket 导入 |
| <strong>v2rayN / sing-box 兼容</strong> | `v2rayN: unknown` · `singBox: conditional_sub_format` | `v2rayN: vendor_reported_supported` · `singBox: conditional_sub_format` | 光年梯对 VLESS 多内核工具兼容提示更清晰 |
| <strong>设备数与流量倍率</strong> | `deviceLimit: null` · `trafficMultiplier: null` | `deviceLimit: null` · `trafficMultiplier: null` | 均未公开，入网后须进后台面板核实 |
| <strong>优惠码与注册入口</strong> | 优惠码 `ji8888`（含 `#/?code=VM1rKGUu`） | 优惠码 `gnt6666`（含 `#/?code=X1FoxjGE`） | 均须在下单结算页核验折扣实时生效情况 |
| <strong>8/11 原始截图时间</strong> | <strong>`2026-08-11 22:46:50 CST` (`peak_hours`)</strong> | `2026-08-11 14:38:04 CST` (`daytime_or_evening`) | <strong>极连云落在晚高峰窗内；光年梯落在午后窗口</strong> |
| <strong>AI 与流媒体状态</strong> | 全部 9 项均为 `not_tested` | ChatGPT/Claude/Netflix/YouTube 为 `vendor_reported`，其余 `unknown` | 两家均缺少独立逐节点解锁实拍截图 |

---

## 二、定价结构、10GB 流量差与“不限时按量套餐”核查边界

### 1. ¥18/月在全站 33 家档案中的真实坐标

为什么很多预算有限但不愿冒然年付的用户会同时盯上极连云和光年梯？把全站 `¥5.6` 至 `¥27` 之间的低入门价格段拆开看，就会发现 `¥18/月` 处在非常关键的定价断层上：
- <strong>往下看（¥5–¥16 区间）</strong>：全站著名的 `¥5.6/月` 梯队（大佬云、闪电鼠、云界线、榴莲云、环球梯）均为<strong>年付折算口径且全部缺失完整月付表与原始截图</strong>；小明 Cloud 虽然有 `¥5/600GB` 的极低月付，但属内网穿透专线且仅纯第三方、无任何原始测速截图；快狸（#13）虽然有 `¥15/50GB` 月付，但限定 <strong>Clash 与 Shadowrocket 仅限一次性订阅</strong>（常规周期不支持第三方客户端）。
- <strong>往上看（¥20–¥27 区间）</strong>：暮光加速（¥20/120GB）、U1S1（¥20/120GB）与星岛梦（¥25/150GB）在基础档案中均未明确写明开放 Clash 第三方订阅（`supportsThirdPartySub: null`）；飞猫云（¥25/150GB）与灵猫网络（¥25/150GB）明确不支持第三方订阅；真正明确支持第三方订阅、有完整多档表且有截图的 IEPL 品牌门槛跳到了 <strong>可信云（¥25/150GB，但 8/11 截图缺年月日）</strong> 与 <strong>光速云（¥25/168GB）</strong>。

因此，极连云与光年梯恰恰卡在 <strong>“20 元以内 + 真月付 + IEPL + 明确支持第三方 Clash/Shadowrocket 订阅 + 留有 8/11 原始截图”</strong> 这五个条件交集的唯一窗口内。

### 2. 100GB vs 110GB 的数学差值与“不限时按量”真实核查结论

单纯比较双方已归档的入门月付参数：
- <strong>极连云</strong>：`¥18 / 100GB`，单 GB 成本为 `¥0.180/GB`。
- <strong>光年梯</strong>：`¥18 / 110GB`，单 GB 成本为 `¥0.164/GB`，同价下账面多给 `10GB/月`，单价降低约 `8.9%`。

然而，针对部分用户在搜索或选购时关注的 <strong>“极连云不限时按量套餐”与高阶套餐结构</strong>，机场塔必须根据 `data/plans.json`（截至 `2026-12-08` 共 140 条核验记录）给出极其严谨的事实界定：
1. <strong>站内现行数据库未收录极连云或光年梯的任何不限时套餐</strong>：在 `data/plans.json` 中，极连云（`jilianyun-entry`）与光年梯（`guangnianti-entry`）各自<strong>仅有 1 条 `entry_reference_only` 月付记录</strong>，两者的 `hasFullPlanTable` 均明确为 `false`。全站已核验归档的 13 个在售一次性不限时套餐（`total_one_time`）属于光速云（¥147/247GB）、暮光加速（¥219/150GB 起）、飞猫云（¥680/1000GB）、微风网络（¥200/270GB 起）、星岛梦（¥100/100GB 起）、唯兔云（¥100/100GB 起）、二猫云（¥99/100GB）、无忧链接（¥108/100GB）、Firefly（¥100/100GB）与一翻云（¥180/200GB）。
2. <strong>如果极连云/光年梯官网后台新增了不限时按量或高阶季付/年付套餐怎么办？</strong> 站内只对已进入结构化台账并经校验的价格负责，绝不凭空编造极连云不限时包的 GB 数或单价。读者通过官网入口登录后台后，若看到面板商城内提供按量不限时或更高容量套餐，请务必现场套用“三查法则”核对：一查 `一次性单价（总价÷GB）` 是否优于站内已核实的一线参考（例如光速云 ¥147/247GB = ¥0.595/GB、二猫云 ¥99/100GB = ¥0.990/GB）；二查是否带有到期清零隐藏条款；三查是否仍受倍率或设备数限制。在未进面板看到明码实价之前，请严格按 <strong>¥18 单月付费</strong> 做消费预期。

---

## 三、8/11 晚高峰 (`22:46:50 CST`) vs 午后 (`14:38:04 CST`) 测试背景深析

在机场塔 [性能观测中心](/observatory/) 的 `batch-2026-08-11` 16 家机场测速压缩包中，极连云与光年梯是控制变量比较中最具教学意义的对照样本。

### 1. 控制变量对比表（同工具、同后端、不同时段）

| 审计参数 | 极连云 (`ev-jilianyun-0811`) | 光年梯 (`ev-guangnianti-0811`) | 方法论解释 |
|---|---|---|---|
| <strong>原始文件名称</strong> | `极连云-节点测速实测.png` (`2,573,434 bytes`) | `光年梯-节点测速实测.png` (`1,835,922 bytes`) | 均已记录完整 SHA-256 哈希与原图尺寸 (`1122×1402`) |
| <strong>图内打印时间</strong> | <strong>`2026-08-11 22:46:50 CST`</strong> | <strong>`2026-08-11 14:38:04 CST`</strong> | 极连云落入夜间高峰；光年梯为午后（部分简记误写为 14:35 档，以图内打印 `14:38:04` 为准） |
| <strong>所属时间段分类</strong> | `peak_hours`（`20:00–23:00 CST` 晚高峰窗内） | `daytime_or_evening`（午后非高峰时段） | 晚间与午后国内国际出口及中转入口负载完全不同 |
| <strong>测试软件与后端</strong> | `MAI-TEST-BOT 2.0.0-dev` · 珠海联通 `5Gbps` | `MAI-TEST-BOT 2.0.0-dev` · 珠海联通 `5Gbps` | 测试工具与珠海联通 5Gbps 机房后端保持一致 |
| <strong>图内实测协议</strong> | `Shadowsocks` | `Shadowsocks` | 光年梯虽然资料标 VLESS，但 8/11 批次同样测自 SS 节点 |
| <strong>AI / 流媒体解锁</strong> | 未测试（图内无该模块） | 未测试（图内无该模块） | 两者均无法仅凭 8/11 图证明 ChatGPT 或 Netflix 解锁 |
| <strong>10/19 非晚高峰表</strong> | 无记录 | 无记录 | 均未出现在 `2026-10-19` 五地区文字汇总表中 |

### 2. 如何客观解读 `22:46` 与 `14:38` 的工程含金量？

1. <strong>为什么极连云 `22:46:50 CST` 在全站尤为稀缺？</strong>
   把 `batch-2026-08-11` 全批 16 张图的打印时间展开：一翻云（`00:21:30`）、星岛梦（`01:48:13`）在深夜；飞猫云（`08:52:30`）、二猫云（`10:45:27`）在上午；唯兔云（`13:55:08`）、光速云（`14:32:56`）、<strong>光年梯（`14:38:04`）</strong>、可信云（`15:32:35` 缺年月日）、速界（`15:39:36`）、全球云（`15:50:43`）在下午；灵猫网络（`18:45:40`）、SOGO云（`18:57:59`）、快狸（`19:52:22`）在傍晚爬升期；而真正明确落入 `20:00–23:00 CST` 晚高峰窗口的现役商业品牌只有 <strong>U1S1（`22:33:29 CST`）</strong> 与 <strong>极连云（`22:46:50 CST`）</strong>（外加历史归档宇宙云 `21:04:24 CST`）。因此，极连云这张图提供了光年梯暂缺的“单日晚高峰时段压力测试参考”。
2. <strong>为什么不能凭 `22:46` 一张图就彻底否定光年梯、或神化极连云？</strong>
   - 极连云的 `22:46:50 CST` 截图是 <strong>珠海联通 `5Gbps` 单一后端在 2026-08-11 当晚的单次快照</strong>，且 `MAI-TEST-BOT` 未随包交付机读 CSV/JSON 明细，它不能保证北方电信、广西移动或一年后的每个夜晚均保持同一水准；
   - 光年梯的 `14:38:04 CST` 截图虽然处于午后低并发窗、无法外推晚高峰抗拥塞表现，但它在档案侧额外提供了 `2025 年` 新建架构下的明确 <strong>`VLESS` 协议标注</strong> 与多出的 `10GB` 月流量配额，且同为 `¥18/月` 低试错门槛。如果光年梯没有遇到晚高峰测试，最科学的处理方式是“保留未知状态，并用 18 元首月在自己本地晚高峰补齐这一步实测”，而不是盲猜光年梯晚高峰一定慢或一定快。

---

## 四、协议栈与客户端工程适配对比（VLESS vs Shadowsocks）

虽然两家在 2026-08-11 截图中都呈现了 `Shadowsocks` 节点形态，但光年梯明确标注了 `VLESS` 协议（而极连云未单列协议），这在实际客户端部署中会带来两点细微但具体的工程差异：

1. <strong>在 `v2rayN` 与 `sing-box` 生态中的兼容性预期</strong>：
   - <strong>光年梯</strong>：在 `data/compatibility.json` 中，`clashVergeRev`、`shadowrocket` 与 `v2rayN` 均标为 `vendor_reported_supported`，`singBoxClients` 标为 `conditional_sub_format`。如果您是习惯使用 Xray/sing-box 内核的 Windows/Linux 玩家，光年梯对 VLESS 协议的明确声明让您更容易预测其在 v2rayN 或 sing-box 下的协议握手支持度。
   - <strong>极连云</strong>：因为基础文案未标明协议，`v2rayN` 在兼容性台账中被保守标为 `unknown`，只有 Clash Verge Rev 与 Shadowrocket 标为 `vendor_reported_supported`。不过因为 8/11 图已经证实存在 `Shadowsocks` 节点，主流 Mihomo（Clash Verge Rev、FlClash）与 Shadowrocket 均能直接解析运行；若下发节点中混有 VLESS-Reality 或 AnyTLS，则需确保本地 Clash Verge Rev / FlClash 内核保持最新版的 Mihomo，或 iOS 端使用新版 Shadowrocket / sing-box / Clash Mi。
2. <strong>第三方客户端订阅刷新与双线混搭</strong>：
   由于两家均支持第三方订阅（`supportsThirdPartySub: true`），如果您本身已经持有光速云（如 ¥25 极速版或 ¥147 永久包），完全可以把极连云或光年梯的 `¥18/月` 订阅链接作为第二个 `Provider` 导入同一款 Clash Verge Rev 或 OpenWrt OpenClash 中，在客户端界面直接按地区延迟或可用性自由切换。

---

## 五、18 元价位段故障排查与选型 SOP

### 选型决策分支（先看您的核心关注点）

- <strong>分支 1：更看重“有晚高峰时间窗实测底稿”的稳健试错</strong> → <strong>优先试错 极连云（#07 · ¥18 / 100GB）</strong>
  适合每月流量稳定在 `50–90GB`、主要用途为日常查资料与轻量视频、且心理上更倾向选择留有 `22:46:50 CST` 晚高峰截图品牌的读者。下单时核对优惠码 `ji8888`。
- <strong>分支 2：更看重“多 10GB 流量＋明确 VLESS 协议标识”</strong> → <strong>优先试错 光年梯（#12 · ¥18 / 110GB）</strong>
  适合月耗刚好卡在 `95–110GB` 边缘、或者主力客户端是 Xray/v2rayN 并偏好显式 VLESS 协议声明的用户。下单时核对优惠码 `gnt6666`，并在本地晚高峰亲自补测 20:00–23:00 速率。
- <strong>分支 3：预算放宽 ¥7/月，需要完整 7 档价目表＋三网/解锁全维度透明</strong> → <strong>直接对比 光速云（#01 · ¥25 / 168GB）</strong>
  如果您既需要确切知道高阶季付/年付折扣规则，又希望提前看清三网 62/70 节点的 OpenAI、Gemini 与 YouTube 送中情况，多加 7 元选择光速云极速版（多 58–68GB 流量，明确 `1x` 倍率与 6 份截图）能省去大量盲测摸索成本。

### 首月入网四步实操与排障 SOP

1. <strong>进后台先查三大隐藏字段（购买前必做）</strong>：在极连云或光年梯注册进入控制台后，依次核对：① 当前商城是否确实存在季付、年付或不限时按量套餐及具体价格；② 节点列表是否标注了 `1x`、`1.5x` 或 `2x` 倍率（防 100GB 流量被高倍率节点快速扣光）；③ 账户是否限制同时在线设备数（如限 3 台或 5 台设备，在手机＋电脑＋平板多设备同时挂机时尤为关键）。
2. <strong>客户端选端与订阅导入测试</strong>：桌面端推荐使用 GitHub 官方发布的 <strong>Clash Verge Rev</strong> 或 <strong>FlClash</strong>（Linux 服务器可用 <strong>v2rayA</strong> 或 <strong>sing-box</strong>），导入订阅链接后先点击更新，观察节点列表能否完整拉取且显示具体加密协议（确认是纯 Shadowsocks 还是含 VLESS）。
3. <strong>本地晚高峰 3 日压力检验</strong>：在连续三个工作日的 `20:30–22:30` 本地晚高峰期间，分别对香港、新加坡、日本、美国节点测试网页首屏加载、视频 1080p/4K 起播缓冲以及 ChatGPT / Claude / Netflix 实际响应（两家 AI 与流媒体均无站内实拍图，必须自测确认）。
4. <strong>遇到单节点断流或订阅更新失败的快速排障</strong>：若订阅更新超时，检查本地是否重复开启了旧代理导致套娃回环（关闭旧代理后直连更新订阅，或确认官方订阅域名是否启用了最新备域）；若终端命令行如 `git`、`curl` 或 `Codex CLI` 不走代理，请在客户端内开启管理员级 <strong>TUN 虚拟网卡模式</strong>；若仅对某家机场晚高峰延迟不满意，18 元单月到期不续即可，切忌在第一周内因一时顺畅就重仓无完整表格的长周期套餐。

<FaqAccordion :items="[
  { q: '极连云（商业 #07）和光年梯（商业 #12）同样卖 ¥18/月，为什么说两者绝对不能混为一谈？', a: '它们在机场塔 13 家固定商业推荐顺序中分居第 07 位与第 12 位，属于两家独立运营的品牌。极连云资料记载 2024 年运营、¥18/月 100GB、优惠码 ji8888，其 2026-08-11 截图拍于 22:46:50 CST 晚高峰时段；光年梯资料记载 2025 年运营、¥18/月 110GB（多 10GB）、优惠码 gnt6666 且明确写明 VLESS 协议，其 2026-08-11 截图拍于 14:38:04 CST 午后非高峰时段。' },
  { q: '极连云或光年梯在站内有可核验的“不限时按量套餐”吗？', a: '截至 2026-12-08 归档版本，没有。在 data/plans.json（140 条记录）中，极连云与光年梯的 hasFullPlanTable 均为 false，目前各仅收录了一条 status 为 entry_reference_only 的 ¥18/月入门月付参考（100GB 与 110GB，每月重置），尚未归档任何不限时按量或年付明细表。如需核实官网后台是否新增不限时包，必须在购买前自行登录面板商城确认，切勿未核实就按传闻预算。' },
  { q: '极连云 22:46 晚高峰截图与光年梯 14:38 午后截图（部分简记为14:35档）能直接比出谁更快吗？', a: '不能直接拿数字压倒另一方。极连云的 ev-jilianyun-0811 拍摄于 2026-08-11 22:46:50 CST（正式落入 20:00–23:00 CST 晚高峰窗口，是同批 16 机场中仅有的两家现役晚高峰样本之一），而光年梯的 ev-guangnianti-0811 拍摄于 2026-08-11 14:38:04 CST 午后低负载时段。两者虽然都使用 MAI-TEST-BOT 2.0.0-dev 珠海联通 5Gbps 后端跑测 Shadowsocks，但时间窗口并发压力完全不同，且均缺少机读 CSV/JSON 原表。' },
  { q: '极连云文字档案没写协议，为什么 8/11 截图里显示 Shadowsocks？光年梯的 VLESS 又意味着什么？', a: '极连云基础文本仅写了 IEPL 专线与自研+第三方双支持，未单列传输协议名称（protocols 为空数组），但 8/11 MAI-TEST-BOT 实际测出了它的 Shadowsocks 节点，证明其订阅至少包含可被第三方工具识别的 Shadowsocks 节点；光年梯则在资料中明文标出了 VLESS（同时 8/11 截图里同样测到了 Shadowsocks），说明光年梯兼容 VLESS 现代协议生态（v2rayN 在 compatibility.json 中也标为 vendor_reported_supported）。' },
  { q: '两家都支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？', a: '根据 data/brands.json 与 data/compatibility.json，两家均明确支持自研端与第三方订阅双模式（supportsThirdPartySub 均为 true），Clash Verge Rev 与 Shadowrocket 均标为 vendor_reported_supported，sing-box 系客户端标为 conditional_sub_format（需以实际订阅下发格式为准）。对需要把 18 元档接入 Clash、小火箭或 OpenWrt 软路由的用户而言，两家都具备基础兼容性。' },
  { q: '极连云和光年梯都没有标明流量倍率和设备数限制，购买前应该怎么自保？', a: '两家在 data/brands.json 中的 trafficMultiplier 与 deviceLimit 均记为 null（未公开）。因为它们月付门槛仅 ¥18，最稳妥的做法是：首单仅开 1 个月 ¥18 套餐，登录后台面板核实各节点是否存在 2x 高倍率、查看允许同时在线的设备数以及是否有更高阶月付/季付/不限时按量商品，再在本地宽带的晚高峰时段连续测试 3 天。' }
]" />
