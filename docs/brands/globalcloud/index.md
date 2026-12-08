---
title: 全球云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 全球云档案
description: 全球云（GlobalCloud）档案：总库#24 非前13商业榜，IPLC/IEPL+BGP，Trojan/SS双协议，专属端不含第三方订阅，9档套餐含不限时包，具8/11与10/19实测档案。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 全球云是否在机场塔 13 家商业推荐序列内？属于什么档案状态？
    a: "不在。全球云（GlobalCloud，globalcloud）在机场塔原始总库编号为 #24，未进入 01 光速云至 13 快狸固定商业推荐序列，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃收录品牌。机场塔与 Telegram @XXFF555333 均非全球云官方客服。"
  - q: 全球云既然标明了 Trojan 和 Shadowsocks 协议，为什么不能导入 Clash Verge Rev 或 Shadowrocket？
    a: 协议名称与是否开放订阅是两件事。根据 data/brands.json 与 data/compatibility.json，全球云采用专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此即使底层采用 Trojan / Shadowsocks，其 Clash Verge Rev、Shadowrocket 与 v2rayN 兼容状态仍全部标为 not_supported_proprietary_only，无法导入软路由或第三方开源客户端。
  - q: 全球云 9 档套餐中为什么 700GB 档的每百 GB 单价比 300GB 档更贵？¥680 套餐是什么？
    a: 核对 data/plans.json 可见，“BGP 智能优化·进阶方案”¥40/300GB 折合 ¥13.33/100GB，而上一档“高端方案”¥100/700GB 折合 ¥14.29/100GB，单位成本反而高出 ¥0.96/100GB，直到“商业方案”¥180/1500GB 才降至 ¥12.00/100GB。至于 ¥680/月（500GB）是专门的“独享私人专线节点”定制线，与共享节点池定位不同。
  - q: 全球云的优惠码 qq88 和 qqy7777 有什么不同？怎么确认实付金额？
    a: 站内资料同时收录了 qq88 与 qqy7777 两枚优惠码，其中品牌字段将 qq88 标注为“8折候选”，而 qqy7777 的折扣比例与两枚码对年付轻量版（¥99/59GB）、不限时流量包或 ¥680 独享节点的适用限制在原始资料中未详列，须在结账页面逐一试填验证。
  - q: 全球云 2026-08-11 截图和 10/19 文字表能验证“全球60+节点”和晚高峰表现吗？
    a: 不能完全覆盖。ev-globalcloud-0811 截图拍摄时间为 2026-08-11 15:50:43 CST（工作日下午低负载时段），工具为珠海联通 5Gbps 32 线程 MAI-TEST-BOT 2.0.0-dev（显示协议 Shadowsocks），且无原始机读数据；10/19 五地区文字表亦明确标注为 non_peak_hours（非晚高峰）。全球 60+ 节点、2Gbps+ 带宽与 AI/流媒体（ChatGPT 等 8 项 vendor_reported，Gemini conditional）均缺少独立晚高峰与逐节点解锁截图实证。
---

# 全球云（GlobalCloud）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：全球云在机场塔原始总库中编号 <strong>#24</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：运营年份未提供 / <strong>IPLC/IEPL 专线中转 + BGP 智能优化</strong> / <strong>Trojan + Shadowsocks 双协议</strong> / <strong>仅专属客户端登录即用（明确不提供第三方订阅链接）</strong> / 标称 2Gbps+ 带宽资源与全球 60+ 节点 / <strong>9 档完整套餐</strong>（月付 <code>¥20.0</code>/120GB 起，含 <code>¥680.0</code> 独享私人专线节点、<code>¥99.0</code> 轻量年付及 3 档 <code>limited</code> 不限时包，优惠码 <code>qq88</code> 为 8 折候选及 <code>qqy7777</code>）。证据面收录 <code>2026-08-11 15:50:43 CST</code> 下午 <code>MAI-TEST-BOT</code> 截图与 <code>2026-10-19</code> 五地区非晚高峰文字表，缺 20:00–23:00 晚高峰与逐节点解锁图；且设备限制与流量倍率均未标明。所有字段严格区分品牌自述、历史档案与实测证据，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="globalcloud" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>全球云（GlobalCloud，<code>globalcloud</code>）</strong>原始总库编号为 <code>#24</code>，商业顺位为 <code>null</code>（<code>isPrimaryCommercial: false</code>）。作为全库第 24 号活跃在档品牌，全球云是少数在仅限专属客户端阵营内同时明文列出 <strong>Trojan / Shadowsocks 双协议</strong>、并配套 <strong>独享私人专线节点（¥680/月）</strong> 及三档不限时流量包的完整产品线实体，但在创立年份、设备同时在线限制、流量倍率与支付方式上存在明确留白。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #24 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>null</code>） | <code>unknown</code> | 缺少可核查的创始年份，无法判断多年度长期运维记录 |
| <strong>标称线路与节点规模</strong> | IPLC/IEPL专线中转 + BGP智能优化 · 全球60+节点 | <code>vendor_reported</code> | 未按国家列出 60+ 节点的具体分布明细，10/19 表覆盖港台新日美五区 |
| <strong>公开协议与测速口径</strong> | Trojan / Shadowsocks（8/11 图见 Shadowsocks） | <code>vendor_reported</code> / <code>measured</code> | 协议栈偏重成熟稳定的 Trojan 与 SS，兼顾防封与硬件兼容性 |
| <strong>设备数、倍率与带宽</strong> | 设备限制未详列 · 倍率未标明 · 2Gbps+带宽资源(官方) | <code>unknown</code> / <code>vendor_reported</code> | <strong>设备数与倍率为 <code>null</code></strong>，买前须进面板确认有无高倍率节点 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>qq88</code>（8折候选）、<code>qqy7777</code> | <code>user_supplied</code> | 两枚优惠码候选的适用范围与排他条件须结账实测核实 |

---

## 二、协议架构与“仅专属客户端”封闭边界

1. <strong>IPLC/IEPL 专线中转 + BGP 智能优化与双协议栈</strong>：全球云在技术说明中结合了 <strong>IPLC/IEPL 专线中转</strong> 与 <strong>BGP 智能优化</strong>，并明示底层采用 <strong>Trojan 与 Shadowsocks</strong> 两种经典协议。与近年流行的 VLESS-Reality 或 Hysteria 2 相比，Trojan（基于 TLS 1.3 标准握手）和 Shadowsocks（AEAD 配合专线内网隧道）的客户端加解密成熟度极高，在常规桌面与移动设备上的连接开销可控；<code>ev-globalcloud-0811</code> 实测截图亦证实其节点测速组跑在 Shadowsocks 协议上。
2. <strong>协议通用但订阅封闭（<code>supportsThirdPartySub: false</code>）</strong>：必须提醒熟悉 Clash 或小火箭的玩家注意——虽然 Trojan 与 Shadowsocks 本身是几乎所有代理软件都支持的通用协议，但根据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 明确记载，全球云选择了 <strong>仅专属客户端登录即用、不提供第三方订阅链接</strong> 的商业分发方式：
   - <strong>专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <strong><code>not_supported_proprietary_only</code></strong>；
   - <strong>sing-box 系列客户端</strong>：标记为 <code>unknown</code>。
3. <strong>实际选型影响</strong>：这一政策意味着您无法把全球云的节点导入 OpenWrt 软路由（OpenClash / PassWall2 / Nikki / HomeProxy）、无法在 Apple TV 或 Linux 无桌面服务器通过开源端挂载，也无法用自定义规则将 AI 命令行（Codex CLI / Claude Code）分流到指定地区（延伸阅读：[专属客户端 vs 第三方通用订阅对比](/compare/exclusive-client-vs-subscription/)）。若您需要多设备同步使用，请务必在下单一刻进控制台核对官方客户端所允许的最大并发设备数。

---

## 三、完整 9 档套餐清单与单价波动分析

依据 <code>data/plans.json</code> 核对，全球云共有 <strong>9 档结构化套餐</strong>（5 档月付含独享节点 + 1 档年付 + 3 档一次性不限时流量包，<code>hasFullPlanTable: true</code>，无历史价格冲突）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| BGP 智能优化·入门方案 | 月付 | ¥20.0 | 120.0GB | 每月重置 | ¥20.00 | ¥16.67 | active_record |
| BGP 智能优化·进阶方案 | 月付 | ¥40.0 | 300.0GB | 每月重置 | ¥40.00 | ¥13.33 | active_record |
| BGP 智能优化·高端方案 | 月付 | ¥100.0 | 700.0GB | 每月重置 | ¥100.00 | ¥14.29 | active_record |
| BGP 智能优化·商业方案 | 月付 | ¥180.0 | 1500.0GB | 每月重置 | ¥180.00 | ¥12.00 | active_record |
| 独享私人专线节点 | 月付 | ¥680.0 | 500.0GB | 每月重置 | ¥680.00 | ¥136.00 | active_record |
| 轻量版 | 年付 | ¥99.0 | 59.0GB | 每月重置（年共 708GB） | ¥8.25 | ¥13.98 | active_record |
| BGP 智能优化·不限时轻量包 | 一次性付费 | ¥100.0 | 100.0GB | 一次性总流量 | — | ¥100.00 | limited |
| BGP 智能优化·不限时标准包 | 一次性付费 | ¥360.0 | 400.0GB | 一次性总流量 | — | ¥90.00 | limited |
| BGP 智能优化·不限时大容量包 | 一次性付费 | ¥700.0 | 800.0GB | 一次性总流量 | — | ¥87.50 | limited |

### 价格梯度与竞品横向对照

- <strong>共享月付中的“700GB 档小幅回调”特征</strong>：「入门方案」¥20/120GB（¥16.67/100GB）与商业第 10 位 [U1S1](/brands/u1s1/)（¥20/120GB）及商业第 02 位 [暮光加速](/brands/twilight/)（¥20/120GB）完全同价；升到「进阶方案」¥40/300GB 时单价降至 <strong>¥13.33/100GB</strong>（与 U1S1 ¥40/300GB 齐平）。但值得注意的是，继续升级到「高端方案」¥100/700GB 时，每 100GB 单价微升至 <strong>¥14.29</strong>（与暮光加速、U1S1 同为 ¥100/700GB），直到「商业方案」¥180/1500GB 才回落至 <strong>¥12.00/100GB</strong>。因此 300GB 左右月耗用户选进阶方案性价比更高，700GB 区间则需按需权衡。
- <strong>¥680 独享私人专线与 ¥99 轻量年付、不限时包定位</strong>：「独享私人专线节点」（¥680/月·500GB）定价与商业第 01 位 [光速云](/brands/guangsuyun/) 定制套餐（¥680/500GB）同位，主要服务于对 IP 独占性与隔离度有刚需的高预算群体（而常规个人消费者勿误选此档）。年付「轻量版」¥99/年提供 <strong>每月 59GB</strong>（共 708GB，折合 ¥8.25/月、¥13.98/100GB），比同样 ¥99/年的光速云轻量版（若为 69GB/月）略少 10GB/月；三档 <code>limited</code> 不限时包每百 GB 在 ¥87.50–¥100.00 之间，略优于 [SOGO云](/brands/sogoyun/)（¥88–¥100/100GB），弱于 [一翻云](/brands/yifanyun/)（¥80/100GB 起）及 [光速云](/brands/guangsuyun/)（¥59.51/100GB）。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="globalcloud" />

依据 <code>data/performance.json</code> 收录的 <code>2026-10-19</code> 五地区非晚高峰文字表（<code>user_supplied</code>，<code>non_peak_hours</code>）：
- <strong>香港</strong>：延迟 <code>25ms</code>，下载 <code>489Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>45ms</code>，下载 <code>430Mbps</code>；
- <strong>日本</strong>：延迟 <code>55ms</code>，下载 <code>133Mbps</code>；
- <strong>台湾</strong>：延迟 <code>37ms</code>，下载 <code>117Mbps</code>；
- <strong>美国</strong>：延迟 <code>138ms</code>，下载 <code>18Mbps</code>。

在非晚高峰组内，新加坡 <code>430Mbps</code> 与台湾 <code>37ms</code> 表现位于中上区间，美国仍维持 18Mbps 低吞吐特征；由于无原始图片及本地网络参数，仅作闲时基准参考。

### 2. 2026-08-11 下午原始节点测速截图（<code>ev-globalcloud-0811</code>）

<EvidenceLightbox brand-slug="globalcloud" />

- <strong>元数据与测试条件</strong>：归档图 <code>全球云-节点测速实测.png</code>（SHA-256 <code>22771202CB78BD7293E79EB950E0A4DB75F72CB135796E57796D37B26D61EC1C</code>）底部时间戳为 <strong><code>2026-08-11 15:50:43</code>（CST）</strong>，属于 <code>batch-2026-08-11</code> 工作日下午低负载时段（<code>daytime_or_evening</code>），采用珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code> 跑测，界面协议为 <code>Shadowsocks</code>，审核状态为 <code>review-required</code>（未附带原始机读 CSV/JSON）。
- <strong>覆盖局限</strong>：该单日快照未涵盖 20:00–23:00 晚高峰高并发时段，也无电信/移动三网对照图与全数 60+ 节点分组实拍。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="globalcloud" />

据 <code>data/availability.json</code>，全球云在 <strong>ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify</strong> 8 项平台上均为 <strong><code>vendor_reported</code></strong>，<strong>Gemini</strong> 标为 <strong><code>conditional</code></strong>（视节点而定），目前尚缺少机场塔独立逐节点解锁截图验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>仅限专属客户端</strong>，买前务必确认自己无需 Clash、Shadowrocket、OpenWrt 软路由或终端 TUN 规则分流；第二，<strong>运营年份、设备上限与流量倍率三项留白</strong>，请先使用 ¥20 入门月付（尝试核销 <code>qq88</code> 或 <code>qqy7777</code>）测试晚间速率、实际设备并发与流量扣费比例，再考虑是否续费季/年或买 ¥360/¥700 不限时大额包；第三，<strong>注意 ¥100/700GB 档单位成本高于 ¥40/300GB 档</strong>，结合真实月消耗选档可避免多花冤枉钱。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 全球云 独立深度评测文章](/reviews/globalcloud/)
   - <strong>同梯度与同模式对照</strong>：共享套餐结构（¥20/120GB、¥40/300GB、¥100/700GB、¥180/1500GB）与商业第 10 位 [U1S1档案](/brands/u1s1/)（#10，含 22:33 晚高峰截图）及第 02 位 [暮光加速档案](/brands/twilight/)（#02）高度接近；同属“仅专属端 + 8/11 截图”的非顶部样本可看 [灵猫网络档案](/brands/civetnet/)（#19）与 [SOGO云档案](/brands/sogoyun/)（#21）；若需开放 Clash/Shadowrocket 订阅且预算相近，可重点对照第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，含 MiaoKo 三网 5 截图与 1x 倍率说明）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [专属端 vs 第三方订阅深度对比](/compare/exclusive-client-vs-subscription/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="全球云"
  brand-slug="globalcloud"
  register-url="https://guangs.gcvipaff.com/#/?code=Ov2nvU9C"
  :coupons="['qq88', 'qqy7777']"
  review-url="/reviews/globalcloud/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '全球云是否在机场塔 13 家商业推荐序列内？属于什么档案状态？', a: '不在。全球云（GlobalCloud，globalcloud）在机场塔原始总库编号为 #24，未进入 01 光速云至 13 快狸固定商业推荐序列，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃收录品牌。机场塔与 Telegram @XXFF555333 均非全球云官方客服。' },
  { q: '全球云既然标明了 Trojan 和 Shadowsocks 协议，为什么不能导入 Clash Verge Rev 或 Shadowrocket？', a: '协议名称与是否开放订阅是两件事。根据 data/brands.json 与 data/compatibility.json，全球云采用专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此即使底层采用 Trojan / Shadowsocks，其 Clash Verge Rev、Shadowrocket 与 v2rayN 兼容状态仍全部标为 not_supported_proprietary_only，无法导入软路由或第三方开源客户端。' },
  { q: '全球云 9 档套餐中为什么 700GB 档的每百 GB 单价比 300GB 档更贵？¥680 套餐是什么？', a: '核对 data/plans.json 可见，“BGP 智能优化·进阶方案”¥40/300GB 折合 ¥13.33/100GB，而上一档“高端方案”¥100/700GB 折合 ¥14.29/100GB，单位成本反而高出 ¥0.96/100GB，直到“商业方案”¥180/1500GB 才降至 ¥12.00/100GB。至于 ¥680/月（500GB）是专门的“独享私人专线节点”定制线，与共享节点池定位不同。' },
  { q: '全球云的优惠码 qq88 和 qqy7777 有什么不同？怎么确认实付金额？', a: '站内资料同时收录了 qq88 与 qqy7777 两枚优惠码，其中品牌字段将 qq88 标注为“8折候选”，而 qqy7777 的折扣比例与两枚码对年付轻量版（¥99/59GB）、不限时流量包或 ¥680 独享节点的适用限制在原始资料中未详列，须在结账页面逐一试填验证。' },
  { q: '全球云 2026-08-11 截图和 10/19 文字表能验证“全球60+节点”和晚高峰表现吗？', a: '不能完全覆盖。ev-globalcloud-0811 截图拍摄时间为 2026-08-11 15:50:43 CST（工作日下午低负载时段），工具为珠海联通 5Gbps 32 线程 MAI-TEST-BOT 2.0.0-dev（显示协议 Shadowsocks），且无原始机读数据；10/19 五地区文字表亦明确标注为 non_peak_hours（非晚高峰）。全球 60+ 节点、2Gbps+ 带宽与 AI/流媒体（ChatGPT 等 8 项 vendor_reported，Gemini conditional）均缺少独立晚高峰与逐节点解锁截图实证。' }
]" />
