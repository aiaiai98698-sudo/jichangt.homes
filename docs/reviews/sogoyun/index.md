---
title: SOGO云深度评测：IEPL+BGP 专属客户端、9档体系倒挂算账与双测试边界｜机场塔
shortTitle: SOGO云评测
description: 独立评测非顶部在档品牌 SOGO云（SOGOYun）：完整拆解 IEPL+三网BGP、专属客户端不提供订阅链接的兼容边界、全 9 档套餐与四档不限时餐中的单价倒挂规律，以及 8/11 18:57 截图与 10/19 文字表双记录验证。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: SOGO云支持把订阅导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 不支持。根据 SOGO云入库档案与 compatibility.json 核查结果，SOGO云采用“专属客户端登录即用，不提供第三方订阅链接”（supportsThirdPartySub 为 false）。因此在 Clash Verge Rev、Shadowrocket 与 v2rayN 中均被标为 not_supported_proprietary_only，不适合依赖 OpenClash 软路由全家代理或自定义分流规则的高阶用户。
  - q: SOGO云月付四档和四档不限时流量包里，哪一档每百 GB 单价反而更低？
    a: SOGO云存在两次明显的“中档性价比高于次高档”现象：在月付 4 档中，优选版（¥45 / 350GB）折合每百 GB 仅 ¥12.86，不仅比基础版（¥16.67）低，也低于强化版（¥80 / 550GB，约 ¥14.55/百GB）和顶配版（¥150 / 1.1TB，约 ¥13.32/百GB）；而在一次性不限时包里，优选餐（¥220 / 250GB，¥88.00/百GB）同样比强化餐（¥450 / 500GB，¥90.00/百GB）每百 GB 更便宜。
  - q: SOGO云的候选优惠码 SOGO10000（9 折）和 sss777 有什么使用限制吗？
    a: 原始品牌资料收录了 SOGO10000（标为 9 折候选）与 sss777 两个优惠码，但未完整标注两者是否限制首单使用、是否排除年付小包或一次性不限时餐。下单前务必在官方购物车分别输入这两个代码，以系统实时扣减金额为准，避免按错误折扣估算成本。
  - q: SOGO云既有 2026-08-11 截图又有 2026-10-19 文字测速表，为什么截图显示 Shadowsocks 而资料写 VLESS？
    a: 这种情况在跨批次机场档案中并不罕见：品牌概括简介写明 VLESS 协议，但 2026-08-11 18:57:59 CST 使用 MAI-TEST-BOT 2.0.0-dev 跑测时工具端展示的节点协议为 Shadowsocks（可能因订阅节点组多协议并存或专属端底层外发差异导致）。由于 SOGO云不开放通用订阅文件供人工核验底层配置，我们如实保留两处不同记录，不作主观删改。
  - q: SOGO云能稳定解锁 Claude、Gemini 和 HBO Max 吗？
    a: 不可保证全节点可用。在 data/availability.json 中，品牌资料记载 ChatGPT、Netflix、Disney+、YouTube 与 TikTok 为 vendor_reported（厂商自述支持），但 Claude、Gemini、HBO Max 与 Spotify 均明确标为 conditional（视节点而定），且全站尚无 SOGO云的独立逐节点解锁实拍截图。建议先用 ¥25 月付基础版亲自验证高频使用的平台。
---

# SOGO云（SOGOYun）独立评测：IEPL+BGP 专属客户端与四档不限时餐体系

> <strong>评测核心（Answer-First）</strong>：<strong>SOGO云（SOGOYun）</strong>位列机场塔（<code>jichangt.homes</code>）全库档案第 21 号（<strong>非顶部 13 家商业榜但在档</strong>），路线标明为<strong>IEPL 专线＋三网 BGP 优化</strong>，宣传<strong>不限设备数量</strong>、<strong>不限速</strong>且覆盖 15 个国家和地区。产品形态上，SOGO云采用<strong>专属客户端登录即用（不提供第三方订阅链接）</strong>，并构建了罕见的<strong>全 9 档完整套餐体系</strong>（4 档月付 ＋ ¥98 年付小包 ＋ 4 档 ¥120–¥850 不限时流量包）。在证据侧，它同时拥有 <strong><code>2026-08-11 18:57:59 CST</code> MAI-TEST-BOT 实测截图</strong>与 <strong><code>2026-10-19</code> 五地区非晚高峰文字记录</strong>；但买前必须注意三点边界：<strong>第一，不兼容 Clash / Shadowrocket / 软路由；第二，强化版（¥80/550GB）与强化餐（¥450/500GB）存在单价倒挂；第三，Claude、Gemini、HBO Max 与 Spotify 明确标为“视节点而定”且候选优惠码 <code>SOGO10000</code> / <code>sss777</code> 适用边界待实核</strong>。

<InfrastructureSnapshot brand-slug="sogoyun" />

---

## 一、全站坐标定位：双证据加持下的专属端选手

在机场塔的非顶部在档库中，同时拥有完整 9 档定价表、<code>2026-08-11</code> 实测原图以及 <code>2026-10-19</code> 五地区文字表的品牌并不多，SOGO云便是其中资料相对充实的一家。然而，数据维度多并不代表没有“盲区”与“冲突点”。我们先按溯源等级核验其基础档案：

| 审计维度 | SOGO云当前数据库记录 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>档案序号与商业状态</strong> | 总库第 21 号（非顶部在档） | <code>user_supplied</code> | 独立活跃档案（<code>active_record</code>），不在 13 商业榜内 |
| <strong>运营年份与流量倍率</strong> | 均未披露（<code>null</code>） | <code>unknown</code> | 缺少建档年份与全节点是否 1x 倍率声明 |
| <strong>线路架构与地区数</strong> | IEPL 专线 ＋ 三网 BGP 优化 / 15 个国家地区 | <code>vendor_reported</code> | 三网 BGP 旨在改善电信/联通/移动首公里接入 |
| <strong>设备与速率官方口径</strong> | <strong>不限设备数量</strong> / 官方宣称不限速 | <code>vendor_reported</code> | 多终端登录友好，但实际并发速率仍受物理带宽制约 |
| <strong>客户端与订阅策略</strong> | <strong>专属客户端（不提供订阅链接）</strong> | <code>vendor_reported</code> | <strong>硬边界</strong>：Clash / Shadowrocket / v2rayN 不可用 |
| <strong>协议文字 vs 截图差异</strong> | 文字写 <code>VLESS</code> / 8/11 图见 <code>Shadowsocks</code> | <code>vendor_reported</code> / <code>measured</code> | 可能内部混用或专属端与测速端下发协议不同 |
| <strong>优惠码与完整套餐</strong> | 完整 9 档 / <code>SOGO10000</code>（9 折候选）、<code>sss777</code> | <code>vendor_reported</code> | 优惠码适用范围未完全标注，需购物车实试 |
| <strong>双批次性能记录</strong> | 8/11 <code>18:57:59 CST</code> 截图 ＋ 10/19 非高峰文字表 | <code>measured</code> / <code>user_supplied</code> | 8/11 落入晚高峰前夕，10/19 属于非高峰文字整理 |

---

## 二、全 9 档套餐账本与四档不限时包的“价格倒挂”审计

SOGO云在 <code>data/plans.json</code> 中完整收录了 9 档定价方案，覆盖按月重置、年付小包及一次性不限时包三大类。我们将每档的实际每百 GB 成本精确列算如下（1.1TB 按 `1126.4GB`、1.0TB 按 `1024GB` 原库口径核算）：

| 套餐名称 | 计费类型 | 标称价格 | 流量额度 (重置) | 状态标记 | 折合单 GB 成本 | 每百 GB 单位成本 | 成本结构与选型评估 |
|---|---|---:|---:|---|---:|---:|---|
| <strong>基础版</strong> | 月付 | ¥25.0 | 150GB/月 | <code>active_record</code> | ¥0.167 / GB | ¥16.67 / 百GB | 标准入门试错门槛，对标飞猫/星岛梦/光速云月付 |
| <strong>优选版</strong> | 月付 | <strong>¥45.0</strong> | <strong>350GB/月</strong> | <code>active_record</code> | <strong>¥0.129 / GB</strong> | <strong>¥12.86 / 百GB</strong> | <strong>全系月付单价最低甜蜜点</strong>，反超更高两档 |
| <strong>强化版</strong> | 月付 | ¥80.0 | 550GB/月 | <code>active_record</code> | ¥0.145 / GB | ¥14.55 / 百GB | <strong>价格倒挂</strong>：比优选版贵 ¥35 仅多 200GB |
| <strong>顶配版</strong> | 月付 | ¥150.0 | 1126.4GB/月 | <code>active_record</code> | ¥0.133 / GB | ¥13.32 / 百GB | 单价仍微高于 ¥45 优选版，仅胜在单号 1.1TB 配额 |
| <strong>小包-年付版</strong> | 年付 | ¥98.0 | 60GB/月 | <code>active_record</code> | ¥0.136 / GB | ¥13.61 / 百GB | 折合 ¥8.17/月（年总 720GB），接近百元档主流 |
| <strong>SOGO基础餐不限时版</strong> | 一次性 | ¥120.0 | 120GB (总额) | <code>limited</code> | ¥1.000 / GB | ¥100.00 / 百GB | 标为限量，每 GB 整 1 元，仅限极低频备用 |
| <strong>SOGO优选餐不限时版</strong> | 一次性 | ¥220.0 | 250GB (总额) | <code>limited</code> | ¥0.880 / GB | <strong>¥88.00 / 百GB</strong> | 不限时中档，单价反而低于 500GB 强化餐 |
| <strong>SOGO强化餐不限时版</strong> | 一次性 | ¥450.0 | 500GB (总额) | <code>limited</code> | ¥0.900 / GB | ¥90.00 / 百GB | <strong>再次倒挂</strong>：单价高于优选餐且总预付偏高 |
| <strong>SOGO至尊餐不限时版</strong> | 一次性 | ¥850.0 | 1024GB (总额) | <code>limited</code> | ¥0.830 / GB | ¥83.01 / 百GB | 高额预付风险突出，需警惕长期存续风险 |

### 买 SOGO云前必须看懂的三条财务规律

1. <strong>月付“优选版（¥45/350GB）”把更高两档衬托出了明显倒挂</strong>：在月付序列中，从基础版（¥25/150GB）升到优选版（¥45/350GB）只加了 ¥20 却多给了整整 200GB，单价瞬间从 ¥16.67 跌至 <strong>¥12.86/百GB</strong>；但从优选版升到强化版（¥80/550GB）时，多花 ¥35 同样只多给 200GB，单价反而涨回 ¥14.55/百GB！即便是 1.1TB 顶配版（¥150），折合 ¥13.32/百GB 也没有跑赢优选版。对于个人使用而言，<strong>优选版 ¥45/350GB 是 SOGO云整张月付价目表里的最优解</strong>。
2. <strong>四档“不限时餐”横向对比全站不限时梯队</strong>：把 SOGO云四档标为 <code>limited</code> 的不限时包放到站内[一次性不限时专题](/pricing/one-time/)对比会发现，SOGO云的单位成本（<strong>¥83.01–¥100.00 / 百GB</strong>）虽然比暮光加速（¥119.9–¥146.0/百GB）与灵动云历史包（¥112.4–¥132.7/百GB）低一截，但依然显著高于同站具备开放 Clash 订阅的商业主力——例如[光速云](/reviews/guangsuyun/) 147 永久套餐（¥147/247GB，<strong>¥59.51/百GB</strong>）、[星岛梦](/reviews/xingdaomeng/)永久 1TB（¥600/1000GB，<strong>¥60.00/百GB</strong>）或[飞猫云](/reviews/flycat/)不限时（¥680/1000GB，<strong>¥68.00/百GB</strong>）。而且考虑到[长期订阅风险](/intel/long-term-risk/)，不建议未经长测直接投入 ¥450–¥850 到单一专属端品牌。
3. <strong>小包年付 ¥98 vs 站内 ¥96–¥99 年付档</strong>：SOGO云小包年付 ¥98 提供 60GB/月（¥8.17/月），与[星岛梦](/reviews/xingdaomeng/)（¥96/年 60GB/月）、[U1S1](/reviews/u1s1/)（¥96/年 60GB/月）、[闪跃](/reviews/shanyue/)（¥96/年 60GB/月）以及[光速云](/reviews/guangsuyun/)（¥99/年 69GB/月）几乎贴身肉搏。由于 SOGO云同样不提供第三方订阅链接且缺 <code>20:00–23:00</code> 纯晚高峰图片，如果您看重 Clash 自由度和额外 9GB/月流量，光速云轻量版显然更具账面优势；如果您需要多台设备共享官方专属客户端（不限设备数），则可先用 ¥25 月付试水 SOGO云。

---

## 三、双性能记录对照：<code>10/19</code> 文字表与 <code>8/11 18:57</code> 实测图

SOGO云在站内同时拥有两份不同来源、不同时间、不同测试手段的性能档案，读懂它们的各自边界至关重要：

### 1. <code>2026-10-19</code> 非晚高峰五地区文字测速表

<PerformanceMonitoringChart brand-slug="sogoyun" />

根据 <code>data/performance.json</code> 记录（<code>non_peak_hours</code>，用户整理文字表，缺原图与环境参数）：
- <strong>香港</strong>：<code>26ms</code> / <code>488Mbps</code>
- <strong>新加坡</strong>：<code>43ms</code> / <code>401Mbps</code>
- <strong>日本</strong>：<code>57ms</code> / <code>137Mbps</code>
- <strong>台湾</strong>：<code>39ms</code> / <code>118Mbps</code>
- <strong>美国</strong>：<code>140ms</code> / <code>17Mbps</code>

与前面评测的[闪跃](/reviews/shanyue/)极为相似，SOGO云在 10/19 非高峰表里同样呈现出<strong>“港新高速（401–488Mbps）、日台百兆出头（118–137Mbps）、美国落回 17Mbps（140ms）”</strong>的显著梯次落差。这也提醒所有依赖美西原生节点处理重度大文件或高清拉流的用户：不能凭港新近区的高吞吐来推定美国节点的速度上限。

### 2. <code>2026-08-11 18:57:59 CST</code> 原始测试截图核验

<EvidenceLightbox brand-slug="sogoyun" />

- <strong>拍摄时间</strong>：<code>2026-08-11 18:57:59 CST</code>（处于晚高峰前夕 `18:00–19:59` 区间，比午后 14:00–15:00 批次负载更接近晚间用网特征，但仍早于 20:00–23:00 核心高峰）。
- <strong>测试工具与后端</strong>：<code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 后端），原图大小 <code>2,025,716 bytes</code>，SHA-256 完整校验保留。
- <strong>协议展示差异</strong>：图内显示协议为 <code>Shadowsocks</code>，而品牌简介资料写入 <code>VLESS</code>，因此必须按“不篡改原始证据”原则分别保留。
- <strong>证明红线</strong>：本图未测试 AI 与流媒体解锁，亦未附带原始 CSV/JSON 机读数据，仅作为单日珠海联通单后端的视觉快照参考。

---

## 四、专属端架构边界与 AI/流媒体“有条件”清单

<NetworkPathObservatory title="SOGO云 IEPL 专线＋三网 BGP＋专属客户端架构模型" route-kind="IEPL" upstream-note="标称覆盖 15 个国家地区且不限设备数，不开放第三方订阅链接" />

在客户端兼容层，SOGO云的定位非常纯粹——<strong>不限设备数、官方自研 App 登录即用，但彻底关闭第三方订阅导出</strong>。对家用软路由（[OpenClash](/clients/openclash/) / [Nikki](/clients/nikki/)）、习惯用 [Clash Verge Rev](/clients/clash-verge-rev/) 写精细分流规则的电脑极客，以及 iOS 端已经买好 [Shadowrocket](/clients/shadowrocket/) / [Surge](/clients/surge/) 的用户而言，这属于明显的功能减分项；但对多手机/多电脑家庭用户（利用不限设备特性）与怕配置订阅的新手，则降低了上手门槛。

<ServiceAvailabilityMatrix brand-slug="sogoyun" />

在内容解锁维度，<code>data/availability.json</code> 记录了两条明确分层：ChatGPT、Netflix、Disney+、YouTube、TikTok 属于品牌资料自述支持（<code>vendor_reported</code>）；而 <strong>Claude、Gemini、HBO Max 与 Spotify 均明确标为 <code>conditional</code>（视节点而定）</strong>。考虑到目前尚无独立逐节点解锁截图验证，如果您主用 Claude 或 Gemini，务必先买 ¥25 基础版实测目标地区节点后再决定是否升级 ¥45 优选版。

---

## 五、完整档案与对照工具

- [查看 SOGO云 完整结构化档案与套餐明细表](/brands/sogoyun/)
- [查看 专属客户端 vs 第三方订阅横向专题](/compare/exclusive-client-vs-subscription/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="SOGO云"
  brand-slug="sogoyun"
  register-url="https://guangs.sogoyunaff.cc/#/?code=327Vs0w7"
  :coupons="['SOGO10000', 'sss777']"
  review-url="/reviews/sogoyun/"
  note=""
/>

<FaqAccordion :items="[
  { q: 'SOGO云支持把订阅导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '不支持。根据 SOGO云入库档案与 compatibility.json 核查结果，SOGO云采用“专属客户端登录即用，不提供第三方订阅链接”（supportsThirdPartySub 为 false）。因此在 Clash Verge Rev、Shadowrocket 与 v2rayN 中均被标为 not_supported_proprietary_only，不适合依赖 OpenClash 软路由全家代理或自定义分流规则的高阶用户。' },
  { q: 'SOGO云月付四档和四档不限时流量包里，哪一档每百 GB 单价反而更低？', a: 'SOGO云存在两次明显的“中档性价比高于次高档”现象：在月付 4 档中，优选版（¥45 / 350GB）折合每百 GB 仅 ¥12.86，不仅比基础版（¥16.67）低，也低于强化版（¥80 / 550GB，约 ¥14.55/百GB）和顶配版（¥150 / 1.1TB，约 ¥13.32/百GB）；而在一次性不限时包里，优选餐（¥220 / 250GB，¥88.00/百GB）同样比强化餐（¥450 / 500GB，¥90.00/百GB）每百 GB 更便宜。' },
  { q: 'SOGO云的候选优惠码 SOGO10000（9 折）和 sss777 有什么使用限制吗？', a: '原始品牌资料收录了 SOGO10000（标为 9 折候选）与 sss777 两个优惠码，但未完整标注两者是否限制首单使用、是否排除年付小包或一次性不限时餐。下单前务必在官方购物车分别输入这两个代码，以系统实时扣减金额为准，避免按错误折扣估算成本。' },
  { q: 'SOGO云既有 2026-08-11 截图又有 2026-10-19 文字测速表，为什么截图显示 Shadowsocks 而资料写 VLESS？', a: '这种情况在跨批次机场档案中并不罕见：品牌概括简介写明 VLESS 协议，但 2026-08-11 18:57:59 CST 使用 MAI-TEST-BOT 2.0.0-dev 跑测时工具端展示的节点协议为 Shadowsocks（可能因订阅节点组多协议并存或专属端底层外发差异导致）。由于 SOGO云不开放通用订阅文件供人工核验底层配置，我们如实保留两处不同记录，不作主观删改。' },
  { q: 'SOGO云能稳定解锁 Claude、Gemini 和 HBO Max 吗？', a: '不可保证全节点可用。在 data/availability.json 中，品牌资料记载 ChatGPT、Netflix、Disney+、YouTube 与 TikTok 为 vendor_reported（厂商自述支持），但 Claude、Gemini、HBO Max 与 Spotify 均明确标为 conditional（视节点而定），且全站尚无 SOGO云的独立逐节点解锁实拍截图。建议先用 ¥25 月付基础版亲自验证高频使用的平台。' }
]" />
