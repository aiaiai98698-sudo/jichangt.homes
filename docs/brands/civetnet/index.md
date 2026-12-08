---
title: 灵猫网络机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 灵猫网络档案
description: 灵猫网络（CivetNet）完整品牌档案：总库#19、非顶部13家商业名单，2025年运营 / 1x无倍率+不限设备 / 仅专属客户端（不提供第三方订阅）/ 6档完整套餐（含详细表25元150GB与旧摘要19元历史差异 evt-008）/ 含2026-08-11 18:45截图与10/19文字表。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 灵猫网络在机场塔属于顶部 13 家商业推荐吗？它现在是什么档案状态？
    a: "不在。灵猫网络（CivetNet，civetnet）在机场塔原始总库编号为 #19，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃收录实体，并未列入 01 光速云至 13 快狸固定商业推荐序列。机场塔（jichangt.homes）与 Telegram @XXFF555333 均非灵猫网络官方客服。"
  - q: 为什么灵猫网络档案里同时出现 ¥25/150GB 和旧摘要 ¥19/月两条价格？哪个才是现行参考？
    a: 根据站内 data/price-history.json 与风险台账 evt-008（documented_conflict），详细结构化价格表记载“灵猫·月付Small”为 ¥25.0/150GB（每月重置），而早期推广摘要中流传的 ¥19/月记录因缺少流量额度与重置周期字段（trafficGb 为 null），已封存至历史归档供核对溯源。当前预算应以详细表 ¥25/150GB 为基准，具体以官网结账页为准。
  - q: 灵猫网络可以使用 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由订阅吗？
    a: 不可以。根据 data/brands.json 与 data/compatibility.json 明确记录，灵猫网络采用自研专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，不适合依赖 OpenWrt 软路由或终端 TUN 分流规则的用户。
  - q: 灵猫网络的优惠码 lmao888 和 lingmao 有什么区别？年付小包能用吗？
    a: 站内资料与 evt-008 冲突台账同时收录了 lmao888 与 lingmao 两套候选优惠码，其中品牌字段明确标注 lingmao 为“8折，年付小包不适用”，而 lmao888 的具体折扣幅度与适用范围在原始资料中未详列。结账前建议分别在购物车试填核对最终实付金额。
  - q: 灵猫网络 2026-08-11 截图与 10/19 文字表能证明晚高峰或 AI 解锁稳定吗？
    a: 不能直接下此结论。ev-civetnet-0811 截图（Shadowsocks / MAI-TEST-BOT 2.0.0-dev）采集于 2026-08-11 18:45:40 CST（傍晚单日单后端快照），且未包含 AI 或流媒体解锁测项；10/19 五地区文字表亦明确标注为 non_peak_hours（非晚高峰）。ChatGPT、Claude、Netflix 等 8 项平台目前为 vendor_reported（品牌自述），Gemini 为 conditional（视节点而定），均缺逐节点独立解锁截图。
---

# 灵猫网络（CivetNet）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：灵猫网络在机场塔原始总库中编号 <strong>#19</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：2025 年运营 / 专线加速 / <code>1x</code> 倍率与不限设备使用 / <strong>仅专属客户端登录即用（明确不提供第三方订阅链接）</strong> / 6 档完整套餐（<code>¥25.0</code>/150GB 起，含 <code>¥85.0</code> 年付小包）。同时如实记录 <code>evt-008</code> 价格与优惠码差异：<strong>详细表月付 Small 为 <code>¥25/150GB</code>，旧摘要 <code>¥19/月</code> 已归档至历史价格时间线</strong>，优惠码存在 <code>lmao888</code> 与 <code>lingmao</code>（8折，年付小包不适用）两套候选。证据面收录 <code>2026-08-11 18:45:40 CST</code> <code>MAI-TEST-BOT</code> 实测截图与 <code>2026-10-19</code> 五地区非晚高峰文字表，缺逐节点流媒体/AI 截图。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="civetnet" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）Signal Tower 架构的全库 33 家实体分类中，<strong>灵猫网络（CivetNet，<code>civetnet</code>）</strong>原始总库编号为 <code>#19</code>，商业展示顺位为 <code>null</code>（<code>isPrimaryCommercial: false</code>）。本站将第一商业主推（<code>01 光速云</code>）及前 13 家固定商业推荐顺序与完整品牌档案馆严格解耦：第 <code>#14–#30</code> 位的 17 家活跃品牌同样依据统一口径建档核验，不会因未入商业前列而删减结构化参数或屏蔽其优惠与价格线索。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #19 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），不占前 13 商业展位 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 较新运营记录，2025–2026 跨期已出现过一次摘要价格口径修订 |
| <strong>标称线路与地区覆盖</strong> | 专线加速 / 香港、台湾、日本、美国、新加坡 | <code>vendor_reported</code> | 覆盖东亚、东南亚与美西五大常用地区，各区节点总数未单列 |
| <strong>公开协议与测速口径</strong> | 原文未明确标注（8/11 图见 Shadowsocks） | <code>unknown</code> / <code>measured</code> | 文字表未披露协议矩阵，实测图界面显示 Shadowsocks |
| <strong>设备限制、倍率与带宽</strong> | 不限设备使用 · <code>1x</code> · 不限速（官方宣称） | <code>vendor_reported</code> | 明确写出 <code>1x</code> 流量倍率且不限设备，适合多端同步登录 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>lmao888</code>、<code>lingmao</code> | <code>user_supplied</code> | <code>lingmao</code> 标明 8 折且年付小包不适用，<code>lmao888</code> 折扣待实测 |

---

## 二、线路架构、协议线索与“仅专属客户端”兼容边界

1. <strong>专线加速标称与协议线索的交叉印证</strong>：灵猫网络在基础品牌说明中仅概括标称为 <strong>专线加速</strong>，并宣称“不限速”与覆盖 <strong>香港、台湾、日本、美国、新加坡</strong> 五地，同时其 <code>protocols</code> 数组在 <code>data/brands.json</code> 中为空（原文未明确标注）。不过，在 <code>data/evidence.json</code> 收录的 <code>ev-civetnet-0811</code> 实测截图中，<code>MAI-TEST-BOT 2.0.0-dev</code> 界面明确显示其测试分组使用的底层协议为 <strong>Shadowsocks</strong>。由于品牌方采用封闭式客户端分发节点，普通用户无法直接读取完整服务端节点配置文件，也不排除客户端内部动态调度多协议的可能性。
2. <strong>明确封闭的“仅专属客户端”政策（<code>supportsThirdPartySub: false</code>）</strong>：根据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 核验，灵猫网络与站内 [飞猫云](/brands/flycat/)（#03）、[隐形人](/brands/invisible/)（#09）、[Firefly](/brands/firefly/)（#17）、[SOGO云](/brands/sogoyun/)（#21）、[闪跃](/brands/shanyue/)（#23）、[全球云](/brands/globalcloud/)（#24）同属 7 家明确“仅提供专属客户端、不提供第三方订阅链接”的品牌。其兼容性矩阵状态如下：
   - <strong>专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>（账号密码登录即用，免去导入配置与寻找海外版客户端的门槛）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标为 <strong><code>not_supported_proprietary_only</code></strong>；
   - <strong>sing-box 系列客户端（SFI/SFA/SFM）</strong>：标为 <code>unknown</code>（无开放订阅链接，无法按标准流程导入）。
3. <strong>工程使用边界提醒</strong>：正如站内 [专属客户端 vs 第三方通用订阅深度对比](/compare/exclusive-client-vs-subscription/) 所分析，封闭专属端降低了零基础用户的使用成本，但也意味着您 <strong>无法接入 OpenWrt 软路由（OpenClash / PassWall2 / Nikki / HomeProxy）</strong>、无法在无桌面 Linux 服务器通过 v2rayA 托管，也较难在终端开发工具（如 Codex CLI、Claude Code、Docker）中通过开源内核（Mihomo / sing-box）自定义 L3 TUN 精细分流规则。有路由器或开发工具链硬需求的用户，应改选开放订阅品牌。

---

## 三、完整 6 档套餐清单与历史价格冲突考证（<code>evt-008</code>）

依据 <code>data/plans.json</code>，灵猫网络当前结构化建档共 <strong>6 档活跃套餐</strong>（2 档月付 + 1 档季付 + 3 档年付，<code>hasFullPlanTable: true</code>，未设一次性不限时流量包）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 灵猫·月付Small | 月付 | ¥25.0 | 150.0GB | 每月重置 | ¥25.00 | ¥16.67 | active_record |
| 灵猫·月付Big | 月付 | ¥45.0 | 300.0GB | 每月重置 | ¥45.00 | ¥15.00 | active_record |
| 灵猫·季付Big | 季付 | ¥125.0 | 300.0GB | 每月重置（季共 900GB） | ¥41.67 | ¥13.89 | active_record |
| 灵猫·年付小包 | 年付 | ¥85.0 | 45.0GB | 每月重置（年共 540GB） | ¥7.08 | ¥15.74 | active_record |
| 灵猫·年付Small | 年付 | ¥195.0 | 150.0GB | 每月重置（年共 1800GB） | ¥16.25 | ¥10.83 | active_record |
| 灵猫·年付Big | 年付 | ¥295.0 | 300.0GB | 每月重置（年共 3600GB） | ¥24.58 | ¥8.19 | active_record |

### 1. 单位成本梯度的结构解读

- <strong>月付/季付试错区间（¥13.89–¥16.67 / 百GB）</strong>：月付 Small（¥25/150GB，¥16.67/100GB）与同样仅限专属端的 [飞猫云](/brands/flycat/) 星耀版（¥25/150GB）、[SOGO云](/brands/sogoyun/) 基础版（¥25/150GB）及 [Firefly](/brands/firefly/) Lite（¥25/150GB）处于同一标价起跑线；月付 Big 升至 ¥45/300GB（¥15.00/100GB），季付 Big 进一步降至折合 ¥41.67/月（¥13.89/100GB），无倒挂异常。
- <strong>年付两极分化明显</strong>：「灵猫·年付小包」¥85/年（每月 45GB，折合 ¥7.08/月、¥15.74/100GB）虽然降低了整年支出门槛，但单位流量单价高于月付 Big，且官方明注优惠码 <code>lingmao</code>（8折）对该年付小包不适用；相比之下，「灵猫·年付Big」（¥295/年·每月 300GB，折合 ¥24.58/月、<strong>¥8.19/100GB</strong>）单位成本较月付 Big 直接下降 45.4%，但一次性年付在缺乏多日全网晚高峰证据的前提下需谨慎权衡长周期锁死风险。

### 2. 历史价格与旧摘要差异记录（<code>evt-008</code>）

<PriceHistoryTimeline brand-slug="civetnet" />

根据 <code>data/price-history.json</code>（<code>hist-civetnet-old</code>）与风险台账 <code>evt-008</code>（<code>documented_conflict</code>，记录日期 <code>2026-12-08</code>）：
- <strong>旧摘要月付 <code>¥19/月</code> vs 详细表 <code>¥25/150GB</code></strong>：在早期推广渠道的简短摘要中曾出现过 <code>¥19/月</code> 的月付表述，该条记录缺失流量数额（<code>trafficGb: null</code>）与重置周期说明（<code>trafficReset: unknown</code>）；而核对后录入的完整结构化详细表中，“灵猫·月付Small”明确标价为 <code>¥25.0</code>/150GB。机场塔未强行抹去早期 <code>¥19</code> 线索，而是将其标为 <code>historical</code>（已归档）并与现行表并列展示，避免读者被过时口播误导。
- <strong>双优惠码并存差异</strong>：台账同时记录了 <code>lmao888</code> 与 <code>lingmao</code> 两枚优惠码。其中 <code>lingmao</code> 已知规则为“8折，年付小包不适用”，若假设 <code>lingmao</code> 8折可作用于月付 Small（¥25 × 0.8 = ¥20）或年付 Small（¥195 × 0.8 = ¥156），实际可用性仍须以收银台实时校验为准。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="civetnet" />

据 <code>data/performance.json</code> 收录的 <code>2026-10-19</code> 用户整理五地区文字表（<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>22ms</code>，下载 <code>492Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>46ms</code>，下载 <code>409Mbps</code>；
- <strong>日本</strong>：延迟 <code>57ms</code>，下载 <code>147Mbps</code>；
- <strong>台湾</strong>：延迟 <code>40ms</code>，下载 <code>109Mbps</code>；
- <strong>美国</strong>：延迟 <code>164ms</code>，下载 <code>19Mbps</code>。

该组数值呈现出港新在非晚高峰突破 400Mbps、日台在 100–150Mbps、美国落至 19Mbps 的典型分布；但因缺失原始测速图、测试客户端及本地运营商参数，仅可作闲时参考基线，不构成跨品牌排名依据。

### 2. 2026-08-11 原始节点测速截图（<code>ev-civetnet-0811</code>）

<EvidenceLightbox brand-slug="civetnet" />

- <strong>原始文件与时间戳</strong>：归档文件 <code>灵猫网络-节点测速实测.png</code>（<code>1122×1402</code>，SHA-256 <code>7C45738CE7E5A46F4AC8379B5C684E5F3C5AD763F1AC03ADDC0B786E7A7AC10F</code>）底部打印时间为 <strong><code>2026-08-11 18:45:40</code>（CST）</strong>，属于 <code>batch-2026-08-11</code> 的傍晚时段（<code>daytime_or_evening</code>），工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，显示协议为 <code>Shadowsocks</code>。
- <strong>审校边界与证据空白</strong>：该图状态为 <code>review-required</code>（未提供原始机读 CSV/JSON），完整保留节点延迟、吞吐及 UDP/NAT 字段；站内<strong>尚无灵猫网络在 20:00–23:00 晚高峰（如 7/18-19 批次）或三网对比（如 8/19 MiaoKo 批次）的实测原图</strong>，因此不能由 18:45 单日单后端截图外推全国电信/移动用户深夜高峰体验。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="civetnet" />

依据 <code>data/availability.json</code>，灵猫网络在 <strong>ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify</strong> 8 项平台上均标记为 <strong><code>vendor_reported</code></strong>（品牌资料记载支持），<strong>Gemini</strong> 标记为 <strong><code>conditional</code></strong>（视具体节点而定）。由于 <code>2026-08-11</code> 截图仅测试速度与延迟/NAT 而不含流媒体或 AI 解锁结果，上述平台支持情况目前缺少机场塔独立逐节点解锁截图验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>仅限专属客户端</strong>，买前确认自己没有 Clash/Shadowrocket/OpenWrt 软路由或终端 TUN 规则分流需求；第二，<strong>价格与优惠码核实</strong>，勿以旧摘要 <code>¥19</code> 预算，应按 <code>¥25</code> 月付 Small 起步并在结账页实测 <code>lmao888</code> 与 <code>lingmao</code>；第三，<strong>不建议跳过月付直接购买 ¥295 年付 Big</strong>，由于缺乏晚高峰实测图与三网样本，先用 ¥25 月付实测本地晚间表现更为稳妥；第四，虽然档案明确了 <code>1x</code> 倍率与不限设备数，仍需注意不同地区节点的实际单线程稳定性差异（10/19 文字表中美国仅 19Mbps）。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 灵猫网络 独立深度评测文章](/reviews/civetnet/)
   - <strong>同类“仅专属端”品牌对照</strong>：商业序列内同样不提供第三方订阅的 [飞猫云档案](/brands/flycat/)（#03，¥25/150GB 起，含 ¥84 年付学生版）与 [隐形人档案](/brands/invisible/)（#09，IPLC 专线），以及同在非顶部库内的 [SOGO云档案](/brands/sogoyun/)（#21）、[闪跃档案](/brands/shanyue/)（#23）与 [全球云档案](/brands/globalcloud/)（#24）；深度模式差异可看 [专属客户端 vs 第三方通用订阅对比](/compare/exclusive-client-vs-subscription/)。
   - <strong>开放订阅替代路径</strong>：若需 Clash Verge Rev / Shadowrocket / 软路由开放订阅，可对比商业第一主推 [光速云档案](/brands/guangsuyun/)（#01，¥25/168GB 起，含 5 份 MiaoKo 三网截图）或 [极连云档案](/brands/jilianyun/)（#07，¥18/100GB 起，含 22:46 晚高峰图）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="灵猫网络"
  brand-slug="civetnet"
  register-url="https://vip01.civetnet.com/#/?code=Xn87CtPJ"
  :coupons="['lmao888', 'lingmao']"
  review-url="/reviews/civetnet/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '灵猫网络在机场塔属于顶部 13 家商业推荐吗？它现在是什么档案状态？', a: '不在。灵猫网络（CivetNet，civetnet）在机场塔原始总库编号为 #19，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃收录实体，并未列入 01 光速云至 13 快狸固定商业推荐序列。机场塔（jichangt.homes）与 Telegram @XXFF555333 均非灵猫网络官方客服。' },
  { q: '为什么灵猫网络档案里同时出现 ¥25/150GB 和旧摘要 ¥19/月两条价格？哪个才是现行参考？', a: '根据站内 data/price-history.json 与风险台账 evt-008（documented_conflict），详细结构化价格表记载“灵猫·月付Small”为 ¥25.0/150GB（每月重置），而早期推广摘要中流传的 ¥19/月记录因缺少流量额度与重置周期字段（trafficGb 为 null），已封存至历史归档供核对溯源。当前预算应以详细表 ¥25/150GB 为基准，具体以官网结账页为准。' },
  { q: '灵猫网络可以使用 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由订阅吗？', a: '不可以。根据 data/brands.json 与 data/compatibility.json 明确记录，灵猫网络采用自研专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，不适合依赖 OpenWrt 软路由或终端 TUN 分流规则的用户。' },
  { q: '灵猫网络的优惠码 lmao888 和 lingmao 有什么区别？年付小包能用吗？', a: '站内资料与 evt-008 冲突台账同时收录了 lmao888 与 lingmao 两套候选优惠码，其中品牌字段明确标注 lingmao 为“8折，年付小包不适用”，而 lmao888 的具体折扣幅度与适用范围在原始资料中未详列。结账前建议分别在购物车试填核对最终实付金额。' },
  { q: '灵猫网络 2026-08-11 截图与 10/19 文字表能证明晚高峰或 AI 解锁稳定吗？', a: '不能直接下此结论。ev-civetnet-0811 截图（Shadowsocks / MAI-TEST-BOT 2.0.0-dev）采集于 2026-08-11 18:45:40 CST（傍晚单日单后端快照），且未包含 AI 或流媒体解锁测项；10/19 五地区文字表亦明确标注为 non_peak_hours（非晚高峰）。ChatGPT、Claude、Netflix 等 8 项平台目前为 vendor_reported（品牌自述），Gemini 为 conditional（视节点而定），均缺逐节点独立解锁截图。' }
]" />
