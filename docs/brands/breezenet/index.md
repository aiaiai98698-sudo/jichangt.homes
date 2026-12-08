---
title: 微风网络机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 微风网络档案
description: "微风网络（BreezeNet）完整品牌档案：实体编号 #04、商业展示第 04 位、IEPL+VLESS、6 档套餐含历史 7 元价格差异事件（evt-005）及 2026-07-19 50 节点珠海联通实测截图。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么微风网络在旧摘要里写着 7 元/月（50GB），但现在套餐表却是乘风 27 元/月（200GB）？
    a: 这是站内已记录的历史价格差异事件（evt-005，documented_conflict）。旧摘要中的 ¥7/50GB 已作为历史归档条目（hist-breezenet-old）封存；当前详细套餐表记录的入门月付为乘风 ¥27/200GB，年付为清风 ¥137/100GB/月。因此应以现行详细表及官网实际结账页为准，切勿按旧摘要 ¥7 预算进场。
  - q: 微风网络公开协议写 VLESS，它支持 Clash Verge Rev 或 Shadowrocket 吗？
    a: 目前档案无法默认确认。尽管品牌资料标注了 VLESS 协议，但在 data/compatibility.json 中，其专属客户端记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 singBoxClients 全部记为 unknown。由于第三方订阅开放政策未明确披露，不可默认归入 Clash 兼容，须在后台核实订阅形式。
  - q: 2026-07-19 微风网络测速截图中香港速度很高，为什么还把台湾 02 和日本 05 异常写出来？
    a: 机场塔执行零美化实测原则。在 2026-07-19 18:38:20 CST（珠海联通 9Gbps 32 线程，Vless）50 节点实测中，香港 01–15 确录得均值 468.91–546.20 MB/s（最高 570–619MB），但同一张图也真实记录了台湾 02 出现 0.00B/s、日本 05 仅 8.00KB、美国 10 节点均速 9.90–21.03MB 的样本。同时保留高值与故障值，才能帮助用户客观评估单节点容灾需求。
  - q: 微风网络目前是否有独立验证的 ChatGPT、Netflix 或 YouTube 送中实测截图？
    a: 尚无独立逐项解锁截图。在 data/availability.json 中，微风网络的 Gemini 记为 conditional，其余 8 项 AI 与流媒体均标为 vendor_reported（品牌资料记载支持）。2026-07-19 截图主要展示速率与 TLS/HTTPS 延迟，未附带流媒体解锁测试模块，实际解锁需月付实测验证。
---

# 微风网络（BreezeNet）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>微风网络（BreezeNet）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#04</strong>，处于 13 家商业推荐序列的 <strong>商业展示第 04 位</strong>，当前状态为 <code>active_record</code>。品牌资料记载自 <strong>2023 年</strong> 起运营，标称线路为 <strong>IEPL 专线</strong>、公开协议为 <strong>VLESS</strong>，覆盖香港、新加坡、日本与美国四大核心地区。微风网络档案最显著的两项结构化特征在于：其一，保留了 2026-07-19 18:38 CST 珠海联通 9Gbps 50 节点原始测速截图（兼见香港高吞吐与台湾 02 零速/日本 05 极低速异常）；其二，明确登记了一起历史价格差异事件（<code>evt-005</code>：旧摘要 7 元/50GB 与当前详细表 27 元/200GB 冲突）。

<InfrastructureSnapshot brand-slug="breezenet" />

## 一、基础实体边界与客户端兼容审核

按照机场塔商业隔离规范，第 04 位的商业展示顺位仅用于「机场转达」目录排位，与非顶部商业库（如无忧链接、小明 Cloud）及 4 家 <code>historical</code> 历史归档品牌不构成主观偏袒。站点联络账号 Telegram <code>@XXFF555333</code> <strong>非微风网络官方客服</strong>，无法处理账号充值、节点故障或任何退款请求，本站亦不对任何品牌作永久可用或在线率担保。

<table>
  <thead>
    <tr>
      <th>实体审计维度</th>
      <th>档案核验记录</th>
      <th>来源分类与审计备注</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>实体编号 / 商业顺位</strong></td>
      <td><code>#04</code> / 商业展示第 04 位</td>
      <td>商业序列固定顺位，不代表跨品牌客观排名</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2023 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 品牌资料原始年份</td>
    </tr>
    <tr>
      <td><strong>标称线路与协议</strong></td>
      <td>IEPL 专线 · 公开协议 <code>VLESS</code></td>
      <td><code>vendor_reported</code>；2026-07-19 截图证实使用 Vless 协议</td>
    </tr>
    <tr>
      <td><strong>区域节点覆盖</strong></td>
      <td>香港、新加坡、日本、美国</td>
      <td>相比光速云/星岛梦覆盖地区更聚焦主流亚太与美线</td>
    </tr>
    <tr>
      <td><strong>设备数、倍率与支付</strong></td>
      <td>设备限制 <code>null</code> · 流量倍率 <code>null</code> · 支付方式未详列</td>
      <td>购买前须在官网套餐详情页核对并发设备上限与流量倍率</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>flat888</code></td>
      <td><code>user_supplied</code>；具体折扣率与排除规则以官网结账页为准</td>
    </tr>
  </tbody>
</table>

在客户端兼容维度，尽管微风网络公开标明了 <code>VLESS</code> 协议并在 2026-07-19 截图中由喵速 4.7.0 识别为 <code>Vless</code>，但协议本身并不自动等价于开放了第三方订阅链接。依据 <code>data/compatibility.json</code> 记录，微风网络的 <code>proprietaryClient</code> 标记为 <code>not_reported</code>，<code>supportsThirdPartySub</code> 为 <code>null</code>，而 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、[v2rayN](/clients/v2rayn/) 与 <code>singBoxClients</code> 均处于 <code>unknown</code> 状态。站方编辑准则明确要求：<strong>资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容</strong>。计划在桌面端 Mihomo 内核或 [OpenWrt](/clients/openwrt/) 软路由上运行的用户，注册后请第一时间核实后台是否提供 Clash/Mihomo 或通用 VLESS 订阅地址。

## 二、六档结构化套餐清单与历史价格冲突考证（evt-005）

微风网络在 <code>data/plans.json</code> 中共记录 6 档现行参考套餐（<code>hasFullPlanTable: true</code>），包括 3 档常规月付、1 档年付以及 2 档标为 <code>limited</code> 的一次性不限时包。此外，<code>data/price-history.json</code> 与 <code>data/risk-events.json</code> 单独保留了 1 条历史冲突记录：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>乘风 (Riding)</strong> | 月付 | ¥27.0 | 200.0GB | 每月重置 | ¥0.135 / GB | <code>active_record</code> |
| <strong>破风 (Breaking)</strong> | 月付 | ¥57.0 | 500.0GB | 每月重置 | ¥0.114 / GB | <code>active_record</code> |
| <strong>御风 (Mastery)</strong> | 月付 | ¥127.0 | 1200.0GB | 每月重置 | <strong>¥0.106 / GB</strong> | <code>active_record</code> |
| <strong>清风 (Breeze)</strong> | 年付 | ¥137.0 | 100.0GB | 每月重置 | ¥0.114 / GB | <code>active_record</code> |
| <strong>信风·不限时</strong> | 一次性付费 | ¥200.0 | 270.0GB | 一次性总流量 | ¥0.741 / GB | <code>limited</code> |
| <strong>长风·不限时</strong> | 一次性付费 | ¥370.0 | 570.0GB | 一次性总流量 | ¥0.649 / GB | <code>limited</code> |
| <strong>旧摘要入门记录（已归档）</strong> | 月付（旧摘要） | ¥7.0 | 50.0GB | 每月重置 | ¥0.140 / GB | <code>historical</code>（已封存） |

在现行 6 档套餐中，微风网络的月付单位成本具备较强阶梯竞争力：乘风 200GB 档折合 ¥0.135/GB，破风 500GB 与清风年付（折合 ¥11.42/月·100GB/月）均压至 ¥0.114/GB，而御风 1200GB 大流量月付进一步降至 ¥0.106/GB；两档一次性不限时包（¥200/270GB 与 ¥370/570GB）则属于低频备用选项，单价约 ¥0.649–¥0.741/GB，其中“不限时”仅表示流量不清零而非永久运营承诺。

## 历史价格与旧摘要差异记录

根据 <code>data/risk-events.json</code> 中的 <code>evt-005</code>（<code>price_conflict_record / documented_conflict</code>，观测日期 <code>2026-12-08</code>），微风网络曾存在早期旧摘要条目 <code>hist-breezenet-old</code>，记载入门价为 ¥7/月（50GB）；但现行详细套餐表记录为乘风 ¥27/月（200GB）与清风 ¥137/年（100GB/月）。机场塔保留旧摘要条目以完整还原版本变更脉络，同时提示读者以详细表及官网当前实付页面作为实际预算基准。

<PriceHistoryTimeline brand-slug="breezenet" />

<RiskEventTimeline brand-slug="breezenet" />

## 三、原始测速快照、异常样本与 2026-10-19 文字表

微风网络在 <code>data/evidence.json</code> 中归档有 1 张 2026-07-18/19 补充实测批次的原始截图（<code>ev-breezenet-0719</code>，文件 <code>微风-节点测速实测.png</code>）。该图测试时间明确打印为 <code>2026-07-19 18:38:20+08:00</code>（傍晚前夕 <code>evening_pre_peak</code>），测试工具为 <code>主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32 线程)</code>，协议为 <code>Vless</code>，覆盖 50 个节点。

在 <code>data/measurements.json</code> 的直接可读抽样中，香港 01–15 节点录得平均速度 <strong>468.91–546.20 MB/s</strong>（最高峰值 570–619 MB/s），TLS RTT 介于 97–211ms，HTTPS 延迟 490–1172ms；然而同一张截图中亦完整存在三组低速或故障节点——<strong>台湾 02 节点平均速度 0.00 B/s</strong>（TLS RTT 213ms，HTTPS 1453ms）、<strong>日本 05 节点平均 8.00 KB/s</strong>，以及美国 10 个节点均速落于 9.90–21.03 MB/s 区间。站方拒绝删减上述异常样本，因为这直接提醒用户：即使在同一套 9Gbps 实验室测试环境下，不同地区节点可用性仍可能出现显著分化，需要结合客户端测速筛选健康节点。

<HistoricalMeasurementChart brand-slug="breezenet" />

## 2026-10-19 非晚高峰历史文字记录

在 <code>data/performance.json</code> 中，微风网络还存有一组 2026-10-19 非晚高峰用户文字记录（<code>user_supplied</code>）：香港 25ms / 546Mbps、台湾 40ms / 115Mbps、新加坡 43ms / 384Mbps、日本 54ms / 131Mbps、美国 167ms / 17Mbps。该表缺失原始测试图、并发参数及运营商标注，仅可作为非晚高峰延迟梯度补充参照，不能直接与 2026-07-19 珠海联通 9Gbps 截图混排。

<PerformanceMonitoringChart brand-slug="breezenet" />

## 原始测速与解锁截图证据

<EvidenceLightbox brand-slug="breezenet" />

## 四、AI 与流媒体资料可用性边界

依据 <code>data/availability.json</code>，微风网络对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均属于品牌资料记载支持（<code>vendor_reported</code>），Gemini 记为视节点而定（<code>conditional</code>），且备注指出「缺少机场塔独立逐节点解锁截图验证」。因此，2026-07-19 的高速测速图并不能证明该节点的流媒体未送中或 OpenAI 网页版可直接通行，建议以乘风月付作为首单验证入口。

<ServiceAvailabilityMatrix brand-slug="breezenet" />

## 五、风险提示、替代路径与关联入口

使用微风网络时应注意四项边界：其一，彻底放弃旧摘要 ¥7 价格预期，按 ¥27 起步月付规划预算；其二，核实未标明的流量倍率与第三方订阅开放政策；其三，实操中需避开 7/19 截图中曾出现 0B/KB 级表现的个别异常区域节点，优先选择健康港/新/日线路；其四，截至 2026-12-08 仍缺少 20:00–23:00 CST 晚高峰截图。若您需要 10 地区以上更丰富的小语种地区节点，或明确的双端第三方订阅支持，可横向对照 [光速云档案](/brands/guangsuyun/) 与 [星岛梦档案](/brands/xingdaomeng/)；若预算在 18 元档且关注 22:46 晚高峰实测图，可对照 [极连云档案](/brands/jilianyun/)。

- [阅读 微风网络 独立深度评测文章](/reviews/breezenet/)
- [进入「机场转达」微风网络 商业介绍页](/offers/breezenet/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="微风网络"
  brand-slug="breezenet"
  register-url="https://edp01.breezenetaff.com/#/?code=t3huofyI"
  :coupons="['flat888']"
  review-url="/reviews/breezenet/"
  note="以乘风 ¥27/200GB 为现行入门基准（旧 ¥7 摘要已归档），核实订阅格式后再月付试水。"
/>

<FaqAccordion :items="[
  { q: '为什么微风网络在旧摘要里写着 7 元/月（50GB），但现在套餐表却是乘风 27 元/月（200GB）？', a: '这是站内已记录的历史价格差异事件（evt-005，documented_conflict）。旧摘要中的 ¥7/50GB 已作为历史归档条目（hist-breezenet-old）封存；当前详细套餐表记录的入门月付为乘风 ¥27/200GB，年付为清风 ¥137/100GB/月。因此应以现行详细表及官网实际结账页为准，切勿按旧摘要 ¥7 预算进场。' },
  { q: '微风网络公开协议写 VLESS，它支持 Clash Verge Rev 或 Shadowrocket 吗？', a: '目前档案无法默认确认。尽管品牌资料标注了 VLESS 协议，但在 data/compatibility.json 中，其专属客户端记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 singBoxClients 全部记为 unknown。由于第三方订阅开放政策未明确披露，不可默认归入 Clash 兼容，须在后台核实订阅形式。' },
  { q: '2026-07-19 微风网络测速截图中香港速度很高，为什么还把台湾 02 和日本 05 异常写出来？', a: '机场塔执行零美化实测原则。在 2026-07-19 18:38:20 CST（珠海联通 9Gbps 32 线程，Vless）50 节点实测中，香港 01–15 确录得均值 468.91–546.20 MB/s（最高 570–619MB），但同一张图也真实记录了台湾 02 出现 0.00B/s、日本 05 仅 8.00KB、美国 10 节点均速 9.90–21.03MB 的样本。同时保留高值与故障值，才能帮助用户客观评估单节点容灾需求。' },
  { q: '微风网络目前是否有独立验证的 ChatGPT、Netflix 或 YouTube 送中实测截图？', a: '尚无独立逐项解锁截图。在 data/availability.json 中，微风网络的 Gemini 记为 conditional，其余 8 项 AI 与流媒体均标为 vendor_reported（品牌资料记载支持）。2026-07-19 截图主要展示速率与 TLS/HTTPS 延迟，未附带流媒体解锁测试模块，实际解锁需月付实测验证。' }
]" />
