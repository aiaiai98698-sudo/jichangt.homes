---
title: 唯兔云深度评测：商业第11位、Trojan协议、14.9元节假日限时档与三档不限时包｜机场塔
shortTitle: 唯兔云评测
description: 深度评测机场塔商业第11位唯兔云（WeituYun）：详析10档全谱系套餐与每百GB成本、14.9元节假日限时档与79.9元限量年付核查规则、2026-08-11 13:55 CST午后截图与10/19五地区表、Trojan/SS协议差异及客户端未明边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 唯兔云的 ¥14.9/月（100GB）和 ¥79.90/年（45GB/月）平时能直接买到吗？
    a: 不一定能随时买到。在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.90/年（年付版限量款）以及三档永久不限时包全部明确标记为 limited（限时或限量供应），而全年常态化在售的入门月付是 ¥19.90/月（150GB 普通版）及 ¥120.00/年（75GB/月 年付加强专线）。下单前必须登录官网控制台核对当期库存与节假日开关状态，不要把限时活动价当成全年固定底价。
  - q: 唯兔云的 10 档套餐里，哪一档最划算？永久不限时包值得买吗？
    a: 在常态月付区间，唯兔云的单价阶梯非常平滑：普通版（¥19.9/150GB）折合 ¥13.27/100GB，专业版（¥59.9/500GB）和至尊版（¥119.9/1000GB）低至 ¥11.98–¥11.99/100GB，性价比较为突出。至于三档永久不限时包，500GB 档（¥340，折合 ¥68.00/100GB）与 200GB 档（¥160，折合 ¥80.00/100GB）在同类不限时产品中溢价相对温和，接近光速云 147 永久版（¥59.51/100GB），仅适合作低频备用，且需知悉“永久不限时”仅指流量不清零规则而非运营寿命担保。
  - q: 唯兔云资料写明 Trojan 协议，为什么 2026-08-11 测速截图里显示的协议却是 Shadowsocks？
    a: 根据 data/brands.json 与 data/evidence.json 的交叉记录，唯兔云在品牌介绍中明确列出 Trojan 协议与 1x 倍率，而 2026-08-11 13:55:08 CST 的 MAI-TEST-BOT 2.0.0-dev 截图测试页面展示协议为 Shadowsocks。这通常说明服务商在后台订阅中可能同时下发 Shadowsocks 与 Trojan 节点，或者测速端点当时挂载了 Shadowsocks 协议分组，具体节点列表需购入后在用户中心订阅内逐条核实。
  - q: 唯兔云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 目前站内资料尚未给出明确书面确认。在 data/compatibility.json 中，唯兔云的 proprietaryClient 标为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown（资料未明确当前第三方订阅开放政策）。尽管 8/11 第三方测速 bot 成功识别并测通了它的节点，仍建议在下单前先注册账号进入后台确认能否直接复制通用订阅链接。
  - q: 唯兔云 2026-08-11 的截图和 10/19 文字测速表现很好，是否已经验证过晚高峰稳定性？
    a: 尚未构成晚高峰实测验证。ev-weituyun-0811 原图拍摄于 2026-08-11 13:55:08 CST（工作日午后 1 点半，属日间非高峰低负载窗口），而 2026-10-19 五地区文字表（香港 27ms / 500Mbps）也明确标为 non_peak_hours（非晚高峰）。因此唯兔云虽然具备真实截图与文字档案，但目前缺少 20:00–23:00 CST 晚高峰实测证据，购买 ¥19.9 普通版后建议先在本地宽带实测晚高峰。
---

# 唯兔云（WeituYun）独立评测：Trojan 协议、节假日 14.9 元限时档与三档不限时包

> <strong>核心评测结论（Answer-First）</strong>：<strong>唯兔云（WeituYun）</strong>位列机场塔（`jichangt.homes`）13 家固定商业推荐顺序 <strong>第 11 位</strong>（资料记载 2023 年起运营，优惠码 <code>weitu666</code>），是目前站内产品线铺设最完整的中低预算专线品牌之一。档案明确标明 <strong>IPLC 专线、Trojan 协议、<code>1x</code> 流量倍率（无隐形加倍扣费）、不限设备同时连接及官方宣称不限速</strong>，并完整收录了 <strong>10 档结构化套餐</strong>：常态月付从 ¥19.90（150GB）起跳至 ¥119.90（1000GB），年付含 ¥120/年（75GB/月）与限量 ¥79.90/年（45GB/月），更有节假日限时 ¥14.9/100GB 与三档永久不限时包（¥100/100GB 起）。实证方面，站内保留了 <strong><code>2026-08-11 13:55:08 CST</code> 午后 `MAI-TEST-BOT` 原始截图</strong>与 <strong><code>2026-10-19</code> 非晚高峰文字表（香港 27ms / 500Mbps）</strong>。需要重点提示的边界有三项：<strong>① 限时与限量档（¥14.9、¥79.9 及不限时包）并不保证全年随时有货；② 现有测速证据均拍于午后或非高峰，缺晚高峰实测图；③ 基础档案尚未明确写入第三方 Clash 订阅开放政策，需买前核实面板</strong>。

<InfrastructureSnapshot brand-slug="weituyun" />

---

## 一、基础运营档案与 1x 倍率、Trojan 特性拆解

在商业推荐序列后段（第 10 位 [U1S1](/reviews/u1s1/)、第 11 位唯兔云、第 12 位 [光年梯](/reviews/guangnianti/)、第 13 位 [快狸](/reviews/kuaili/)），唯兔云是少数同时交出“2023 年较早运营资料记录”、“全系 10 档透明价格表”以及“明确写明 `1x` 倍率与不限设备”的品牌。我们先从 `data/brands.json` 核验其核心技术标签：

| 核查项目 | 唯兔云档案记录值 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>商业序列与总库号</strong> | 商业第 11 位 / 总库第 11 号 | <code>user_supplied</code> | 处于 20 元以内高性价比专线梯队 |
| <strong>运营资料年份</strong> | 2023 年 | <code>vendor_reported</code> | 与二猫云、星岛梦同属 2023 年及以前建档记录 |
| <strong>标称线路与地区</strong> | IPLC 专线（香港/台湾/新加坡/日本/美国） | <code>vendor_reported</code> | 五大核心亚美方向齐全，未堆砌冷门凑数节点 |
| <strong>流量倍率与设备数</strong> | <strong><code>1x</code> 倍率 · 不限设备连接</strong> | <code>vendor_reported</code> | 明确无倍率虚标，多设备并发无硬性连接数卡扣 |
| <strong>文档协议 vs 截图协议</strong> | 文字标 <code>Trojan</code> / 8/11 图见 <code>Shadowsocks</code> | <code>vendor_reported</code> / <code>measured</code> | 订阅可能包含混合协议节点，具体以面板下发为准 |
| <strong>客户端开放政策</strong> | <code>hasProprietaryClient: false</code> / <code>sub: null</code> | <code>unknown</code> | 未明确声明开放第三方 Clash 订阅，需进后台确认 |
| <strong>优惠码</strong> | <code>weitu666</code> | <code>user_supplied</code> | 原资料未写明固定折扣率，需在结算页试填核验 |

从工程消费视角看，<strong>明确写明 `1x` 流量倍率</strong> 是唯兔云相对同行（许多 ¥18–¥20 档品牌 `trafficMultiplier` 为 `null`）的一大加分项：意味着您在购买 150GB 月付套餐时，账面 150GB 理论上就是实打实的 150GB 净流量，不会在切换流媒体或专线节点时遭遇暗中 2 倍或 3 倍扣流量的缩水陷阱（购买后仍建议跑 5GB 实测后台扣减比做双重确认）。

---

## 二、10 档完整套餐精算：常态、限时与不限时三线全解析

唯兔云在 `data/plans.json` 中铺设了高达 <strong>10 档结构化套餐</strong>，涵盖常态周期、限时/限量活动以及一次性永久不限时三大类别。为了避免把“限时抢购价”误当成“常驻标准价”，我们严格标注每档的 `status` 与单位百 GB 成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均支出 | 折算每 GB | 折算每 100GB | 在售状态与采购批注 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>唯兔云·节假日限时开启（14.9元）</strong> | 月付 | ¥14.90 | 100GB（每月重置） | ¥14.90 / 月 | ¥0.149 | <strong>¥14.90 / 100GB</strong> | <strong><code>limited</code>（限时开启）</strong>，非节假日可能下架 |
| <strong>唯兔云·普通版</strong> | 月付 | ¥19.90 | 150GB（每月重置） | ¥19.90 / 月 | ¥0.133 | <strong>¥13.27 / 100GB</strong> | <strong>常态入门主力</strong>：比 18 元 100G 贵 1.9 元多 50GB |
| <strong>唯兔云·进阶版</strong> | 月付 | ¥29.90 | 200GB（每月重置） | ¥29.90 / 月 | ¥0.150 | <strong>¥14.95 / 100GB</strong> | 注意：单价反比普通版略贵，适合刚需 160–200GB |
| <strong>唯兔云·专业版</strong> | 月付 | ¥59.90 | 500GB（每月重置） | ¥59.90 / 月 | ¥0.120 | <strong>¥11.98 / 100GB</strong> | <strong>中重度性价比优选</strong>：单价压进 ¥12/100GB 以内 |
| <strong>唯兔云·至尊版</strong> | 月付 | ¥119.90 | 1000GB（每月重置） | ¥119.90 / 月 | ¥0.120 | <strong>¥11.99 / 100GB</strong> | 1TB 大包单价与专业版持平，适合团队与 4K 重度 |
| <strong>唯兔云·年付版限量款</strong> | 年付 | ¥79.90 | 45GB/月（年共 540GB） | ¥6.66 / 月 | ¥0.148 | <strong>¥14.80 / 100GB</strong> | <strong><code>limited</code>（限量款）</strong>，极低月均固定支出 |
| <strong>唯兔云·年付加强专线</strong> | 年付 | ¥120.00 | 75GB/月（年共 900GB） | ¥10.00 / 月 | ¥0.133 | <strong>¥13.33 / 100GB</strong> | 常态在售年付档，容量比限量款更宽松 |
| <strong>唯兔云·永久不限时（100G）</strong> | 一次性 | ¥100.00 | 100GB（总流量不重置） | 一次性总价 | ¥1.000 | <strong>¥100.00 / 100GB</strong> | <code>limited</code>，适合极低频应急备用 |
| <strong>唯兔云·永久不限时（200G）</strong> | 一次性 | ¥160.00 | 200GB（总流量不重置） | 一次性总价 | ¥0.800 | <strong>¥80.00 / 100GB</strong> | <code>limited</code>，单价明显优于 100G 起步不限时包 |
| <strong>唯兔云·永久不限时（500G）</strong> | 一次性 | ¥340.00 | 500GB（总流量不重置） | 一次性总价 | ¥0.680 | <strong>¥68.00 / 100GB</strong> | <code>limited</code>，大额不限时包中溢价控制较为温和 |

### 套餐结构里的四个精算洞察

1. <strong>¥19.90 普通版反而比 ¥29.90 进阶版单位成本更低</strong>：如果您平时每月消耗在 120–150GB 之间，常态 <strong>¥19.90 普通版（150GB，¥13.27/100GB）</strong> 显然比 ¥29.90 进阶版（200GB，¥14.95/100GB）划算得多；而当流量跨过 350GB 时，直接跳升至 <strong>¥59.90 专业版（500GB，¥11.98/100GB）</strong> 即可拿到全系最低单价，横向对比 [U1S1](/reviews/u1s1/)（700GB 需 ¥100，¥14.29/100GB）与 [微风网络](/reviews/breezenet/)（500GB 需 ¥57，¥11.40/100GB）均极具竞争力。
2. <strong>警惕“14.9 元节假日档”的隐性单价与库存边界</strong>：虽然 ¥14.90 的绝对门面价格非常诱人，但它的流量只有 100GB（折合 ¥14.90/100GB），单 GB 成本实际上高于常态 ¥19.90 普通版（¥13.27/100GB）。它的意义在于“低总价轻度试错”，且只在节假日期间限时开启，切勿因为平日进后台没看到 ¥14.9 档而误以为价格被临时上调。
3. <strong>两条年付路径怎么选？</strong>：¥79.90/年限量款（45GB/月，月均 ¥6.66）在全站正规有表品牌里属于极低门槛年付之一（略低于 [无忧链接](/reviews/wuyou/) MINI ¥79/40GB/月，略高于 [灵猫网络](/reviews/civetnet/) ¥85/45GB/月）；而如果您需要更充裕的每月余量，常态的 ¥120/年（75GB/月，¥13.33/100GB）与 [光速云](/reviews/guangsuyun/) ¥99/年（69GB/月，¥11.96/100GB）在单价上更具优势。
4. <strong>三档永久不限时包的合理估值区间</strong>：在机场塔对比中，不少品牌把不限时流量包定到 ¥120–¥146/100GB（如暮光、灵动云历史表）。唯兔云的 200GB 不限时（¥80/100GB）和 500GB 不限时（¥68/100GB）在同类不限时产品里溢价控制得相对克制，但仍需牢记：<strong>“永久不限时”仅指账号在正常运营期内的流量计费不清零规则，绝不等于服务商运营寿命永久担保</strong>，尽量不要一次性囤积超过半年至一年消耗量的不限时大包。

---

## 三、实测性能证据与时间窗边界：8/11 午后截图 vs 10/19 非晚高峰文字表

### 1. `2026-10-19` 五地区非晚高峰文字表

<PerformanceMonitoringChart brand-slug="weituyun" />

根据 `data/performance.json` 记录的 `2026-10-19` 文字表（`non_peak_hours` 非晚高峰，`user_supplied`）：
- <strong>香港地区</strong>：`27ms` / `500Mbps`；
- <strong>新加坡地区</strong>：`44ms` / `414Mbps`；
- <strong>台湾地区</strong>：`37ms` / `100Mbps`；
- <strong>日本地区</strong>：`56ms` / `147Mbps`；
- <strong>美国地区</strong>：`179ms` / `17Mbps`。

对比同在 20 元档的 [U1S1](/reviews/u1s1/)，唯兔云的五地区文字表呈现出极为接近的区域分布：香港与新加坡在非高峰时期均处于 400–500Mbps 高位区间，台湾与日本位于 100–150Mbps 梯队，美国节点延迟 179ms、下载 17Mbps，仅适宜轻量交互而非跨洋拉流。同样地，这组数字缺失截图与环境参数，不得用于晚高峰排序。

### 2. `2026-08-11 13:55:08 CST` 午后实测原图（`ev-weituyun-0811`）

<EvidenceLightbox brand-slug="weituyun" />

核验 `batch-2026-08-11` 原图档案 `唯兔云-节点测速实测.png`（SHA-256 `D7D4E946B063848902D1EC0F63EA9ECC312A06A1390A7BDA0F76D0850A67881D`）：
- <strong>拍摄时间（非晚高峰午后时段）</strong>：图内明确打印 `2026-08-11 13:55:08`（CST / `Asia/Shanghai`）。下午 13:55 属于工作日日间低负载时段，跨国骨干网与机场入口并发压力远小于夜间 20:00–23:00。因此，这张截图能证实唯兔云在 `MAI-TEST-BOT 2.0.0-dev`（珠海联通 5Gbps、32 并发）下的实际连通表现与节点 UDP/NAT 完整字段，但<strong>不能替代晚高峰抗压实测</strong>（若您必须看到 20:00–23:00 晚高峰原图才下单，可对照商业第 07 位[极连云](/reviews/jilianyun/) `22:46` 或第 10 位[U1S1](/reviews/u1s1/) `22:33`）。
- <strong>官方“不限速”宣称的边界</strong>：虽然品牌资料标称不限速，但受限于单日单时段单后端快照与缺失机读 CSV 日志，我们无法确认其全天多地区并发下是否对单连接实施动态 QoS 限流。

---

## 四、Trojan/Shadowsocks 协议交叉核查、客户端边界与 AI/流媒体矩阵

<NetworkPathObservatory title="唯兔云标称 IPLC + Trojan 参考架构（8/11 截图实测显示 Shadowsocks）" route-kind="IPLC" upstream-note="文字标明 Trojan 与 1x 倍率；2026-08-11 MAI-TEST-BOT 实测协议显示 Shadowsocks" />

### 1. 客户端适配边界与“协议双口径”排查

- <strong>订阅与客户端政策</strong>：资料未明确当前第三方订阅开放政策，不可默认归入Clash兼容。
- <strong>兼容矩阵现状</strong>：在 `data/compatibility.json` 中，唯兔云的 `proprietaryClient` 为 `not_reported`，而 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、[v2rayN](/clients/v2rayn/) 与 `sing-box` 系客户端全部标记为 `unknown`。
- <strong>怎么看待“文字写 Trojan，8/11 截图跑 Shadowsocks”？</strong>：一方面，`MAI-TEST-BOT` 作为第三方测速机器人能通过 Shadowsocks 协议拉取并完成全节点测速，间接说明其后台在测速期间存在可解析的订阅形式，且可能同时提供 Trojan 与 Shadowsocks 两套节点分组；另一方面，品牌文案未白纸黑字承诺面向所有套餐开放 Clash/Shadowrocket 订阅导出，为防买后遇到“仅限网页端或特定套餐才给第三方订阅”的限制，强烈建议注册进入后台先检查订阅获取区域。若确定支持标准 Clash 订阅，日常使用建议优先用 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/) 分流国内外流量，避免 150GB 月度额度被系统更新误消耗。

### 2. AI 与流媒体可用性边界

<ServiceAvailabilityMatrix brand-slug="weituyun" />

- <strong>平台标注现状</strong>：根据 `data/availability.json`，唯兔云对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均为 <strong>`vendor_reported`（品牌资料记载支持）</strong>，<strong>Gemini 为 `conditional`（视节点而定）</strong>。
- <strong>实务验证提醒</strong>：目前缺少机场塔独立拍摄的逐节点解锁截图（参考 [无忧链接](/reviews/wuyou/) 7/18 实拍图可见，即便是多数节点全绿的机场，个别香港节点也可能出现 YouTube `送中(CN)`），因此对 Gemini、Claude 网页版与港区特定剧集有刚需的读者，购买 ¥19.9 普通版后应第一时间逐地区实测。

---

## 五、适用人群与进场 4 步实操核查

<strong>最适合考虑唯兔云的用户画像</strong>：
- 喜欢 `1x` 明码倍率与“不限设备连接数”，且月流量刚好落在 150GB（¥19.90）或 500GB（¥59.90）精准卡位；
- 需要在主力常规月付之外，备一档溢价相对温和的一次性永久不限时包（200GB ¥160 或 500GB ¥340）用于极低频跨年救急；
- 能接受先花 ¥19.90 甚至赶上节假日 ¥14.90 进行单月低成本试水，自行检验本地晚高峰表现。

<strong>建议先核验或对比他家的用户画像</strong>：
- 必须提前确认 100% 开放 OpenWrt / Clash 通用订阅才肯注册的用户（建议先与明确承诺双端支持的 [极连云](/reviews/jilianyun/)、[光年梯](/reviews/guangnianti/) 或 [光速云](/reviews/guangsuyun/) 比照）；
- 要求购买前必须看到 20:00–23:00 CST 晚高峰时间戳原始截图的严谨派买家。

<strong>下单前 4 步实操核查</strong>：
1. 注册账号后先确认后台面板是否提供 Clash / Shadowrocket 一键导入或标准订阅链接；
2. 核对当下商城是否处于节假日，检查 ¥14.90（100GB）与 ¥79.90 年付限量款的实际库存，常态推荐直接以 <strong>¥19.90 普通版（150GB）</strong> 起步；
3. 结账时填写优惠码 `weitu666` 验证实际减免幅度；
4. 购入后前 3 晚在 `20:30–22:30` 本地宽带下实测香港/新加坡连续播 4K 与 ChatGPT/Gemini 可达性，同时核对后台扣减是否严格遵循 `1x` 倍率。

## 完整档案与对照工具

- [查看 唯兔云 完整结构化档案与套餐明细表](/brands/weituyun/)
- [进入「机场转达」唯兔云 商业介绍页](/offers/weituyun/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="唯兔云"
  brand-slug="weituyun"
  register-url="https://guangs.v2yunvipaff.com/#/?code=xIutqOBA"
  :coupons="['weitu666']"
  review-url="/reviews/weituyun/"
  note=""
/>

<FaqAccordion :items="[
  { q: '唯兔云的 ¥14.9/月（100GB）和 ¥79.90/年（45GB/月）平时能直接买到吗？', a: '不一定能随时买到。在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.90/年（年付版限量款）以及三档永久不限时包全部明确标记为 limited（限时或限量供应），而全年常态化在售的入门月付是 ¥19.90/月（150GB 普通版）及 ¥120.00/年（75GB/月 年付加强专线）。下单前必须登录官网控制台核对当期库存与节假日开关状态，不要把限时活动价当成全年固定底价。' },
  { q: '唯兔云的 10 档套餐里，哪一档最划算？永久不限时包值得买吗？', a: '在常态月付区间，唯兔云的单价阶梯非常平滑：普通版（¥19.9/150GB）折合 ¥13.27/100GB，专业版（¥59.9/500GB）和至尊版（¥119.9/1000GB）低至 ¥11.98–¥11.99/100GB，性价比较为突出。至于三档永久不限时包，500GB 档（¥340，折合 ¥68.00/100GB）与 200GB 档（¥160，折合 ¥80.00/100GB）在同类不限时产品中溢价相对温和，接近光速云 147 永久版（¥59.51/100GB），仅适合作低频备用，且需知悉“永久不限时”仅指流量不清零规则而非运营寿命担保。' },
  { q: '唯兔云资料写明 Trojan 协议，为什么 2026-08-11 测速截图里显示的协议却是 Shadowsocks？', a: '根据 data/brands.json 与 data/evidence.json 的交叉记录，唯兔云在品牌介绍中明确列出 Trojan 协议与 1x 倍率，而 2026-08-11 13:55:08 CST 的 MAI-TEST-BOT 2.0.0-dev 截图测试页面展示协议为 Shadowsocks。这通常说明服务商在后台订阅中可能同时下发 Shadowsocks 与 Trojan 节点，或者测速端点当时挂载了 Shadowsocks 协议分组，具体节点列表需购入后在用户中心订阅内逐条核实。' },
  { q: '唯兔云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '目前站内资料尚未给出明确书面确认。在 data/compatibility.json 中，唯兔云的 proprietaryClient 标为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown（资料未明确当前第三方订阅开放政策）。尽管 8/11 第三方测速 bot 成功识别并测通了它的节点，仍建议在下单前先注册账号进入后台确认能否直接复制通用订阅链接。' },
  { q: '唯兔云 2026-08-11 的截图和 10/19 文字测速表现很好，是否已经验证过晚高峰稳定性？', a: '尚未构成晚高峰实测验证。ev-weituyun-0811 原图拍摄于 2026-08-11 13:55:08 CST（工作日午后 1 点半，属日间非高峰低负载窗口），而 2026-10-19 五地区文字表（香港 27ms / 500Mbps）也明确标为 non_peak_hours（非晚高峰）。因此唯兔云虽然具备真实截图与文字档案，但目前缺少 20:00–23:00 CST 晚高峰实测证据，购买 ¥19.9 普通版后建议先在本地宽带实测晚高峰。' }
]" />
