---
title: 大佬云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 大佬云档案
description: "大佬云（Dalaoyun）完整品牌档案：实体编号 #05、商业展示第 05 位、2024 年运营记载、年付约 5.6 元/月（60GB）参考口径、IEPL+VLESS 双端兼容记录及缺失测速与完整套餐表的审慎边界。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 大佬云档案里的“¥5.6/月（60GB）”是否意味着可以花 5.6 元买一个月？
    a: "不可以。在 data/plans.json 中，该记录标注为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表按年付总价均摊至每月的参考口径，并非单独月付零售价。且品牌档案缺失完整多档套餐表（hasFullPlanTable: false），实际一次性结账总额以及“季付及以上 7 折”和优惠码 dly888 的叠加规则，必须登录官网后台核对。"
  - q: 为什么大佬云在机场塔既没有 8/11 或 7/19 测速截图，也没有 10/19 文字记录和解锁结果？
    a: "因为本站归档的四批次测试证据与 10/19 文字汇总中均未收录大佬云。机场塔遵循“零虚构、零替补”原则，严格将其截图、测速（hasTextSpeedRecord: false）与 9 项 AI/流媒体可用性全部标注为 not_tested，绝不用同价位品牌或理论带宽代替实测。"
  - q: 大佬云和闪电鼠、云界线、榴莲云、环球梯为什么基本参数高度相似？
    a: 在机场塔 33 家档案库中，大佬云（#05）与非顶部商业库中的闪电鼠（#25）、云界线（#26）、榴莲云（#27）、环球梯（#29）均记载为年付折合约 ¥5.6/月（60GB）、季付及以上 7 折；但大佬云被纳入了 13 家商业序列，而另外 4 家不在商业榜内，且缺少独立测速证据来区分彼此实际通道差异。
  - q: 大佬云支持第三方 Clash Verge Rev 或 Shadowrocket 订阅导入吗？
    a: 依据 vendor_reported 品牌资料记载，大佬云支持自研客户端与第三方订阅双支持（Clash Verge Rev、Shadowrocket 与 v2rayN 记为厂商披露支持，sing-box 端为有条件兼容订阅格式），公开协议为 VLESS。但具体下发节点协议细节与设备限制未在档案中详列，仍须在后台订阅页面确认。
---

# 大佬云（Dalaoyun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>大佬云（Dalaoyun）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#05</strong>，在 13 家固定商业推荐序列中位列 <strong>商业展示第 05 位</strong>，运营状态为 <code>active_record</code>。品牌资料记载自 <strong>2024 年</strong> 起运营，主打「低预算年付约 5.6 元/月（60GB）/ 季付及以上 7 折 / IEPL 专线 + VLESS / 自研与第三方订阅双支持」。本档案必须优先披露三项客观缺口：第一，<strong>缺失完整多档套餐表</strong>（<code>hasFullPlanTable: false</code>），仅存 1 条入门折算参考；第二，<strong>无任何原始测速截图与 10/19 文字记录</strong>（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）；第三，<strong>AI 与流媒体解锁全部处于 <code>not_tested</code> 状态</strong>。

<InfrastructureSnapshot brand-slug="dalaoyun" />

## 一、基础实体识别、商业隔离与客户端兼容边界

在机场塔 33 家实体名录中，仅 #01 至 #13 属于固定商业推荐序列，其余 16 家非顶部商业现役品牌（包含与大佬云价位口径高度接近的 [闪电鼠](/brands/shandianshu/)、[云界线](/brands/yunjiexian/)、[榴莲云](/brands/liulianyun/)、[环球梯](/brands/huanqiuti/)，以及 [小明 Cloud](/brands/xiaoming-cloud/) 等）与 4 家 <code>historical</code> 历史归档品牌均按同一技术档案标准收录。大佬云位居商业第 05 位，<strong>不代表其性能或性价比优于第 06–33 号品牌</strong>；且本站联络账号 Telegram <code>@XXFF555333</code> <strong>非大佬云官方客服</strong>，不承担充值、工单或退款职责。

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
      <td><code>#05</code> / 商业展示第 05 位</td>
      <td>商业展示顺位不构成任何实测性能或可靠性担保</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2024 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 相对较新的运营年份记录</td>
    </tr>
    <tr>
      <td><strong>标称线路与协议</strong></td>
      <td>IEPL 专线 · 公开协议 <code>VLESS</code></td>
      <td><code>vendor_reported</code>；缺乏实测截图交叉验证节点协议</td>
    </tr>
    <tr>
      <td><strong>客户端支持架构</strong></td>
      <td>自研客户端 + 第三方订阅双支持</td>
      <td><code>vendor_reported</code>；具体新协议兼容性取决于订阅格式</td>
    </tr>
    <tr>
      <td><strong>地区、设备、倍率与支付</strong></td>
      <td>地区列表空（<code>[]</code>）· 设备限制 <code>null</code> · 倍率 <code>null</code> · 支付未详列</td>
      <td>多项基础设施参数尚未向本站提供完整明细</td>
    </tr>
    <tr>
      <td><strong>优惠码与折扣描述</strong></td>
      <td>优惠码 <code>dly888</code> · 资料载「季付及以上 7 折」</td>
      <td><code>user_supplied</code>；折后口径与 5.6 元是否重叠须结账核对</td>
    </tr>
  </tbody>
</table>

在客户端兼容性维度，依据 <code>data/compatibility.json</code> 记录，大佬云的 <code>proprietaryClient</code> 标记为 <code>supported</code>，[Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 与 [v2rayN](/clients/v2rayn/) 均标记为 <code>vendor_reported_supported</code>，而 <code>singBoxClients</code>（如 [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)）记为 <code>conditional_sub_format</code>。与仅封闭在自研客户端中的 [飞猫云](/brands/flycat/) 或 [隐形人](/brands/invisible/) 相比，大佬云提供了开放第三方订阅的文字前提，但由于档案未收录具体节点列表和地区构成，实际订阅中是否含有特殊参数节点、以及是否存在设备并发上限限制，仍须在导入客户端后实测核实。

## 二、入门折算价格拆解与缺失完整表的财务边界

与光速云（7 档）、暮光加速（9 档）、星岛梦（9 档）不同，大佬云在 <code>data/plans.json</code> 中仅录入 1 条参考记录（<code>hasFullPlanTable: false</code>，状态 <code>entry_reference_only</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算单 GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>年付折算入门参考（缺完整表）</strong> | 年付折算参考 | ¥5.6 | 60GB | 每月重置 | 约 ¥0.093 / GB | <code>entry_reference_only</code> |

围绕「年付折算约 ¥5.6/月（60GB）」这一单一参考值，消费者在结账前必须核对三项财务账目边界：

1. <strong>不可按 ¥5.6 单买一个月</strong>：<code>billingCycle</code> 明确标注为 <code>yearly_monthly_equiv_ref</code>（年付折算参考）。按 12 个月直接乘法推算约为 ¥67.2/年，但因为缺乏完整价格表，后台既可能是原价约 ¥67–¥68/年，也可能是某档年付原价叠加资料所称「季付及以上 7 折」后的折后均值，甚至可能受优惠码 <code>dly888</code> 影响。实际扣款总额、是否提供独立的短周期月付或季付试水档位，必须登录大佬云官网购买页亲眼确认。
2. <strong>流量倍率未知的风险</strong>：60GB/月在 1x 倍率下仅够轻度网页检索、收发邮件与文字版 AI 对话；由于大佬云的 <code>trafficMultiplier</code> 为 <code>null</code>（未披露），若后台热门地区（如香港或新加坡）存在 1.5x–2x 以上倍率扣费，实际有效可用流量将被等比压缩至 30–40GB/月。
3. <strong>历史价格记录现状</strong>：经检索 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，大佬云当前无历史冲突条目，主要风险并非“新旧价格打架”，而是“完整多档价目表缺失”。

## 原始测速截图状态

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

在大佬云档案中，<code>screenshotEvidenceIds</code> 为空列表，<code>hasTextSpeedRecord</code> 为 <code>false</code>，即无论是 2026-08-11 批次、2026-07-18/19 批次、2026-08-19 MiaoKo 批次，还是 2026-10-19 非晚高峰文字表，均未收录大佬云的任何速率或延迟采样。这意味着在当前公开档案阶段，无法判断其三网直连表现、晚高峰抖动幅度以及节点真实地理分布。

## 三、AI 与流媒体资料可用性边界

依据 <code>data/availability.json</code> 核查结果，大佬云在 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项平台上均标记为 <code>not_tested</code>（现有资料未提供统一逐项 AI 或流媒体实测数据）。对于重度依赖 ChatGPT 网页风控清洁度、Claude 账号安全或 YouTube 无送中体验的用户而言，在缺乏任何解锁基线数据的前提下，不应直接将其作为主力生产力订阅，更不应未经短期验证直接绑定年付以上长周期。

<ServiceAvailabilityMatrix brand-slug="dalaoyun" />

## 四、同质化对照、风险自保与关联入口

在机场塔全库 33 家实体中，大佬云（#05）与非顶部商业库中的 [闪电鼠](/brands/shandianshu/)（#25）、[云界线](/brands/yunjiexian/)（#26）、[榴莲云](/brands/liulianyun/)（#27）及 [环球梯](/brands/huanqiuti/)（#29）在公开规格上呈现出高度一致的「¥5.6/月折算年付（60GB）+ 季付及以上 7 折」模式；此外，非商业库中亦存在月付 ¥5 起步的 [小明 Cloud](/brands/xiaoming-cloud/)（另含 365 天 ¥20/600G 与 ¥40/2000G 全年总流量包）。鉴于大佬云同时欠缺完整套餐表与实测截图，建议您采取两步自保策略：首先进入官方注册页面确认是否存在低门槛季付/月付试水档及设备数、倍率说明；其次若您更看重有据可查的实测截图与完整多档价格表，可优先对比商业序列中的 [极连云档案](/brands/jilianyun/)（¥18/100GB 月付，含 8/11 22:46 晚高峰截图）、[光年梯档案](/brands/guangnianti/)（¥18/110GB 月付）或 [光速云档案](/brands/guangsuyun/)（¥99/年轻量版，69GB/月且附 6 张实拍图）。

- [阅读 大佬云 独立深度评测文章](/reviews/dalaoyun/)
- [进入「机场转达」大佬云 商业介绍页](/offers/dalaoyun/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="大佬云"
  brand-slug="dalaoyun"
  register-url="https://qwerty.dalaoyunaff.com/#/?code=jCPLmoWN"
  :coupons="['dly888']"
  review-url="/reviews/dalaoyun/"
  note="缺完整套餐表与实测截图，注册后务必先核对倍率、设备数及最短试水周期实付金额。"
/>

<FaqAccordion :items="[
  { q: '大佬云档案里的“¥5.6/月（60GB）”是否意味着可以花 5.6 元买一个月？', a: '不可以。在 data/plans.json 中，该记录标注为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表按年付总价均摊至每月的参考口径，并非单独月付零售价。且品牌档案缺失完整多档套餐表（hasFullPlanTable: false），实际一次性结账总额以及“季付及以上 7 折”和优惠码 dly888 的叠加规则，必须登录官网后台核对。' },
  { q: '为什么大佬云在机场塔既没有 8/11 或 7/19 测速截图，也没有 10/19 文字记录和解锁结果？', a: '因为本站归档的四批次测试证据与 10/19 文字汇总中均未收录大佬云。机场塔遵循“零虚构、零替补”原则，严格将其截图、测速（hasTextSpeedRecord: false）与 9 项 AI/流媒体可用性全部标注为 not_tested，绝不用同价位品牌或理论带宽代替实测。' },
  { q: '大佬云和闪电鼠、云界线、榴莲云、环球梯为什么基本参数高度相似？', a: '在机场塔 33 家档案库中，大佬云（#05）与非顶部商业库中的闪电鼠（#25）、云界线（#26）、榴莲云（#27）、环球梯（#29）均记载为年付折合约 ¥5.6/月（60GB）、季付及以上 7 折；但大佬云被纳入了 13 家商业序列，而另外 4 家不在商业榜内，且缺少独立测速证据来区分彼此实际通道差异。' },
  { q: '大佬云支持第三方 Clash Verge Rev 或 Shadowrocket 订阅导入吗？', a: '依据 vendor_reported 品牌资料记载，大佬云支持自研客户端与第三方订阅双支持（Clash Verge Rev、Shadowrocket 与 v2rayN 记为厂商披露支持，sing-box 端为有条件兼容订阅格式），公开协议为 VLESS。但具体下发节点协议细节与设备限制未在档案中详列，仍须在后台订阅页面确认。' }
]" />
