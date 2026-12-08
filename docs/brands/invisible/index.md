---
title: 隐形人机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 隐形人档案
description: "隐形人（Invisible）完整品牌档案：实体编号 #09、商业展示第 09 位、企业级 IPLC 直连、仅专属客户端（不提供订阅链接）、9 档套餐及旧摘要流量与双优惠码差异事件（evt-006）。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 隐形人可以使用 Clash Verge Rev、Shadowrocket 或软路由导入订阅链接吗？
    a: "不可以。根据 data/brands.json 与 data/compatibility.json，隐形人明确采用“专属客户端登录即用，不提供第三方订阅链接”（supportsThirdPartySub: false），Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only。若必须在软路由或 Mihomo 内核中使用，请勿选择此品牌。"
  - q: 为什么隐形人档案中同时出现了 144GB 和 100GB，以及 yxr888 和 moon80 两个优惠码？
    a: 这是站内已立项记录的资料差异事件（evt-006，data_discrepancy / pending_verification）。详细套餐表记载白银纪元月付为 ¥24/144GB，而旧摘要曾记载为 100GB/月；同时档案中录有主优惠码 yxr888 与 8 折候选码 moon80。结账时务必以官网实时显示的流量额度及订单金额扣减为准。
  - q: 隐形人的 2026-10-19 历史文字记录为什么图表里看不到具体延迟和 Mbps 数字？
    a: 因为在 data/performance.json 中，隐形人在香港、日本、美国、新加坡与台湾 5 个地区虽然建有 2026-10-19 非晚高峰条目，但 latencyMs 与 downloadMbps 字段原始记录均为 null（缺失具体测速数值），同时隐形人也没有归档任何原始测速截图（screenshotEvidenceIds 为空）。站方拒绝编造填充空白字段。
  - q: 隐形人号称“企业级 IPLC 专线直连”，是否就代表所有 AI 和流媒体都能稳定解锁？
    a: 不是。IPLC 专线仅指跨境传输路径特征，与海外落地 IP 的平台风控属于两个维度。在 data/availability.json 中，隐形人的 Claude、Gemini 与 TikTok 均标为 conditional（视节点而定），其余平台也仅属 vendor_reported（缺乏独立逐项解锁截图），实际解锁须月付实测确认。
---

# 隐形人（Invisible）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>隐形人（Invisible）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#09</strong>，处于 13 家商业推荐序列的 <strong>商业展示第 09 位</strong>，运营状态为 <code>active_record</code>。品牌资料记载自 <strong>2024 年</strong> 起运营，核心定位为「企业级 IPLC 专线直连 / 专属客户端登录即用（不提供第三方订阅链接）/ 9 档完整套餐」。同时，站内档案如实保留了隐形人的三项重要审计特征：第一，登记有 <code>evt-006</code> 数据差异事件（白银纪元 144GB 与旧摘要 100GB/月冲突，以及双优惠码 <code>yxr888</code> / <code>moon80</code> 候选记录）；第二，<strong>无任何原始测速截图</strong>；第三，2026-10-19 五地区文字记录具体延迟与下载数值全部为 <code>null</code>。

<InfrastructureSnapshot brand-slug="invisible" />

## 一、基础实体边界与封闭客户端架构说明

依据机场塔实体隔离规范，第 09 位的商业推荐序位仅用于「机场转达」商业列表展示，与第 10–13 位商业品牌及非顶部商业库（如同样采用封闭专属客户端的 [闪跃](/brands/shanyue/)、[SOGO云](/brands/sogoyun/)）或 4 家 <code>historical</code> 历史归档品牌不构成主观偏袒。站方公开联系方式 Telegram <code>@XXFF555333</code> <strong>非隐形人官方客服</strong>，不经手任何充值资金或售后工单，亦不提供在线率担保或退款保证。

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
      <td><code>#09</code> / 商业展示第 09 位</td>
      <td>商业顺位与客观实测评价严格分离</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2024 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 相对较新的运营年份记录</td>
    </tr>
    <tr>
      <td><strong>标称线路与节点地区</strong></td>
      <td>企业级 IPLC 专线直连 · 香港、日本、美国、新加坡、台湾</td>
      <td><code>vendor_reported</code>；聚焦五大主流地区</td>
    </tr>
    <tr>
      <td><strong>公开协议、倍率与支付</strong></td>
      <td>协议未明确标注（<code>protocols: []</code>）· 倍率 <code>null</code> · 支付未详列</td>
      <td>因不开放第三方订阅，底层封装协议未对外明文披露</td>
    </tr>
    <tr>
      <td><strong>设备限制与客户端</strong></td>
      <td>多设备同时在线 · 仅专属客户端（<code>supportsThirdPartySub: false</code>）</td>
      <td>不提供第三方订阅链接，不支持导入 Clash/Shadowrocket</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>yxr888</code>、<code>moon80</code>（8 折候选）</td>
      <td><code>evt-006</code> 标注存在双优惠码候选差异，需结账实测验证</td>
    </tr>
  </tbody>
</table>

在客户端兼容性维度，依据 <code>data/compatibility.json</code> 台账，隐形人与 [飞猫云](/brands/flycat/) 一样属于典型的「专属客户端封闭生态」：<code>proprietaryClient</code> 标记为 <code>supported</code>，而 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 与 [v2rayN](/clients/v2rayn/) 均明确记为 <code>not_supported_proprietary_only</code>，<code>singBoxClients</code> 记为 <code>unknown</code>。这意味着它能够让不想折腾配置文件与客户端核心的新手实现“下载即登录使用”；但对于需要借助 [OpenWrt](/clients/openwrt/) 旁路由、[Stash](/clients/stash/)、或开发者终端代理与细粒度分流规则的进阶用户，隐形人因不提供订阅地址而无法适配既有工具链。

## 二、九档结构化套餐清单与数据差异考证（evt-006）

隐形人在 <code>data/plans.json</code> 中保留了完整的 9 档套餐体系（<code>hasFullPlanTable: true</code>），涵盖 5 档月付、1 档年付及 3 档一次性总流量包，所有 9 档数据状态均标为 <code>active_record</code>：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>隐形人 白银纪元</strong> | 月付 | ¥24.0 | 144.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>隐形人 黄金序列</strong> | 月付 | ¥48.0 | 360.0GB | 每月重置 | ¥0.133 / GB | <code>active_record</code> |
| <strong>隐形人 铂金至臻</strong> | 月付 | ¥105.0 | 750.0GB | 每月重置 | ¥0.140 / GB | <code>active_record</code> |
| <strong>隐形人 钻石穹顶</strong> | 月付 | ¥185.0 | 1638.4GB（1.6TB） | 每月重置 | <strong>¥0.113 / GB</strong> | <code>active_record</code> |
| <strong>王者定制版</strong> | 月付 | ¥680.0 | 500.0GB | 每月重置 | ¥1.360 / GB | <code>active_record</code> |
| <strong>星耀风暴 365天不熄</strong> | 年付 | ¥109.0 | 80.0GB | 每月重置 | <strong>¥0.114 / GB</strong> | <code>active_record</code> |
| <strong>一次性小流量</strong> | 一次性付费 | ¥229.0 | 160.0GB | 一次性总流量 | ¥1.431 / GB | <code>active_record</code> |
| <strong>一次性标准流量包</strong> | 一次性付费 | ¥549.0 | 420.0GB | 一次性总流量 | ¥1.307 / GB | <code>active_record</code> |
| <strong>一次性精英流量包</strong> | 一次性付费 | ¥1199.0 | 1024.0GB（1.0TB） | 一次性总流量 | ¥1.171 / GB | <code>active_record</code> |

从数学单位成本来看，隐形人的月付中阶档「黄金序列」（¥48/360GB，¥0.133/GB）比高一档的「铂金至臻」（¥105/750GB，¥0.140/GB）单位成本略低；超大流量月付「钻石穹顶」（¥185/1638.4GB）压低至 ¥0.113/GB；而年付「星耀风暴 365天不熄」（¥109/年，每月 80GB）折合每月 ¥9.08、单价 ¥0.114/GB，在同等 ¥109 年付总价下，每月流量比 [暮光加速年付轻量版](/brands/twilight/)（¥109/70GB）多出 10GB。三档一次性流量包单价则在 ¥1.171 至 ¥1.431/GB 之间，门槛显著偏高，且不代表永久运营承诺。

在版本冲突与数据审计维度，<code>data/risk-events.json</code> 明确记录了 <strong><code>evt-006</code>（<code>data_discrepancy / pending_verification</code>，观测日期 <code>2026-12-08</code>）</strong>：第一，详细套餐表中月付白银纪元记载为 <strong>144GB</strong>，而旧摘要中曾记载为 <strong>100GB/月</strong>；第二，优惠码字段同时存在主代码 <strong><code>yxr888</code></strong> 与候选 8 折码 <strong><code>moon80</code></strong>。站方如实保留双口径冲突以供消费者核对，结算前请以官网购物车显示的实际流量和扣减金额为准。

<RiskEventTimeline brand-slug="invisible" />

## 2026-10-19 非晚高峰历史文字记录

在 <code>data/performance.json</code> 中，隐形人虽然在香港、日本、美国、新加坡与台湾 5 个地区列有 <code>2026-10-19</code> 非晚高峰记录，但所有 5 条记录的 <code>latencyMs</code>（延迟）与 <code>downloadMbps</code>（下载速率）字段均明确为 <code>null</code>（缺失具体测试数值）。机场塔拒绝用猜测或行业均值替补空值。

<PerformanceMonitoringChart brand-slug="invisible" />

## 原始测速截图状态

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

由于隐形人未进入 2026-08-11、2026-07-18/19 及 2026-08-19 任何一批截图实测档案，站内目前完全缺失其晚高峰或非晚高峰原始吞吐、TLS RTT 及客户端真实测速数据。

## 三、AI 与流媒体资料可用性边界

根据 <code>data/availability.json</code> 记录，隐形人对 ChatGPT、Netflix、Disney+、YouTube、HBO Max 与 Spotify 标为 <code>vendor_reported</code>，而对 <strong>Claude、Gemini 与 TikTok 均标记为 <code>conditional</code></strong>（品牌资料记载视节点而定），同时备注「缺少独立逐项解锁截图」。对 Claude 网页端或 TikTok 运营有刚性要求的用户，不宜在缺乏独立截图核验的情况下盲目购买 ¥109 年付或 ¥229–¥1199 一次性流量包。

<ServiceAvailabilityMatrix brand-slug="invisible" />

## 四、风险提示、替代路径与关联入口

隐形人当前面临四项透明审计边界：其一，完全缺失原始测速截图与 10/19 有效数值（双空白状态）；其二，存在白银纪元 144GB vs 100GB 及双优惠码的待核验差异（<code>evt-006</code>）；其三，专属客户端模式不支持第三方 Clash/Shadowrocket 订阅；其四，流量倍率与支付渠道尚未详列。如果您偏好专属客户端且希望先查看至少一张公开测速图，可对比同在商业序列的 [飞猫云档案](/brands/flycat/)（含 8/11 早间截图）或非商业库的 [SOGO云档案](/brands/sogoyun/)（含 8/11 截图）；若您希望兼顾第三方订阅导入与丰富实拍样本，建议优先参照 [光速云档案](/brands/guangsuyun/) 或 [微风网络档案](/brands/breezenet/)。

- [阅读 隐形人 独立深度评测文章](/reviews/invisible/)
- [进入「机场转达」隐形人 商业介绍页](/offers/invisible/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="隐形人"
  brand-slug="invisible"
  register-url="https://yinxingren1.invisibleaff.com/#/?code=kcyEeoJT"
  :coupons="['yxr888', 'moon80']"
  review-url="/reviews/invisible/"
  note="核对白银纪元实际流量、双优惠码及专属客户端兼容性后再月付试水；@XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '隐形人可以使用 Clash Verge Rev、Shadowrocket 或软路由导入订阅链接吗？', a: '不可以。根据 data/brands.json 与 data/compatibility.json，隐形人明确采用“专属客户端登录即用，不提供第三方订阅链接”（supportsThirdPartySub: false），Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only。若必须在软路由或 Mihomo 内核中使用，请勿选择此品牌。' },
  { q: '为什么隐形人档案中同时出现了 144GB 和 100GB，以及 yxr888 和 moon80 两个优惠码？', a: '这是站内已立项记录的资料差异事件（evt-006，data_discrepancy / pending_verification）。详细套餐表记载白银纪元月付为 ¥24/144GB，而旧摘要曾记载为 100GB/月；同时档案中录有主优惠码 yxr888 与 8 折候选码 moon80。结账时务必以官网实时显示的流量额度及订单金额扣减为准。' },
  { q: '隐形人的 2026-10-19 历史文字记录为什么图表里看不到具体延迟和 Mbps 数字？', a: '因为在 data/performance.json 中，隐形人在香港、日本、美国、新加坡与台湾 5 个地区虽然建有 2026-10-19 非晚高峰条目，但 latencyMs 与 downloadMbps 字段原始记录均为 null（缺失具体测速数值），同时隐形人也没有归档任何原始测速截图（screenshotEvidenceIds 为空）。站方拒绝编造填充空白字段。' },
  { q: '隐形人号称“企业级 IPLC 专线直连”，是否就代表所有 AI 和流媒体都能稳定解锁？', a: '不是。IPLC 专线仅指跨境传输路径特征，与海外落地 IP 的平台风控属于两个维度。在 data/availability.json 中，隐形人的 Claude、Gemini 与 TikTok 均标为 conditional（视节点而定），其余平台也仅属 vendor_reported（缺乏独立逐项解锁截图），实际解锁须月付实测确认。' }
]" />
