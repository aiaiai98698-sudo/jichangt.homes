---
title: 速界机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 速界档案
description: "速界（SpeedWorld）完整品牌档案：实体编号 #08、商业展示第 08 位、2024 年运营记载、¥25/月 150GB 入门参考、IEPL+VLESS、明确强调 AI 工具场景且不作永久可用承诺及 8/11 下午实测截图。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 速界在品牌资料中强调 AI 工具使用场景，是否意味着可以保证 ChatGPT、Claude 和 Gemini 永久解锁？
    a: 不能。根据 data/availability.json 备注，速界虽然在品牌资料中明确强调 AI 工具使用场景（ChatGPT、Claude、Gemini 记为 vendor_reported），但也同时明确注明受出口 IP 与平台风控规则影响“不作永久可用承诺”，且站内缺少逐项 AI 实测解锁截图验证，Netflix 等 6 项流媒体更处于 not_tested 状态。
  - q: 为什么速界资料标明 VLESS，但 2026-08-11 测速截图里显示的却是 Shadowsocks？
    a: 品牌基础资料记载公开协议为 VLESS，而 2026-08-11 批次截图（ev-speedworld-0811）由 MAI-TEST-BOT 识别为 Shadowsocks 协议。这可能反映其订阅实际下发多种协议节点或存在历史协议切换；因此导入第三方客户端时，务必升级 Mihomo 或 sing-box 至近期内核，并在后台确认实时节点协议。
  - q: 速界的 2026-08-11 截图是否属于晚高峰实测？流媒体解锁能看吗？
    a: 不属于晚高峰。ev-speedworld-0811 的打印测试时间为 2026-08-11 15:39:36 CST（下午时段），且使用 MAI-TEST-BOT 2.0.0-dev 单日测试未包含流媒体或 AI 解锁模块；同时速界也未收录在 2026-10-19 五地区文字表中。
  - q: 速界 ¥25/月（150GB）的完整高阶套餐、设备数和倍率在哪里查看？
    a: "站内 data/plans.json 仅收录了速界的入门月付参考（hasFullPlanTable: false，entry_reference_only），未获取其完整多档价格表、节点地区列表、设备上限及流量倍率。用户需通过注册链接进入速界官方面板核实全部档位及优惠码 sss1111 的实际折扣。"
  - q: 通过机场塔链接注册速界后，若遇到 AI 账号风控或需要退款能否找 @XXFF555333？
    a: 不能。机场塔公开联络账号 @XXFF555333 非速界官方客服，不掌握速界后台账号、充值资金或节点调度权限，本站亦不提供任何退款担保。有关套餐扣款、客户端故障或退款申诉均须在速界官方面板联系其官方客服处理。
---

# 速界（SpeedWorld）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>速界（SpeedWorld）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#08</strong>，处于 13 家商业推荐序列的 <strong>商业展示第 08 位</strong>，当前状态为 <code>active_record</code>。品牌资料记载自 <strong>2024 年</strong> 起运营，核心定位为「25 元/月 150GB 入门 / IEPL 专线 + VLESS / 自研与第三方订阅双支持 / 资料明确强调 AI 工具场景且不作永久可用承诺」。本档案如实保留其 2026-08-11 下午时段测速截图与 AI 声明口径，同时明确披露完整套餐表缺失、流媒体未测（<code>not_tested</code>）及无 10/19 文字记录等空白。

<InfrastructureSnapshot brand-slug="speedworld" />

## 一、基础实体属性与客户端兼容矩阵

按照机场塔实体隔离规范，第 08 位的商业顺位仅反映「机场转达」目录排位，与非顶部商业库（如 [一翻云](/brands/yifanyun/)、[灵猫网络](/brands/civetnet/)）及 4 家 <code>historical</code> 历史归档品牌在技术评估上保持完全独立。本站联络渠道 Telegram <code>@XXFF555333</code> <strong>非速界官方客服</strong>，无法处理账号充值、AI 风控申诉或退款事宜，本站亦不提供任何在线率或永久解锁承诺。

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
      <td><code>#08</code> / 商业展示第 08 位</td>
      <td>商业顺位与客观评测排序完全隔离</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2024 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 较新运营年份记载</td>
    </tr>
    <tr>
      <td><strong>标称线路与协议</strong></td>
      <td>IEPL 专线 · 公开协议 <code>VLESS</code></td>
      <td>8/11 截图工具显示为 Shadowsocks，可能存多协议下发</td>
    </tr>
    <tr>
      <td><strong>地区、设备、倍率与支付</strong></td>
      <td>地区空（<code>[]</code>）· 设备限制 <code>null</code> · 倍率 <code>null</code> · 支付未详列</td>
      <td>未向站方提供完整基础设施明细表</td>
    </tr>
    <tr>
      <td><strong>客户端支持架构</strong></td>
      <td>自研专属客户端 + 第三方订阅双支持</td>
      <td><code>vendor_reported</code>；兼容性受订阅下发格式影响</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>sss1111</code></td>
      <td><code>user_supplied</code>；折后金额与规则以官方结账页为准</td>
    </tr>
  </tbody>
</table>

在客户端兼容性台账（<code>data/compatibility.json</code>）中，速界与 [光速云](/brands/guangsuyun/)、[大佬云](/brands/dalaoyun/) 保持相同级别的双端支持描述：<code>proprietaryClient</code> 标记为 <code>supported</code>，[Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 与 [v2rayN](/clients/v2rayn/) 均标记为 <code>vendor_reported_supported</code>，<code>singBoxClients</code>（如 [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)）标记为 <code>conditional_sub_format</code>。对于希望在电脑端使用 [Clash Verge Rev](/clients/clash-verge-rev/) 开启 TUN 模式接管命令行 AI 客户端（如 Claude Code、Codex CLI 等）的用户而言，速界在文字架构上具备第三方订阅接入条件，但考虑到其资料主标 VLESS 而 8/11 截图出现 Shadowsocks，导入后务必确保客户端内核处于近期稳定版并逐一测试节点握手。

## 二、入门月付参考套餐与信息缺口审视

速界在 <code>data/plans.json</code> 中目前仅录有 1 条月付入门参考记录（<code>hasFullPlanTable: false</code>，状态 <code>entry_reference_only</code>），缺少完整多档月付、年付及一次性不限时价目表：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>入门月付参考（缺完整表）</strong> | 月付 | ¥25 | 150GB | 每月重置 | 约 ¥0.167 / GB | <code>entry_reference_only</code> |

将速界的入门参考价置于同梯队 25 元档横评中可以看到：速界（¥25/150GB，约 ¥0.167/GB）与 [飞猫云星耀版](/brands/flycat/)（¥25/150GB）及 [星岛梦超量150G](/brands/xingdaomeng/)（¥25/150GB）完全持平，略高于 [光速云极速版](/brands/guangsuyun/)（¥25/168GB，¥0.149/GB）；相比 18 元档的 [极连云](/brands/jilianyun/)（¥18/100GB，¥0.180/GB）和 [光年梯](/brands/guangnianti/)（¥18/110GB，¥0.164/GB），速界每月多 7 元门槛而流量扩充至 150GB。由于缺乏完整价格表与 <code>trafficMultiplier</code>（流量倍率）参数，用户注册后需重点确认官网是否存在低门槛季付/年付、热门节点是否按 1x 计费以及优惠码 <code>sss1111</code> 的适用条件。经查 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，速界当前无历史价格冲突事件。

## 原始测速与解锁截图证据

速界在 <code>data/evidence.json</code> 中保留有 1 张 2026-08-11 批次原始截图（<code>ev-speedworld-0811</code>，原文件 <code>速界-节点测速实测.png</code>）。该图测试时间清晰打印为 <code>2026-08-11 15:39:36+08:00</code>（午后非晚高峰时段 <code>daytime_or_evening</code>），工具为 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程环境），显示协议为 <code>Shadowsocks</code>，状态标记为 <code>measured / review-required</code>。该单日快照完整保留了图内延迟、吞吐及 UDP/NAT 字段与异常样本，但未包含 AI 或流媒体解锁测试，亦无原始机读 CSV/JSON；同时，速界未出现在 2026-10-19 五地区文字速率表中（<code>hasTextSpeedRecord: false</code>）。

<EvidenceLightbox brand-slug="speedworld" />

## 三、AI 工具导向说明与流媒体可用性边界

速界在 <code>data/availability.json</code> 中的分布具有明显针对性：<strong>ChatGPT、Claude 与 Gemini 三项 AI 平台均记为 <code>vendor_reported</code></strong>，而 <strong>Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 六项流媒体均明确记为 <code>not_tested</code></strong>。更为关键的是，<code>evidenceNote</code> 原文如实保留了厂商的免责边界——「品牌资料明确强调 AI 工具使用场景，但注明受 IP 与平台规则影响不作永久承诺；缺少统一逐项测试数据」。这种诚实的边界披露值得肯定，因为它提醒用户：AI 服务商（OpenAI、Anthropic、Google）的反代理与风控策略持续动态收紧，任何机场的共享出口 IP 都可能随时间发生风控漂移，因此即便面向 AI 场景，也应按月付方式灵活评估并保留备用通道。

<ServiceAvailabilityMatrix brand-slug="speedworld" />

## 四、风险提示、验机核查清单与关联入口

评估速界时应重点留意三项现实约束：第一，完整多档价目表、地区节点清单、设备并发上限与流量倍率均未公开，且支付方式是否支持支付宝、微信或 USDT 亦须后台核对；第二，站内唯一测速图为 8/11 下午 15:39 CST 单日快照（归属 2026-08-11 16 机场实测档案包，无原始机读 CSV/JSON），尚缺乏晚高峰（20:00–23:00 CST）测速图与逐节点 AI/流媒体解锁实拍；第三，主资料 VLESS 与截图 Shadowsocks 的协议映射需实际订阅核验。建议新用户注册后先确认订阅格式与热门节点倍率，再以 ¥25 月付试水验证本地晚高峰与 AI 网页端连通表现，切勿首单直接锁死长周期。

如果您的首要用途是 AI 工具协同且希望同时参考已有的流媒体与三网实拍数据，可优先对比拥有 5 张 MiaoKo 详测图的 [光速云档案](/brands/guangsuyun/)；若预算更敏感且需要 22:46 晚高峰测速图，可对照 [极连云档案](/brands/jilianyun/)；若希望尝试三协议（Hysteria 2 + VLESS-Reality + SS）且兼有 8/11 与 10/19 记录的非商业库方案，可参阅 [一翻云档案](/brands/yifanyun/)。

- [阅读 速界 独立深度评测文章](/reviews/speedworld/)
- [进入「机场转达」速界 商业介绍页](/offers/speedworld/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="速界"
  brand-slug="speedworld"
  register-url="https://guangs.speedworldaff.cc/#/register?code=xgXzEfZB"
  :coupons="['sss1111']"
  review-url="/reviews/speedworld/"
  note="核对 AI 节点实测可用性与倍率后再以 ¥25 月付试水；不作永久解锁承诺。"
/>

<FaqAccordion :items="[
  { q: '速界在品牌资料中强调 AI 工具使用场景，是否意味着可以保证 ChatGPT、Claude 和 Gemini 永久解锁？', a: '不能。根据 data/availability.json 备注，速界虽然在品牌资料中明确强调 AI 工具使用场景（ChatGPT、Claude、Gemini 记为 vendor_reported），但也同时明确注明受出口 IP 与平台风控规则影响“不作永久可用承诺”，且站内缺少逐项 AI 实测解锁截图验证，Netflix 等 6 项流媒体更处于 not_tested 状态。' },
  { q: '为什么速界资料标明 VLESS，但 2026-08-11 测速截图里显示的却是 Shadowsocks？', a: '品牌基础资料记载公开协议为 VLESS，而 2026-08-11 批次截图（ev-speedworld-0811）由 MAI-TEST-BOT 识别为 Shadowsocks 协议。这可能反映其订阅实际下发多种协议节点或存在历史协议切换；因此导入第三方客户端时，务必升级 Mihomo 或 sing-box 至近期内核，并在后台确认实时节点协议。' },
  { q: '速界的 2026-08-11 截图是否属于晚高峰实测？流媒体解锁能看吗？', a: '不属于晚高峰。ev-speedworld-0811 的打印测试时间为 2026-08-11 15:39:36 CST（下午时段），且使用 MAI-TEST-BOT 2.0.0-dev 单日测试未包含流媒体或 AI 解锁模块；同时速界也未收录在 2026-10-19 五地区文字表中。' },
  { q: '速界 ¥25/月（150GB）的完整高阶套餐、设备数和倍率在哪里查看？', a: '站内 data/plans.json 仅收录了速界的入门月付参考（hasFullPlanTable: false，entry_reference_only），未获取其完整多档价格表、节点地区列表、设备上限及流量倍率。用户需通过注册链接进入速界官方面板核实全部档位及优惠码 sss1111 的实际折扣。' },
  { q: '通过机场塔链接注册速界后，若遇到 AI 账号风控或需要退款能否找 @XXFF555333？', a: '不能。机场塔公开联络账号 @XXFF555333 非速界官方客服，不掌握速界后台账号、充值资金或节点调度权限，本站亦不提供任何退款担保。有关套餐扣款、客户端故障或退款申诉均须在速界官方面板联系其官方客服处理。' }
]" />
