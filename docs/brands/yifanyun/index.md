---
title: 一翻云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 一翻云档案
description: 一翻云（YifanYun）完整品牌档案：总库#20、非顶部13家商业名单，2025年运营 / IEPL物理专线+原生住宅IP(官方) / Hysteria 2+VLESS-Reality+SS三协议 / 8档完整套餐（20元150GB起）/ 含2026-08-11 00:21凌晨截图与10/19文字表。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 一翻云在机场塔处于什么位置？不在 13 家商业榜内说明停止服务了吗？
    a: "不是停止服务。一翻云（YifanYun，yifanyun）在机场塔总库编号为 #20，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃实体，未进入 01 光速云至 13 快狸固定商业推荐序列。站内依然完整收录其 8 档套餐、三协议规格与 8/11 实测证据。机场塔与 Telegram @XXFF555333 均非其官方客服。"
  - q: 一翻云标称支持 Hysteria 2、VLESS-Reality 与 Shadowsocks，就能确定支持 Clash Verge Rev 或 Shadowrocket 吗？
    a: 不能直接默认。在 data/brands.json 与 data/compatibility.json 中，一翻云的 hasProprietaryClient 与 supportsThirdPartySub 均为 null，导致 Clash Verge Rev、Shadowrocket、v2rayN、sing-box 与专属端兼容状态全部保守标为 unknown。由于站内未收到书面化的“开放第三方订阅链接”说明，有软路由或小火箭需求的用户务必注册登录后台确认是否可导出订阅后再购买。
  - q: 一翻云的 8 档套餐中，月付和不限时包分别怎么算性价比？
    a: 常规月付 4 档呈现出合理的阶梯降价曲线：轻享版 ¥20/150GB（¥13.33/100GB）、舒享版 ¥35/350GB（¥10.00/100GB）、尊享版 ¥55/600GB（¥9.17/100GB）、极致版 ¥95/1228.8GB（¥7.73/100GB）；年付小包 ¥98/年（每月 60GB，折合 ¥8.17/月）。3 档 limited 不限时包为 ¥100/100GB、¥200/250GB 与 ¥400/500GB（每百 GB 分别为 ¥100 与 ¥80），购买时需留意后台未标明节点流量倍率（trafficMultiplier 为 null）。
  - q: 一翻云 2026-08-11 截图是在晚高峰测的吗？为什么截图显示 Shadowsocks？
    a: 不是晚高峰。ev-yifanyun-0811 截图拍摄时间为 2026-08-11 00:21:30 CST（明确归类为 early_morning 凌晨零点后低负载时段），由珠海联通 5Gbps 32 线程 MAI-TEST-BOT 2.0.0-dev 跑测，界面协议显示 Shadowsocks（属于其公开三协议之一）。该截图与 10/19 非晚高峰文字表均不能直接代表 20:00–23:00 晚高峰拥塞表现。
  - q: 优惠码 1FLYYUN 的折扣和“原生住宅IP(官方)”解锁能力有独立实测验证吗？
    a: 优惠码 1FLYYUN 在品牌资料中标注为“9折”，具体是否涵盖年付小包与不限时流量包需在购物车结算页确认。而“原生住宅IP(官方)”属于品牌自述线路标签；在 data/availability.json 中，ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标为 vendor_reported，Gemini 标为 conditional（视节点而定），目前尚缺机场塔逐节点独立解锁截图验证。
---

# 一翻云（YifanYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：一翻云在机场塔原始总库中编号 <strong>#20</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：2025 年运营 / <strong>IEPL 物理专线 + 原生住宅IP（官方）</strong> / <strong>Hysteria 2 + VLESS-Reality + Shadowsocks 三协议矩阵</strong> / 单节点 2Gbps（官方宣称）与不限设备数量 / <strong>8 档完整套餐</strong>（月付 <code>¥20.0</code>/150GB 起，含 <code>¥98.0</code> 年付小包与 3 档不限时包，优惠码 <code>1FLYYUN</code> 9折）。需要重点核查两项边界：第一，<strong>第三方订阅开放政策未明（<code>supportsThirdPartySub: null</code>，不可默认归入 Clash 兼容）</strong>，且流量倍率未标明；第二，<code>ev-yifanyun-0811</code> 实测截图拍摄于 <strong><code>2026-08-11 00:21:30 CST</code> 凌晨低负载时段</strong>，<code>10/19</code> 文字表亦属非晚高峰记录。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="yifanyun" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>一翻云（YifanYun，<code>yifanyun</code>）</strong>原始总库编号为 <code>#20</code>，无商业推荐顺位（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。作为 2025 年建档的活跃实体，一翻云最显著的档案标识在于同时写明了 <strong>Hysteria 2 / VLESS-Reality / Shadowsocks 三协议并存</strong> 以及 <strong>IEPL 物理专线 + 原生住宅IP（官方）</strong> 组合，并在月付大容量区间压出了较低的每百 GB 标称单价；但在客户端政策与流量倍率这两个关键实操字段上存在明确留白。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #20 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 运营建档年份较新，缺少多年度历史版本回溯台账 |
| <strong>标称线路与地区覆盖</strong> | IEPL物理专线 / 原生住宅IP(官方) · 港、台、新、日、美 | <code>vendor_reported</code> | “原生住宅IP”为品牌自述定位，尚缺逐节点 IP 归属与解锁图验证 |
| <strong>公开协议与测速口径</strong> | Hysteria 2 / VLESS-Reality / Shadowsocks（8/11 图见 SS） | <code>vendor_reported</code> / <code>measured</code> | 覆盖 UDP 抗丢包（Hy2）与直连伪装/专线转发（Reality/SS） |
| <strong>设备数、倍率与带宽</strong> | 不限设备数量 · 流量倍率未标明 · 单节点2Gbps(官方宣称) | <code>vendor_reported</code> / <code>unknown</code> | <strong>倍率字段为 <code>null</code></strong>，购入前须核实是否有 2x/3x 高倍扣费节点 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>1FLYYUN</code>（9折） | <code>user_supplied</code> | 原档案未明示 <code>1FLYYUN</code> 是否兼容年付小包及不限时包 |

---

## 二、协议矩阵、线路特征与“未知第三方订阅政策”兼容边界

1. <strong>三协议并存的技术含义</strong>：一翻云是全库少数在文字档案中同时列出 <strong>Hysteria 2、VLESS-Reality 与 Shadowsocks</strong> 三种协议的品牌。通常来说，Shadowsocks 擅长在 IEPL 专线隧道内维持低加密开销与高并发吞吐（<code>ev-yifanyun-0811</code> 截图即跑测于 Shadowsocks）；VLESS-Reality 兼顾 TLS 指纹伪装与现代传输效率；而 Hysteria 2 基于 QUIC/UDP 拥塞控制，在跨网丢包环境下具备更强的单流补包能力（但部分运营商对大流量 UDP 存在 QoS 限速，且对客户端内核版本有要求）。
2. <strong>警惕“协议先进 ≠ 必然开放第三方订阅”的兼容性陷阱（<code>unknown</code> 审慎标定）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，一翻云的 <code>hasProprietaryClient</code> 与 <code>supportsThirdPartySub</code> 均为 <code>null</code>。因此，机场塔严格执行“不替商家脑补兼容承诺”的原则，将 <strong>专属端、Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 客户端全部标记为 <code>unknown</code></strong>，并明文注释“资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容”。
3. <strong>实际选端建议</strong>：如果您是依赖 OpenWrt 软路由（OpenClash / PassWall2 / Nikki / HomeProxy）、Clash Verge Rev 或 Shadowrocket 进行精细分流的用户，请在注册登录后先查看面板订阅导出按钮——若确认开放通用订阅且包含 Hysteria 2 / VLESS-Reality 节点，请确保本地客户端采用新版 Mihomo（Clash Meta）、Xray 或 sing-box 内核，老旧版本无法识别这两类新协议。

---

## 三、完整 8 档套餐清单与单位成本解析

按 <code>data/plans.json</code> 核对，一翻云拥有完整的 <strong>8 档结构化套餐</strong>（4 档月付 + 1 档年付 + 3 档一次性不限时流量包，<code>hasFullPlanTable: true</code>，无历史价格冲突）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 轻享版 | 月付 | ¥20.0 | 150.0GB | 每月重置 | ¥20.00 | ¥13.33 | active_record |
| 舒享版 | 月付 | ¥35.0 | 350.0GB | 每月重置 | ¥35.00 | ¥10.00 | active_record |
| 尊享版 | 月付 | ¥55.0 | 600.0GB | 每月重置 | ¥55.00 | ¥9.17 | active_record |
| 极致版 | 月付 | ¥95.0 | 1228.8GB (1.2TB) | 每月重置 | ¥95.00 | ¥7.73 | active_record |
| 98¥·年付小包 | 年付 | ¥98.0 | 60.0GB | 每月重置（年共 720GB） | ¥8.17 | ¥13.61 | active_record |
| 轻享版·不限时包 | 一次性付费 | ¥100.0 | 100.0GB | 一次性总流量 | — | ¥100.00 | limited |
| 舒享版·不限时包 | 一次性付费 | ¥200.0 | 250.0GB | 一次性总流量 | — | ¥80.00 | limited |
| 尊享版·不限时包 | 一次性付费 | ¥400.0 | 500.0GB | 一次性总流量 | — | ¥80.00 | limited |

### 价格阶梯与横比剖析

- <strong>月付线单价递减幅度大，1.2TB 极致版下探至 ¥7.73/100GB</strong>：一翻云入门「轻享版」为 ¥20/150GB（<strong>¥13.33/100GB</strong>），比同为非商业组的 [灵猫网络](/brands/civetnet/)（¥25/150GB）、[SOGO云](/brands/sogoyun/)（¥25/150GB）与 [无忧链接](/brands/wuyou/)（¥19/100GB）门槛更低或流量更宽；「舒享版」¥35/350GB 跨入 <strong>¥10.00/100GB</strong>，「极致版」¥95/1.2TB（1228.8GB）账面单价进一步降至 <strong>¥7.73/100GB</strong>，若叠加 9 折码 <code>1FLYYUN</code>（约 ¥85.5）则更低。不过再次强调：<strong>由于流量倍率（<code>trafficMultiplier</code>）未标明</strong>，以上单位成本均按 1x 理论值测算；若住宅 IP 或专线节点实际存在 1.5x–2x 倍率，净可用流量成本将同步上浮。
- <strong>年付小包与 3 档不限时包定位</strong>：「98¥·年付小包」（¥98/年·每月 60GB，折合 ¥8.17/月、¥13.61/100GB）高于 [二猫云](/brands/ermaoyun/)（¥89/年 60GB）与 [星岛梦](/brands/xingdaomeng/) / [U1S1](/brands/u1s1/)（¥96/年 60GB），但略低于 [光速云](/brands/guangsuyun/) 轻量版（¥99/年 69GB）。三档 <code>limited</code> 一次性不限时包在 250GB（¥200）与 500GB（¥400）两档齐平在 <strong>¥80.00/100GB</strong>，低于 SOGO云（¥88–¥90/100GB）与全球云（¥87.5–¥90/100GB），但高于商业序列内的 [唯兔云](/brands/weituyun/)（¥340/500GB，¥68/100GB）与 [光速云](/brands/guangsuyun/)（¥147/247GB，¥59.51/100GB）。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="yifanyun" />

依据 <code>data/performance.json</code> 记录（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>23ms</code>，下载 <code>477Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>42ms</code>，下载 <code>390Mbps</code>；
- <strong>日本</strong>：延迟 <code>53ms</code>，下载 <code>136Mbps</code>；
- <strong>台湾</strong>：延迟 <code>40ms</code>，下载 <code>117Mbps</code>；
- <strong>美国</strong>：延迟 <code>180ms</code>，下载 <code>20Mbps</code>。

五地闲时曲线与同组专线档案接近（港新近 400–480Mbps、日台百兆级、美国 180ms/20Mbps 偏慢），但无原始图片与测试端环境参数，仅作基础参考。

### 2. 2026-08-11 凌晨原始节点测速截图（<code>ev-yifanyun-0811</code>）

<EvidenceLightbox brand-slug="yifanyun" />

- <strong>采集时间属性必须看清（<code>early_morning</code>）</strong>：原图 <code>一翻云-节点测速实测.png</code>（SHA-256 <code>42A1F26E0E4E548D98A033DC3E757588CCD39EF7649C3995FC1583812126DE0D</code>）底部时间戳为 <strong><code>2026-08-11 00:21:30</code>（CST）</strong>。在 <code>data/evidence.json</code> 中，该图是同批次极少数明确标注为 <strong><code>early_morning</code>（凌晨零点后低负载时段）</strong> 的样本！测试工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，运行协议 <code>Shadowsocks</code>，审核状态为 <code>review-required</code>。
- <strong>证据盲区</strong>：凌晨 00:21 国际出口与国内接入网并发压力远低于 20:00–23:00 晚高峰，且站内目前既无一翻云的 <code>7/18-19</code> 晚高峰截图，也无 <code>8/19 MiaoKo</code> 三网对比截图，故绝不能把凌晨截图解读为全天晚高峰稳定高速保证。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="yifanyun" />

在 <code>data/availability.json</code> 中，一翻云虽然在官方宣传中强调“原生住宅IP(官方)”，但站内尚未取得独立的逐节点解锁截图；因此 <strong>ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均记为 <code>vendor_reported</code></strong>，<strong>Gemini 记为 <code>conditional</code>（视节点而定）</strong>。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>客户端开放状态为 <code>unknown</code></strong>，依赖 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由的读者必须在未付费前进控制台核实订阅链接导出能力；第二，<strong>流量倍率未披露</strong>，若购买前未确认是否全节点 <code>1x</code>，切忌直接采购 ¥98 年付或 ¥200/¥400 不限时大额包；第三，<strong>缺乏晚高峰与三网实测图</strong>，<code>00:21</code> 凌晨截图仅能说明低负载期连通性，建议优先使用 ¥20 轻享版月付配合优惠码 <code>1FLYYUN</code> 做单月晚高峰实地验证。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 一翻云 独立深度评测文章](/reviews/yifanyun/)
   - <strong>同价位与同类型对照</strong>：同样包含 <code>Hysteria 2</code> / 新协议且明确开放第三方订阅的商业品牌可看第一主推 [光速云档案](/brands/guangsuyun/)（#01，¥25/168GB，含 1x 倍率说明与 5 份 MiaoKo 三网图）与 [速界档案](/brands/speedworld/)（#08）；同为 ¥20 档位且有晚高峰实测图可看 [U1S1档案](/brands/u1s1/)（#10，22:33 晚高峰截图）与非商业榜 [无忧链接档案](/brands/wuyou/)（#16，7/18 晚高峰双截图）；对比同样有 <code>8/11</code> 截图的非商业多档品牌可看 [二猫云档案](/brands/ermaoyun/)（#15）与 [全球云档案](/brands/globalcloud/)（#24）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [深入了解 VLESS / Reality / Hysteria 2 协议差异](/academy/vless-trojan-ss/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="一翻云"
  brand-slug="yifanyun"
  register-url="https://guangs.1flyunaff.cc/#/register?code=Yr7FhB7r"
  :coupons="['1FLYYUN']"
  review-url="/reviews/yifanyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '一翻云在机场塔处于什么位置？不在 13 家商业榜内说明停止服务了吗？', a: '不是停止服务。一翻云（YifanYun，yifanyun）在机场塔总库编号为 #20，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃实体，未进入 01 光速云至 13 快狸固定商业推荐序列。站内依然完整收录其 8 档套餐、三协议规格与 8/11 实测证据。机场塔与 Telegram @XXFF555333 均非其官方客服。' },
  { q: '一翻云标称支持 Hysteria 2、VLESS-Reality 与 Shadowsocks，就能确定支持 Clash Verge Rev 或 Shadowrocket 吗？', a: '不能直接默认。在 data/brands.json 与 data/compatibility.json 中，一翻云的 hasProprietaryClient 与 supportsThirdPartySub 均为 null，导致 Clash Verge Rev、Shadowrocket、v2rayN、sing-box 与专属端兼容状态全部保守标为 unknown。由于站内未收到书面化的“开放第三方订阅链接”说明，有软路由或小火箭需求的用户务必注册登录后台确认是否可导出订阅后再购买。' },
  { q: '一翻云的 8 档套餐中，月付和不限时包分别怎么算性价比？', a: '常规月付 4 档呈现出合理的阶梯降价曲线：轻享版 ¥20/150GB（¥13.33/100GB）、舒享版 ¥35/350GB（¥10.00/100GB）、尊享版 ¥55/600GB（¥9.17/100GB）、极致版 ¥95/1228.8GB（¥7.73/100GB）；年付小包 ¥98/年（每月 60GB，折合 ¥8.17/月）。3 档 limited 不限时包为 ¥100/100GB、¥200/250GB 与 ¥400/500GB（每百 GB 分别为 ¥100 与 ¥80），购买时需留意后台未标明节点流量倍率（trafficMultiplier 为 null）。' },
  { q: '一翻云 2026-08-11 截图是在晚高峰测的吗？为什么截图显示 Shadowsocks？', a: '不是晚高峰。ev-yifanyun-0811 截图拍摄时间为 2026-08-11 00:21:30 CST（明确归类为 early_morning 凌晨零点后低负载时段），由珠海联通 5Gbps 32 线程 MAI-TEST-BOT 2.0.0-dev 跑测，界面协议显示 Shadowsocks（属于其公开三协议之一）。该截图与 10/19 非晚高峰文字表均不能直接代表 20:00–23:00 晚高峰拥塞表现。' },
  { q: '优惠码 1FLYYUN 的折扣和“原生住宅IP(官方)”解锁能力有独立实测验证吗？', a: '优惠码 1FLYYUN 在品牌资料中标注为“9折”，具体是否涵盖年付小包与不限时流量包需在购物车结算页确认。而“原生住宅IP(官方)”属于品牌自述线路标签；在 data/availability.json 中，ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标为 vendor_reported，Gemini 标为 conditional（视节点而定），目前尚缺机场塔逐节点独立解锁截图验证。' }
]" />
