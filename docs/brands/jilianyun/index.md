---
title: 极连云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 极连云档案
description: "极连云（Jilianyun）完整品牌档案：实体编号 #07、商业展示第 07 位、2024 年运营记载、¥18/月 100GB 入门参考（缺完整套餐表）、IEPL+双端支持及 2026-08-11 22:46 晚高峰实测截图。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 极连云的 2026-08-11 测速截图为什么在站点档案中具有特殊参考价值？
    a: 在 2026-08-11 批次的 16 张测速截图中，不同品牌拍摄时间分布于凌晨、上午、下午与夜间；其中极连云原始截图（ev-jilianyun-0811）清晰打印测试时间为 2026-08-11 22:46:50 CST，属于明确落在 20:00–23:00 CST 晚高峰时段（peak_hours）的样本。不过它仍只是珠海联通 5Gbps 单日单环境快照，不能推演所有省市三网表现。
  - q: 为什么极连云套餐表只显示一条“¥18 / 100GB 入门月付参考”，没有年付或高阶档？
    a: 根据 data/brands.json 与 data/plans.json，极连云的 hasFullPlanTable 为 false，原始资料仅披露了 ¥18/月（100GB）入门参考价（entry_reference_only），未附带完整多档价格表。按照机场塔零脑补规范，其余档位价格、年付方案及设备上限须登录极连云官网后台核对。
  - q: 极连云支持 v2rayN、Clash Verge Rev 或 Shadowrocket 第三方客户端吗？
    a: 根据 data/compatibility.json 记录，极连云支持自研客户端并支持第三方客户端导入，其中 Clash Verge Rev 与 Shadowrocket 标记为 vendor_reported_supported，sing-box 生态记为 conditional_sub_format，而 v2rayN 栏位标记为 unknown（未单独确认）。具体下发节点协议须以实际订阅链接为准。
  - q: 极连云的 ChatGPT、Claude 和 Netflix 解锁情况在站内验证过吗？
    a: 尚未验证。在 data/availability.json 中，极连云的 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 not_tested；2026-08-11 截图工具 MAI-TEST-BOT 也未包含流媒体或 AI 解锁测试模块。
  - q: 极连云和商业第 12 位的光年梯同为 18 元月付入门，两者核心区别是什么？
    a: 根据站内数据库，极连云（#07）入门参考为 ¥18/月（100GB），光年梯（#12）入门参考为 ¥18/月（110GB，多 10GB）且资料标明 IEPL+VLESS；但极连云在 2026-08-11 批次中留有明确标示 22:46:50 CST 晚高峰时间戳的测速截图，且明确支持自研客户端与 Clash/Shadowrocket 第三方导入，用户可根据对晚高峰参考截图或流量的偏好对比试水。
---

# 极连云（Jilianyun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>极连云（Jilianyun）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#07</strong>，处于 13 家商业推荐序列的 <strong>商业展示第 07 位</strong>，状态为 <code>active_record</code>。品牌资料记载自 <strong>2024 年</strong> 起运营，核心标签为「商业推荐第 7 位 / 18 元月付 100GB 入门 / IEPL 专线 + 自研与第三方双支持」。在实证覆盖度方面，极连云拥有 <strong>1 张明确印有 2026-08-11 22:46:50 CST 晚高峰时间戳</strong> 的原始测速截图（<code>peak_hours</code>），但同时也存在 <strong>完整套餐表缺失、无 10/19 文字记录、AI/流媒体全部未测（<code>not_tested</code>）</strong> 等信息空白。

<InfrastructureSnapshot brand-slug="jilianyun" />

## 一、基础实体属性与双端客户端兼容细则

依据机场塔实体隔离准则，第 07 位的商业展示顺位仅用于「机场转达」目录排序，不构成与商业第 12 位 [光年梯](/brands/guangnianti/) 或非顶部商业品牌之间的性能优劣背书。站内公开联系方式 Telegram <code>@XXFF555333</code> <strong>非极连云官方客服</strong>，不承担充值、解封或退款保证职责。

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
      <td><code>#07</code> / 商业展示第 07 位</td>
      <td>固定商业展示位次，不作为客观测速排名</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2024 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 相对较新的运营年份记载</td>
    </tr>
    <tr>
      <td><strong>标称线路与协议</strong></td>
      <td>IEPL 专线 · 协议原文未明确标注（<code>protocols: []</code>）</td>
      <td>8/11 截图观测节点协议为 Shadowsocks</td>
    </tr>
    <tr>
      <td><strong>地区、设备、倍率与支付</strong></td>
      <td>地区空（<code>[]</code>）· 设备限制 <code>null</code> · 倍率 <code>null</code> · 支付未详列</td>
      <td>基础设施细节需注册进入官方面板确认</td>
    </tr>
    <tr>
      <td><strong>客户端支持架构</strong></td>
      <td>自研专属客户端 + 第三方客户端双支持</td>
      <td><code>vendor_reported</code>；支持 Clash/Shadowrocket 订阅</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>ji8888</code></td>
      <td><code>user_supplied</code>；优惠力度与适用档位以结账页为准</td>
    </tr>
  </tbody>
</table>

在客户端兼容性维度，极连云的 <code>data/compatibility.json</code> 台账具有一个值得注意的细微差异：其 <code>proprietaryClient</code> 标记为 <code>supported</code>，[Clash Verge Rev](/clients/clash-verge-rev/) 与 [Shadowrocket](/clients/shadowrocket/) 标记为 <code>vendor_reported_supported</code>，<code>singBoxClients</code> 标记为 <code>conditional_sub_format</code>，但 <strong><code>v2rayN</code> 栏位标记为 <code>unknown</code></strong>（区别于光速云、大佬云和速界将该栏记为 <code>vendor_reported_supported</code>）。这提示习惯使用 [v2rayN](/clients/v2rayn/) 或 [Nekobox](/clients/nekobox/) 的 Windows/Android 用户，在获取极连云订阅后需确认其是否直接输出通用节点格式，或改用内置 Mihomo/Clash 内核的客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[OpenClash](/clients/openclash/)）导入并保持内核更新。

## 二、入门参考套餐、同价位对照与版本核验

极连云在 <code>data/plans.json</code> 中未提供完整多档价目表（<code>hasFullPlanTable: false</code>），仅录入 1 条月付入门参考记录（<code>entry_reference_only</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>入门月付参考（缺完整表）</strong> | 月付 | ¥18 | 100GB | 每月重置 | ¥0.180 / GB | <code>entry_reference_only</code> |

从单位流量成本与月度现金门槛来看，¥18/月（100GB）在商业序列中处于中等偏低门坎：相比 25 元档的 [光速云极速版](/brands/guangsuyun/)（¥25/168GB，¥0.149/GB）、[飞猫云星耀版](/brands/flycat/)（¥25/150GB，¥0.167/GB）和 [星岛梦超量150G](/brands/xingdaomeng/)（¥25/150GB，¥0.167/GB），极连云的起步总价低 7 元，但单 GB 成本（¥0.180/GB）略高；而与同样在商业序列中的 18 元档竞品 [光年梯](/brands/guangnianti/)（¥18/月 110GB，¥0.164/GB）直接对照时，极连云同价少 10GB 流量，不过极连云多出 1 张 2026-08-11 晚高峰实测截图作为参考。另外，由于 <code>trafficMultiplier</code> 为 <code>null</code>（流量倍率未公开）且缺完整价格表，后台更高容量档位、年付折扣及优惠码 <code>ji8888</code> 实际减免规则均需登录后逐项核对。经查 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，极连云当前无历史价格冲突记录。

## 原始测速与解锁截图证据

极连云在 <code>data/evidence.json</code> 中归档有 1 张 2026-08-11 批次原始截图（<code>ev-jilianyun-0811</code>，原文件 <code>极连云-节点测速实测.png</code>）。该图测试时间明确打印为 <strong><code>2026-08-11 22:46:50+08:00</code></strong>，是本组 9 家品牌 8/11 截图中 <strong>唯一明确落在 20:00–23:00 CST 晚高峰区间（<code>peak_hours</code>）</strong> 的样本！测试工具为 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程环境），图内显示协议为 <code>Shadowsocks</code>，状态标为 <code>measured / review-required</code>。

需要客观强调该截图的局限性：第一，它仅代表 2026-08-11 当晚珠海联通单后端（5Gbps 32 线程，2026-08-11 批次归档档案总计收录 16 家机场截图，来源档案号为 <code>src-speedtest-manifest-2026-08-12</code>）的即时快照，不能等同于电信、移动或跨省家用宽带的长期稳定性；第二，截图未包含 AI 或流媒体解锁字段，亦无法据此推断不同地区节点的落地 IP 清洁度；第三，未附带原始机读 CSV/JSON 文件，图内数据不得人工脑补或美化均值；第四，极连云未出现在 2026-10-19 五地区文字表（<code>hasTextSpeedRecord: false</code>）中。因此，即使看到 22:46 晚高峰样本，本地宽带用户在首次购买时仍需在晚高峰自测。

<EvidenceLightbox brand-slug="jilianyun" />

## 三、AI 与流媒体资料可用性边界

依据 <code>data/availability.json</code> 记录，极连云的 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项平台状态均标记为 <code>not_tested</code>（现有资料未提供统一逐项 AI 或流媒体实测数据）。因此，对于有强 AI 对话（如 ChatGPT 网页版、Claude）或流媒体无送中需求的用户，绝不能根据 8/11 测速图的速度字段推定其解锁表现，必须先以 ¥18 月付入门档实测目标落地节点的实际解锁情况。

<ServiceAvailabilityMatrix brand-slug="jilianyun" />

## 四、风险提示、验机核查清单与关联入口

评估极连云时应重点关注三点风险边界：第一，完整多档套餐表、节点地区列表、设备上限与流量倍率均未公开，购买前存在信息透明度不足的问题；第二，虽然拥有 22:46 CST 晚高峰单日快照，但缺少多省三网对比与 AI/流媒体解锁实证；第三，<code>v2rayN</code> 兼容性未明确确认，且未注明支付方式是否涵盖支付宝、微信或 USDT。在注册进入极连云后台后，建议按三步核验：先确认流量倍率是否为 1x 与并发设备数量上限；再确认是否提供原生的 Clash/Mihomo 与 Shadowrocket 订阅链接；最后以 ¥18 月付单月试水并测试晚高峰本地连通与实际业务解锁。

如果您的核心诉求是 18 元月付低门槛试水并保留 Clash/Shadowrocket 自由度，极连云具备月付试错空间；若希望对比同价位更多流量或完整套餐清单，可横向查看 [光年梯档案](/brands/guangnianti/)（¥18/110GB 月付）、[唯兔云档案](/brands/weituyun/)（¥19.90 常规月付 + 限量款），或资料与截图最完整的 [光速云档案](/brands/guangsuyun/) 与非顶部商业库中保留 7/18 晚高峰双截图的 [无忧链接档案](/brands/wuyou/)。

- [阅读 极连云 独立深度评测文章](/reviews/jilianyun/)
- [进入「机场转达」极连云 商业介绍页](/offers/jilianyun/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="极连云"
  brand-slug="jilianyun"
  register-url="https://guangs.jlyvipaff.com/#/?code=VM1rKGUu"
  :coupons="['ji8888']"
  review-url="/reviews/jilianyun/"
  note="核对后台倍率、节点地区及优惠码 ji8888 后再以 ¥18 月付试水；@XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '极连云的 2026-08-11 测速截图为什么在站点档案中具有特殊参考价值？', a: '在 2026-08-11 批次的 16 张测速截图中，不同品牌拍摄时间分布于凌晨、上午、下午与夜间；其中极连云原始截图（ev-jilianyun-0811）清晰打印测试时间为 2026-08-11 22:46:50 CST，属于明确落在 20:00–23:00 CST 晚高峰时段（peak_hours）的样本。不过它仍只是珠海联通 5Gbps 单日单环境快照，不能推演所有省市三网表现。' },
  { q: '为什么极连云套餐表只显示一条“¥18 / 100GB 入门月付参考”，没有年付或高阶档？', a: '根据 data/brands.json 与 data/plans.json，极连云的 hasFullPlanTable 为 false，原始资料仅披露了 ¥18/月（100GB）入门参考价（entry_reference_only），未附带完整多档价格表。按照机场塔零脑补规范，其余档位价格、年付方案及设备上限须登录极连云官网后台核对。' },
  { q: '极连云支持 v2rayN、Clash Verge Rev 或 Shadowrocket 第三方客户端吗？', a: '根据 data/compatibility.json 记录，极连云支持自研客户端并支持第三方客户端导入，其中 Clash Verge Rev 与 Shadowrocket 标记为 vendor_reported_supported，sing-box 生态记为 conditional_sub_format，而 v2rayN 栏位标记为 unknown（未单独确认）。具体下发节点协议须以实际订阅链接为准。' },
  { q: '极连云的 ChatGPT、Claude 和 Netflix 解锁情况在站内验证过吗？', a: '尚未验证。在 data/availability.json 中，极连云的 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 not_tested；2026-08-11 截图工具 MAI-TEST-BOT 也未包含流媒体或 AI 解锁测试模块。' },
  { q: '极连云和商业第 12 位的光年梯同为 18 元月付入门，两者核心区别是什么？', a: '根据站内数据库，极连云（#07）入门参考为 ¥18/月（100GB），光年梯（#12）入门参考为 ¥18/月（110GB，多 10GB）且资料标明 IEPL+VLESS；但极连云在 2026-08-11 批次中留有明确标示 22:46:50 CST 晚高峰时间戳的测速截图，且明确支持自研客户端与 Clash/Shadowrocket 第三方导入，用户可根据对晚高峰参考截图或流量的偏好对比试水。' }
]" />
