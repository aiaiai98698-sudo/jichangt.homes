---
title: 飞猫云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 飞猫云档案
description: "飞猫云（FlyCat）完整品牌档案：实体编号 #03、商业展示第 03 位、2023 年运营记载、专属客户端免订阅模式、7 档套餐含学生版 ¥84 年付及 2026-08-11 原始测速截图核验。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 飞猫云可以使用 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由导入订阅吗？
    a: 不支持。根据 data/brands.json 与 data/compatibility.json 档案核验，飞猫云明确采用“专属客户端下载登录即用”模式，supportsThirdPartySub 为 false，不提供第三方订阅链接；Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only。软路由或必须使用自定义分流规则的用户应避开此架构。
  - q: 飞猫云学生版 ¥84/年（50GB/月）是否任何人都能买？单价划算吗？
    a: 按 50GB/月 × 12 个月（600GB）折算，学生版年付 ¥84 折合 ¥7.00/月、单价约 ¥0.140/GB，价格门槛较低；但该档位是否需要学生身份核验、具体限购条件以及优惠码 flycat888 是否适用，档案中未标明，需在官网结账页核实后再决定是否入手。
  - q: 为什么飞猫云的档案里既有 2026-08-11 截图，又有 2026-10-19 文字测速？两者能代表晚高峰吗？
    a: 均不能直接代表晚高峰。2026-08-11 截图（ev-flycat-0811）拍摄时间为 08:52:30 CST（早间时段），2026-10-19 文字表则明确标注为非晚高峰，且缺少原始并发与运营商环境参数。因此截至 2026-12-08，站内尚无飞猫云晚高峰时段实测截图。
  - q: 飞猫云资料标注“轻量加速”，和 IEPL/IPLC 专线机场相比有什么差异？
    a: 品牌档案记录其标称线路类型为“轻量加速（具体专线未标）”，公开协议栏未明确标注，设备限制与流量倍率亦未详列，但 2026-08-11 MAI-TEST-BOT 实测截图显示其当次测试节点协议为 Shadowsocks。在缺乏专线路由明确披露的情况下，实际跨境稳定性须以用户本地试水为准。
---

# 飞猫云（FlyCat）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>飞猫云（FlyCat）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#03</strong>，位列 13 家固定商业推荐序列 <strong>商业展示第 03 位</strong>，状态为 <code>active_record</code>。品牌资料记载其自 <strong>2023 年</strong> 起运营，核心定位为「专属客户端下载登录即用 / 新手免配置 / 学生版 84 元年付」。在客户端架构上，飞猫云属于站内明确 <strong>不提供第三方订阅链接</strong> 的封闭专属客户端品牌；同时站内保留 1 张 2026-08-11 早间实测截图与 1 组 2026-10-19 非晚高峰文字记录，所有未知字段均如实留空以供审计。

<InfrastructureSnapshot brand-slug="flycat" />

## 一、基础实体属性与专属客户端硬性边界

依据机场塔实体隔离规范，#01 至 #13 商业推荐位仅代表透明商业展示顺序，与非顶部商业库（如 [二猫云](/brands/ermaoyun/)、[SOGO云](/brands/sogoyun/)）及 4 家 <code>historical</code> 历史归档品牌在性能评测上不构成优劣暗示。机场塔及关联账号 Telegram <code>@XXFF555333</code> <strong>非飞猫云官方客服</strong>，亦不介入任何会员充值、设备解绑或退款争议。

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
      <td><code>#03</code> / 商业展示第 03 位</td>
      <td>商业序列固定展示位，非速度或稳定性排名</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2023 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 品牌资料原始年份记载</td>
    </tr>
    <tr>
      <td><strong>标称线路与节点</strong></td>
      <td>轻量加速（具体专线未标）；覆盖亚太、欧美等热门地区</td>
      <td><code>vendor_reported</code>；未明确标示 IEPL 或 IPLC 专线接入</td>
    </tr>
    <tr>
      <td><strong>协议记载与实拍对照</strong></td>
      <td>资料未明确标注（<code>protocols: []</code>）；8/11 截图显示 Shadowsocks</td>
      <td>以 <code>ev-flycat-0811</code> 实测工具识别协议为补充参考</td>
    </tr>
    <tr>
      <td><strong>设备数、倍率与支付</strong></td>
      <td>设备限制 <code>null</code> · 流量倍率 <code>null</code> · 支付方式未详列</td>
      <td>需下载专属客户端或进入购买页核对并发设备与倍率细则</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>flycat888</code></td>
      <td><code>user_supplied</code>；优惠幅度与适用套餐以官网结账页为准</td>
    </tr>
  </tbody>
</table>

在客户端生态上，飞猫云与 [光速云](/brands/guangsuyun/)、[极连云](/brands/jilianyun/) 等双支持品牌形成鲜明对照。依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 台账，飞猫云的 <code>hasProprietaryClient</code> 为 <code>true</code>，<code>supportsThirdPartySub</code> 明确为 <code>false</code>，<code>clashVergeRev</code>、<code>shadowrocket</code> 与 <code>v2rayN</code> 均记为 <code>not_supported_proprietary_only</code>，<code>singBoxClients</code> 记为 <code>unknown</code>。这意味着：对于不想研究分流规则、只求安装官方 App 扫码或账号密码登录的新手而言，飞猫云降低了配置门槛；但对于依赖 [Clash Verge Rev](/clients/clash-verge-rev/)、终端代理环境变量、苹果 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 或 [OpenWrt 软路由](/clients/openwrt/) 统一接管局域网流量的用户，<strong>飞猫云因不提供第三方订阅链接而无法接入现有工作流</strong>，选购前必须先确认自身终端形态。

## 二、七档结构化套餐清单与单位成本解析

飞猫云在 <code>data/plans.json</code> 中共录入 7 档完整套餐（<code>hasFullPlanTable: true</code>），包含 5 档月付、1 档年付学生版及 1 档标记为 <code>limited</code> 的 1000GB 一次性不限时套餐：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>飞猫·星耀版</strong> | 月付 | ¥25.0 | 150.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>飞猫·星环版</strong> | 月付 | ¥45.0 | 300.0GB | 每月重置 | ¥0.150 / GB | <code>active_record</code> |
| <strong>飞猫·银河版</strong> | 月付 | ¥85.0 | 600.0GB | 每月重置 | <strong>¥0.142 / GB</strong> | <code>active_record</code> |
| <strong>飞猫·宇宙版</strong> | 月付 | ¥150.0 | 1000.0GB | 每月重置 | ¥0.150 / GB | <code>active_record</code> |
| <strong>飞猫·定制套餐</strong> | 月付 | ¥550.0 | 500.0GB | 每月重置 | ¥1.100 / GB | <code>active_record</code> |
| <strong>飞猫·学生版</strong> | 年付 | ¥84.0 | 50.0GB | 每月重置 | <strong>¥0.140 / GB</strong> | <code>active_record</code> |
| <strong>飞猫·不限时套餐</strong> | 一次性付费 | ¥680.0 | 1000.0GB | 一次性总流量 | ¥0.680 / GB | <code>limited</code> |

核算上述表格可发现几项值得留意的定价特征：首先，月付入门档星耀版（¥25/150GB）与 [光速云极速版](/brands/guangsuyun/)（¥25/168GB）同处于 25 元档位，但月流量少 18GB；月付单位成本最优档出现在银河版（¥85/600GB，约 ¥0.142/GB），而 1000GB 宇宙版（¥150/月）单价反而回升至 ¥0.150/GB。其次，年付学生版（¥84/年，每月 50GB）折合每月仅 ¥7.00、单价约 ¥0.140/GB，在同梯队年付产品中总价最低（低于光速云 ¥99/年与暮光加速 ¥109/年），但月流量上限仅 50GB 且可能涉及学生资质或限购要求，需在官网确认条件。最后，一次性不限时套餐（¥680/1000GB）仅提供单档高容量配置，门槛远高于光速云 ¥147/247GB 与星岛梦 ¥100/100GB，同样不代表服务商永久存续承诺。经查询 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，飞猫云当前无历史价格冲突记录。

## 2026-10-19 非晚高峰历史文字记录

在 <code>data/performance.json</code> 中，飞猫云记录有 2026-10-19 用户整理的非晚高峰五地区参考值（<code>user_supplied</code>）：香港 21ms / 526Mbps、台湾 41ms / 116Mbps、新加坡 45ms / 413Mbps、日本 54ms / 138Mbps、美国 178ms / 14Mbps。因缺少原始截图及运营商并发参数，该组数据仅反映非晚高峰时段的文字记录，不构成跨品牌速度排名的直接依据。

<PerformanceMonitoringChart brand-slug="flycat" />

## 原始测速与解锁截图证据

飞猫云在 <code>data/evidence.json</code> 中保留有 1 张 2026-08-11 批次原始截图（<code>ev-flycat-0811</code>），文件名为 <code>飞猫云-节点测速实测.png</code>。该截图明确打印测试时间为 <code>2026-08-11 08:52:30+08:00</code>（早间非晚高峰），使用工具 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程环境）测试 Shadowsocks 协议节点，状态标为 <code>measured / review-required</code>。该单日早间快照保留了节点延迟、吞吐及 UDP/NAT 字段与异常样本，但未测试流媒体或 AI 解锁，亦未提供原始机读 CSV/JSON，不能据此推导晚高峰表现。

<EvidenceLightbox brand-slug="flycat" />

## 三、AI 与流媒体资料可用性边界

根据 <code>data/availability.json</code> 记录，飞猫云在 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 栏位均为 <code>vendor_reported</code>，Gemini 栏位为 <code>conditional</code>，备注明确提示「缺少机场塔独立逐节点解锁截图验证」。在没有独立流媒体解锁实拍图支撑的前提下，对 ChatGPT 网页风控、YouTube 送中（CN）或 TikTok 地域限制有严格业务要求的用户，不可仅凭文字自述直接购买年付或 680 元一次性大额套餐。

<ServiceAvailabilityMatrix brand-slug="flycat" />

## 四、风险提示、替代路径与关联入口

飞猫云的核心使用风险集中在三点：第一，封闭专属客户端在带来免配置便利的同时，彻底阻断了第三方代理工具与路由器接管能力，一旦官方客户端在特定系统版本闪退或更新滞后，用户无法切换至 Clash/Mihomo 替代；第二，具体专线类型（是否纯 IEPL/IPLC）与流量倍率未在主档案中公开；第三，缺乏晚高峰时段（20:00–23:00 CST）实测图与独立 AI/流媒体解锁截图。若您同样关注“专属客户端免配置”模式但希望采用 IPLC 专线描述，可对比 [隐形人档案](/brands/invisible/) 或非顶部商业库中的 [SOGO云档案](/brands/sogoyun/)；若您需要保留第三方 Clash/Shadowrocket 自由度，则应转向 [光速云档案](/brands/guangsuyun/) 或 [极连云档案](/brands/jilianyun/)。

- [阅读 飞猫云 独立深度评测文章](/reviews/flycat/)
- [进入「机场转达」飞猫云 商业介绍页](/offers/flycat/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="飞猫云"
  brand-slug="flycat"
  register-url="https://guangs.flycataff.com/#/?code=6uq0Xe9y"
  :coupons="['flycat888']"
  review-url="/reviews/flycat/"
  note="确认无需 Clash/Shadowrocket 第三方订阅后再以 ¥25 星耀版月付试水；@XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '飞猫云可以使用 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由导入订阅吗？', a: '不支持。根据 data/brands.json 与 data/compatibility.json 档案核验，飞猫云明确采用“专属客户端下载登录即用”模式，supportsThirdPartySub 为 false，不提供第三方订阅链接；Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only。软路由或必须使用自定义分流规则的用户应避开此架构。' },
  { q: '飞猫云学生版 ¥84/年（50GB/月）是否任何人都能买？单价划算吗？', a: '按 50GB/月 × 12 个月（600GB）折算，学生版年付 ¥84 折合 ¥7.00/月、单价约 ¥0.140/GB，价格门槛较低；但该档位是否需要学生身份核验、具体限购条件以及优惠码 flycat888 是否适用，档案中未标明，需在官网结账页核实后再决定是否入手。' },
  { q: '为什么飞猫云的档案里既有 2026-08-11 截图，又有 2026-10-19 文字测速？两者能代表晚高峰吗？', a: '均不能直接代表晚高峰。2026-08-11 截图（ev-flycat-0811）拍摄时间为 08:52:30 CST（早间时段），2026-10-19 文字表则明确标注为非晚高峰，且缺少原始并发与运营商环境参数。因此截至 2026-12-08，站内尚无飞猫云晚高峰时段实测截图。' },
  { q: '飞猫云资料标注“轻量加速”，和 IEPL/IPLC 专线机场相比有什么差异？', a: '品牌档案记录其标称线路类型为“轻量加速（具体专线未标）”，公开协议栏未明确标注，设备限制与流量倍率亦未详列，但 2026-08-11 MAI-TEST-BOT 实测截图显示其当次测试节点协议为 Shadowsocks。在缺乏专线路由明确披露的情况下，实际跨境稳定性须以用户本地试水为准。' }
]" />
