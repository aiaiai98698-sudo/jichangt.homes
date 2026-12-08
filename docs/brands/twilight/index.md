---
title: 暮光加速机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 暮光加速档案
description: "暮光加速（Twilight）完整品牌档案：实体编号 #02、商业展示第 02 位、2023 年运营记载、9 档含 3 档不限时包套餐核算、客户端兼容边界及 2026-10-19 文字测速记录。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 暮光加速排在商业推荐第 02 位，为什么站内没有展示它的节点测速截图？
    a: 商业展示顺位与原始测速证据覆盖度完全独立。在机场塔已归档的 2026-08-11 批次 16 张截图、2026-07-18/19 批次及 2026-08-19 MiaoKo 批次中，均未包含暮光加速，因此其 screenshotEvidenceIds 为空，站方严格标注为暂无可公开展示的原始测速截图（not_tested），仅保留 2026-10-19 非晚高峰文字记录，绝不以模拟图表填充空白。
  - q: 暮光加速是否支持 Clash Verge Rev 或 Shadowrocket 等第三方客户端导入？
    a: 目前无法在档案中确认支持。根据 data/compatibility.json 与品牌档案，暮光加速未明确说明专属客户端及当前第三方订阅开放政策，clashVergeRev、shadowrocket、v2rayN 与 singBoxClients 均标注为 unknown。因此不可默认归入 Clash 兼容，下单前需注册进入用户中心确认实际订阅下发形式。
  - q: 暮光加速的三档一次性不限时包在数据状态中为什么被标为 limited？
    a: 暮光·不限时轻量包（¥219/150GB）、标准包（¥529/400GB）与大容量包（¥959/800GB）在 data/plans.json 中记录为 limited（限时或限量供应状态），其折算单价介于 ¥1.199/GB 至 ¥1.460/GB，显著高于常规月付套餐，仅适合低频长期保留或应急备用，不建议作为主力高消耗视频套餐购买。
  - q: 购买暮光加速遇到节点异常或需要售后时，能否联系 Telegram @XXFF555333 处理？
    a: 不能。@XXFF555333 为机场塔站方联络账号，并非暮光加速官方客服，不掌握品牌后台计费、订阅重置或退款权限，本站亦不提供任何服务担保或退款保证。所有支付与工单问题必须通过暮光加速官网后台的官方客服通道自行沟通。
---

# 暮光加速（Twilight）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>暮光加速（Twilight）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中编号为 <strong>#02</strong>，当前定位为 13 家商业推荐序列中的 <strong>商业展示第 02 位</strong>，运营状态标记为 <code>active_record</code>。资料记载其自 <strong>2023 年</strong> 起运营，核心特征为「BGP 智能调度与多设备支持 / 全平台覆盖 / 3 档一次性不限时包」。本档案严格区分品牌自述、用户提供的非晚高峰文字记录与未知空白字段（包括无原始测速截图、协议与倍率未标明、第三方订阅政策未公开等），绝不对缺失项进行推定或美化。

<InfrastructureSnapshot brand-slug="twilight" />

## 一、基础实体边界与客户端兼容审核

在机场塔的架构规范中，01 光速云至 13 快狸属于固定商业推荐序列，而第 14 至 33 号品牌（含 16 家非顶部商业现役品牌与宇宙云、灵动云、浪网、边缘节点 4 家 <code>historical</code> 历史归档品牌）则按统一结构化模板独立建档。暮光加速位居商业第 02 位，仅代表本站商业合作目录的展示顺位，绝不暗示其通道质量优于非顶部榜单品牌或一定适合特定本地宽带。需要同时重申，机场塔及关联 Telegram <code>@XXFF555333</code> <strong>非暮光加速官方客服</strong>。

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
      <td><code>#02</code> / 商业展示第 02 位</td>
      <td>商业顺位与客观评测排行榜物理隔离</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2023 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 用户提供品牌清单原始年份</td>
    </tr>
    <tr>
      <td><strong>标称线路类型</strong></td>
      <td>BGP 智能调度 / 专线级出口</td>
      <td><code>vendor_reported</code>；缺乏公开 ASN 或路由追踪实拍核验</td>
    </tr>
    <tr>
      <td><strong>公开协议与地区</strong></td>
      <td>协议原文未明确标注；地区记载为「亚太 / 欧美（具体未详列）」</td>
      <td><code>protocols: []</code>；无法在未导入订阅前预判具体节点加密协议</td>
    </tr>
    <tr>
      <td><strong>设备数、倍率与带宽</strong></td>
      <td>多设备同时在线 · 流量倍率 <code>null</code> · 标称带宽 <code>null</code></td>
      <td>倍率未标明意味着热门地区是否存在 2x/3x 扣费须在面板核实</td>
    </tr>
    <tr>
      <td><strong>支付方式与优惠码</strong></td>
      <td>支付方式未详列 · 资料记载优惠码 <code>muguang5555</code></td>
      <td><code>user_supplied</code>；优惠码适用范围及折扣幅度以结账页为准</td>
    </tr>
  </tbody>
</table>

客户端兼容性是审核暮光加速时最容易被忽视的盲区。依据 <code>data/compatibility.json</code> 记录，暮光加速的 <code>proprietaryClient</code> 标记为 <code>not_reported</code>，<code>supportsThirdPartySub</code> 为 <code>null</code>，而 <code>clashVergeRev</code>、<code>shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 四项全部标记为 <code>unknown</code>。尽管品牌摘要中提到“全平台覆盖”，但这并不等价于开放了标准 Clash 或 Mihomo 订阅链接（不少机场通过自研封装客户端实现全平台覆盖）。因此，<strong>资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容</strong>。习惯在桌面端使用 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或在苹果端使用 [Shadowrocket](/clients/shadowrocket/)、路由器端使用 [OpenClash](/clients/openclash/) 的用户，务必在注册账号后先确认后台是否提供相应格式的原生订阅链接，再决定是否付费。

## 二、九档结构化套餐清单与单位成本核算

暮光加速在 <code>data/plans.json</code> 中保留了完整的 9 档结构化套餐记录（<code>hasFullPlanTable: true</code>），包括 5 档月付、1 档年付及 3 档标注为 <code>limited</code> 的一次性不限时流量包。下表按数据库原始报价精确核算每 GB 流量成本：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>【暮光·基础版】</strong> | 月付 | ¥20.0 | 120.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>【暮光·标准版】</strong> | 月付 | ¥40.0 | 240.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>【暮光·旗舰版】</strong> | 月付 | ¥100.0 | 700.0GB | 每月重置 | ¥0.143 / GB | <code>active_record</code> |
| <strong>【暮光·至尊版】</strong> | 月付 | ¥180.0 | 1500.0GB | 每月重置 | <strong>¥0.120 / GB</strong> | <code>active_record</code> |
| <strong>独享私人定制节点</strong> | 月付 | ¥600.0 | 500.0GB | 每月重置 | ¥1.200 / GB | <code>active_record</code> |
| <strong>【暮光·年付轻量版】</strong> | 年付 | ¥109.0 | 70.0GB | 每月重置 | ¥0.130 / GB | <code>active_record</code> |
| <strong>【暮光·不限时轻量包】</strong> | 一次性付费 | ¥219.0 | 150.0GB | 一次性总流量 | ¥1.460 / GB | <code>limited</code> |
| <strong>【暮光·不限时标准包】</strong> | 一次性付费 | ¥529.0 | 400.0GB | 一次性总流量 | ¥1.323 / GB | <code>limited</code> |
| <strong>【暮光·不限时大容量包】</strong> | 一次性付费 | ¥959.0 | 800.0GB | 一次性总流量 | ¥1.199 / GB | <code>limited</code> |

从成本结构拆解可以看到三点财务特征：第一，月付档从基础版（¥20/120GB）到标准版（¥40/240GB）保持完全线性的 ¥0.167/GB 单价，至旗舰版（¥0.143/GB）与至尊版（¥0.120/GB）才开始体现大流量单价优惠；第二，年付轻量版（¥109/年，每月 70GB）折合每月约 ¥9.08、单价 ¥0.130/GB，在年付轻量档位中略贵于 [光速云轻量版](/brands/guangsuyun/)（¥99/69GB/月）与 [星岛梦贴心小包](/brands/xingdaomeng/)（¥96/60GB/月）；第三，三档一次性不限时包的每 GB 成本高达 ¥1.199–¥1.460，相当于常规月付的 7 至 12 倍，仅适合作为极端低频用户的长期冷备流量池，同时必须注意“不限时”仅指流量包不按月清零，绝不代表服务商提供永久运营或退款保障。

经核查 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，暮光加速 <strong>无历史价格冲突或修改纠纷记录</strong>。由于站内未收录其支付渠道清单（支付宝/微信/USDT 均未详列）以及优惠码 <code>muguang5555</code> 对年付/一次性包的排除细则，所有结算金额及折扣资格须以官方结账页面实显为准。

## 2026-10-19 非晚高峰历史文字记录

暮光加速在 <code>data/performance.json</code> 中保留有 2026-10-19 用户整理的非晚高峰五地区文字测速记录（<code>user_supplied</code>）：香港 26ms / 509Mbps、台湾 40ms / 107Mbps、新加坡 43ms / 419Mbps、日本 53ms / 150Mbps、美国 160ms / 19Mbps。由于该批次缺少原始测试截图、测试工具版本号、并发线程与运营商名称，站方仅将其作为非晚高峰延迟参考展示，不能代替晚高峰稳定性实测。

<PerformanceMonitoringChart brand-slug="twilight" />

## 原始测速截图状态

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

由于暮光加速未出现在 2026-08-11 16 机场截图包、2026-07-18/19 补充批次及 2026-08-19 MiaoKo 批次中，站内目前无法提供其 TLS RTT、HTTPS 首包延迟及三网跨省实拍误差分布，也无法核实是否存在类似同行档案中的单点 0B 或高延迟样本。

## 三、AI 与流媒体资料可用性边界

根据 <code>data/availability.json</code> 记录，暮光加速对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标记为 <code>vendor_reported</code>（品牌资料记载支持），Gemini 标记为 <code>conditional</code>（视具体节点而定）。但因为 <strong>缺少机场塔独立逐节点解锁截图验证</strong>，任何关于“全绿解锁”或“永不送中”的推断都不成立。在未实拍验证的情况下，建议依赖特定流媒体版权或 AI 网页风控的用户，先购买 ¥20 基础版单月试水，对目标地区节点逐一检验解锁响应与验证码频率。

<ServiceAvailabilityMatrix brand-slug="twilight" />

## 四、风险提示、自保路径与关联入口

购买暮光加速前应重点核查三项盲区：第一，未知的流量倍率（可能影响实际可用 GB 数）与具体协议类型；第二，未明确的第三方订阅开放策略（决定能否用于 Clash/Shadowrocket 或软路由）；第三，缺失晚高峰与三网实测截图带来的本地宽带适配不确定性。因此最稳妥的操作方式是优先使用 ¥20 基础版月付验证当地晚高峰表现，切勿首单直接锁死 ¥109 年付或高价一次性流量包。若您的核心诉求是明确的第三方订阅支持或可见的原始截图证据，可横向对比拥有 6 张截图与第三方双支持记录的 [光速云档案](/brands/guangsuyun/)、包含 8/11 截图的 [星岛梦档案](/brands/xingdaomeng/) 或保留 7/19 50 节点截图的 [微风网络档案](/brands/breezenet/)。

- [阅读 暮光加速 独立深度评测文章](/reviews/twilight/)
- [进入「机场转达」暮光加速 商业介绍页](/offers/twilight/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="暮光加速"
  brand-slug="twilight"
  register-url="https://varnexa.twilightaff.com/#/?code=D1LHglg3"
  :coupons="['muguang5555']"
  review-url="/reviews/twilight/"
  note="核对第三方订阅支持政策与倍率后再以 ¥20 基础版月付试水；@XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '暮光加速排在商业推荐第 02 位，为什么站内没有展示它的节点测速截图？', a: '商业展示顺位与原始测速证据覆盖度完全独立。在机场塔已归档的 2026-08-11 批次 16 张截图、2026-07-18/19 批次及 2026-08-19 MiaoKo 批次中，均未包含暮光加速，因此其 screenshotEvidenceIds 为空，站方严格标注为暂无可公开展示的原始测速截图（not_tested），仅保留 2026-10-19 非晚高峰文字记录，绝不以模拟图表填充空白。' },
  { q: '暮光加速是否支持 Clash Verge Rev 或 Shadowrocket 等第三方客户端导入？', a: '目前无法在档案中确认支持。根据 data/compatibility.json 与品牌档案，暮光加速未明确说明专属客户端及当前第三方订阅开放政策，clashVergeRev、shadowrocket、v2rayN 与 singBoxClients 均标注为 unknown。因此不可默认归入 Clash 兼容，下单前需注册进入用户中心确认实际订阅下发形式。' },
  { q: '暮光加速的三档一次性不限时包在数据状态中为什么被标为 limited？', a: '暮光·不限时轻量包（¥219/150GB）、标准包（¥529/400GB）与大容量包（¥959/800GB）在 data/plans.json 中记录为 limited（限时或限量供应状态），其折算单价介于 ¥1.199/GB 至 ¥1.460/GB，显著高于常规月付套餐，仅适合低频长期保留或应急备用，不建议作为主力高消耗视频套餐购买。' },
  { q: '购买暮光加速遇到节点异常或需要售后时，能否联系 Telegram @XXFF555333 处理？', a: '不能。@XXFF555333 为机场塔站方联络账号，并非暮光加速官方客服，不掌握品牌后台计费、订阅重置或退款权限，本站亦不提供任何服务担保或退款保证。所有支付与工单问题必须通过暮光加速官网后台的官方客服通道自行沟通。' }
]" />
