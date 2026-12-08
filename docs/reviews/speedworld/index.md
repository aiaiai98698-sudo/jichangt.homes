---
title: 速界深度评测：商业第8位、AI场景免责声明边界与8/11实测核查｜机场塔
shortTitle: 速界评测
description: 独立评测商业第8位速界（SpeedWorld）：剖析 2024 年 ¥25/月（150GB）入门定位、罕见的“AI可用性不作永久稳定承诺”客观免责声明、IEPL+VLESS 双端兼容与 2026-08-11 15:39:36 CST 实测截图边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 速界在 AI 工具支持方面的“免责声明”到底说了什么？这算是缺点吗？
    a: 速界品牌资料在一方面重点宣传 ChatGPT、Claude、Gemini 等 AI 工具使用场景的同时，罕见地附上了明确免责声明：“AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定支持所有 AI 平台”。站在实证编辑立场，这反而是比“盲目拍胸脯包全解锁”更诚实的合规表达——因为现实中连头部专线也常因上游机房风控变化出现香港仅限 App 或局部拦截，用户应以月付实测为准。
  - q: 速界目前的套餐价格表完整吗？只有 ¥25/月 150GB 这一档吗？
    a: 目前在机场塔 data/plans.json 中仅收录到速界的入门月付参考档：¥25/月（150GB，每月重置，折合 ¥16.67/百GB，即 ¥0.167/GB），完整多档价格表标记为缺失（hasFullPlanTable 为 false）。后台是否提供 300GB/500GB 大流量档以及季付/年付方案，需要点击官方入口注册登录后在商店页面直接查看，并试填优惠码 sss1111 核实具体折扣。
  - q: 速界的 2026-08-11 测速截图有什么工程边界？能代表晚高峰吗？
    a: 速界保留的原始截图（ev-speedworld-0811）拍摄于 2026-08-11 15:39:36 CST，属于下午非晚高峰时段，使用工具为 MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端），图内展示协议为 Shadowsocks。它能够证实速界节点在日间单日快照下的连通、延迟与吞吐状态，但既不代表 20:00–23:00 CST 晚高峰表现，也未包含 AI 与流媒体解锁验证。
  - q: 速界支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？
    a: 支持。根据速界录入档案与 compatibility.json 记录，速界同时提供自研客户端与第三方订阅导入（supportsThirdPartySub 为 true），文字资料标明包含 VLESS 协议，而 8/11 截图亦实测到了 Shadowsocks 节点。在 Clash Verge Rev、Shadowrocket 与 v2rayN 中均标为 vendor_reported_supported，购入后即可按需导入第三方内核工具。
  - q: 同样是 ¥25/月入门档，速界（商业第 8 位）和光速云（商业第 1 位）或星岛梦（商业第 6 位）怎么对比？
    a: 速界入门为 ¥25/150GB（缺高阶表、缺流媒体逐项记录、有 8/11 下午 15:39 截图）；星岛梦同样是 ¥25/150GB（2020 年老牌、完整 9 档表至 ¥96 年付和 ¥600 永久、明确 1x 倍率不限设备，含 8/11 01:48 截图）；而第一商业主推光速云为 ¥25/168GB（同价多 18GB，且含完整 7 档表、明确支持 Clash、6 份实测图及 62/70 节点流媒体实拍明细）。若不执着于特定渠道，光速云与星岛梦的价格表和证据覆盖度目前更完整。
---

# 速界（SpeedWorld）独立评测：AI 工具使用场景侧重与免责声明边界

> <strong>评测核心（Answer-First）</strong>：<strong>速界（SpeedWorld）</strong>位列机场塔（<code>jichangt.homes</code>）13 家固定商业推荐顺序的第 08 位（总库第 08 号），原始资料记载自 2024 年起运营，主打 <strong>IEPL 专线</strong>、<strong>VLESS 协议</strong>与<strong>自研客户端＋第三方订阅双支持</strong>，入门参考门槛为 <strong>¥25/月 150GB</strong>（优惠码 <code>sss1111</code>）。在全站 33 家档案中，速界最鲜明的标签是<strong>“一边明确强调 ChatGPT、Claude、Gemini 等 AI 使用场景，一边罕见附上坦诚免责声明：AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定支持所有 AI 平台”</strong>。在证据核查层面，速界在 <code>batch-2026-08-11</code> 保留了一张拍摄于 <strong><code>2026-08-11 15:39:36 CST</code></strong> 的 <code>MAI-TEST-BOT</code> Shadowsocks 实测原图，但同时存在<strong>缺失完整多档价格表（<code>hasFullPlanTable: false</code>）、缺 10/19 五地区文字表、流媒体（Netflix/Disney+/YouTube/TikTok）全项标为 <code>unknown</code></strong> 等边界，购入时仍须以 ¥25 单月试错为起点。

<InfrastructureSnapshot brand-slug="speedworld" />

---

## 一、商业第 08 位坐标与基础档案审计

需要再次重申机场塔的核心透明准则：固定商业序列 01 至 13 位（速界位于第 08 位）体现的是本站商业展示秩序，<strong>绝不代表客观测速排名第 8，亦不构成对任何 AI 平台永久可用性的保证</strong>。将速界的建档信息按数据来源等级拆解如下：

| 审计维度 | 速界当前数据库记录 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>商业顺位与总库编号</strong> | 商业第 08 位 / 总库第 08 号 | <code>user_supplied</code> | 13 家商业合作展示名单中段席位 |
| <strong>资料运营年份</strong> | 2024 年 | <code>vendor_reported</code> | 与大佬云、极连云同属 2024 年建档周期 |
| <strong>入门参考与价格表</strong> | ¥25/月（150GB，每月重置）/ <strong>缺完整表</strong> | <code>entry_reference_only</code> | <strong>折合 ¥16.67/百GB</strong>，季/年/大流量档待进后台查看 |
| <strong>标称线路与协议</strong> | IEPL 专线 / VLESS（8/11 图测 Shadowsocks） | <code>vendor_reported</code> / <code>measured</code> | 兼容现代多协议环境，文字与截图存在协议侧重差异 |
| <strong>客户端支持政策</strong> | 自研客户端 ＋ 第三方订阅 | <code>vendor_reported</code> | 支持导入 Clash / Shadowrocket / v2rayN |
| <strong>地区清单、设备数与倍率</strong> | 均未详列（<code>[]</code> / <code>null</code>） | <code>unknown</code> | 未公开节点地区总数、同时在线设备上限与倍率规则 |
| <strong>优惠码与推广入口</strong> | 优惠码 <code>sss1111</code> | <code>user_supplied</code> | 具体折扣率与适用周期需于结算页实试 |
| <strong>测速原图与 AI 声明</strong> | <code>2026-08-11 15:39:36 CST</code> 原图 / <strong>附 AI 免责声明</strong> | <code>measured</code> / <code>vendor_reported</code> | 下午非高峰截图，无 10/19 表，流媒体未测试 |

---

## 二、为什么速界的“AI 免责声明”反而值得认真点赞？

当前市场上大量面向程序员或海外办公用户的机场，动辄在宣传页写满“100% 永久解锁 ChatGPT Plus、Claude 3.5/4、Gemini 零封号”。然而，根据机场塔对[OpenAI / Claude / Gemini 风控机理](/ai/)的长期观察，平台风控规则几乎每周都在动态收紧——同一个广播段 IP 今天还能正常登录网页端，明天就可能因为其他共享用户的并发滥用而被 Cloudflare 弹出盾牌验证，甚至出现我们在[光速云 62 节点三网实拍](/reviews/guangsuyun/)中记录到的“香港专线全线显示 `仅APP(HK)`、Gemini 全部失败”的客观物理现象。

在此背景下，速界的品牌资料虽然把 <strong>ChatGPT、Claude、Gemini</strong> 作为核心场景重点提及，却主动附加了一句极其清醒的行业免责界定：<strong>“AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定支持所有 AI 平台。”</strong>
- <strong>这句声明对消费者的两层保护意义</strong>：
  1. <strong>降低心理落差与合规误导</strong>：它提前告诉用户，IP 干净度与跨区风控是一个动态博弈过程，任何服务商都无法替 OpenAI 或 Anthropic 签下“永久可用保证书”；
  2. <strong>明确您的自保测试方向</strong>：如果您购买速界的首要目的就是稳定访问 Claude 网页端、ChatGPT API 或 Gemini，那么买下 ¥25 入门月付后的第一天，就必须逐个地区测试您主力使用的模型端点是否触发验证码或地区拒绝对话，并准备好一两个备用节点地区（如新加坡、日本、美国交替切换）。

<ServiceAvailabilityMatrix brand-slug="speedworld" />

从上方 <code>data/availability.json</code> 矩阵也可以清晰看到：尽管 ChatGPT、Claude、Gemini 均记录了 <code>vendor_reported</code>（基于厂商宣传及上述免责前置），但 <strong>Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部保持为 <code>unknown</code></strong>，因为原始资料并未附带任何影视流媒体解锁表，站内绝不替其虚构“全绿流媒体支持”。

---

## 三、<code>¥25/月 150GB</code> 价位横评与每百 GB 成本对照

把速界放进机场塔竞争最白热化的 <strong>¥25/月（150GB–168GB）黄金入门档</strong> 横向对比，能够最直观地看清它当前档案的优势与短板：

| 对比品牌与顺位 | 入门月付价格 | 入门月流量 | 每百 GB 成本 | 完整多档套餐表 | 客户端自由度 | 站内实测证据覆盖度 |
|---|---:|---:|---:|---|---|---|
| <strong>速界 (#08)</strong> | ¥25 | 150GB | ¥16.67 / 百GB | <strong>缺失（仅参考项）</strong> | <strong>自研＋第三方订阅</strong> | 1 份 8/11 15:39 下午原图（SS） |
| [光速云](/reviews/guangsuyun/) (#01) | ¥25 | <strong>168GB</strong> | <strong>¥14.88 / 百GB</strong> | <strong>完整 7 档</strong>（含 ¥99 年/¥147 永久） | <strong>自研＋Clash/小火箭</strong> | <strong>6 份截图</strong>（含三网对比与 62/70 节点解锁） |
| [星岛梦](/reviews/xingdaomeng/) (#06) | ¥25 | 150GB | ¥16.67 / 百GB | <strong>完整 9 档</strong>（含 ¥96 年/¥600 永久） | <code>sub: null</code> + 1x 不限设备 | 1 份 8/11 01:48 凌晨原图 ＋ 10/19 文字表 |
| [飞猫云](/reviews/flycat/) (#03) | ¥25 | 150GB | ¥16.67 / 百GB | <strong>完整 7 档</strong>（含 ¥84 年/¥680 永久） | <strong>专属端（不支持 Clash）</strong> | 1 份 8/11 08:52 早间原图 ＋ 10/19 文字表 |
| [可信云](/reviews/kexinyun/) (非顶部) | ¥25 | 150GB | ¥16.67 / 百GB | 缺失（仅参考项） | 自研＋第三方订阅 | 8/11 15:32 原图（缺年月日标 <code>review-required</code>） |
| [极连云](/reviews/jilianyun/) (#07) | <strong>¥18</strong> | 100GB | ¥18.00 / 百GB | 缺失（仅参考项） | 自研＋第三方订阅 | <strong>1 份 8/11 22:46 晚高峰原图</strong> |

### 从 ¥25 横评看懂速界的现实卡位

- <strong>与[飞猫云](/reviews/flycat/)相比，速界的优势在“开放第三方订阅”</strong>：如果您的核心场景是 AI CLI 编程助手（如终端里的 Codex/Claude Code 需要通过 [Clash Verge Rev](/clients/clash-verge-rev/) 开启 TUN 虚拟网卡或混合端口接管），速界明确支持第三方订阅导入（兼容性矩阵中 Clash Verge Rev、Shadowrocket 与 v2rayN 均为 <code>vendor_reported_supported</code>），这一点比死锁专属客户端的飞猫云方便得多。
- <strong>与[光速云](/reviews/guangsuyun/)及[星岛梦](/reviews/xingdaomeng/)相比，速界的差距在“信息透明度”</strong>：同为 ¥25 月付起步，光速云多给 18GB（168GB）且提供了完整 7 档表、6 份实测图和详细的节点解锁故障清单；星岛梦提供了完整 9 档表与明确的不限设备 1x 倍率规则。而速界目前仍缺少 300GB–1TB 高阶月付报价、年付报价、节点地区清单以及流量倍率说明，买前必须登录后台商店补齐信息差。

---

## 四、<code>2026-08-11 15:39:36 CST</code> 原始测速图与技术路径拆解

速界在 <code>batch-2026-08-11</code> 中留下了一张完整保留原始哈希的测试截图（<code>ev-speedworld-0811</code>），点击下方灯箱即可放大查看节点细节：

<EvidenceLightbox brand-slug="speedworld" />

### 截图关键参数与两项合规提示

1. <strong>时段坐标为午后非高峰（<code>15:39:36 CST</code>）</strong>：在 8/11 批次的 16 张图片中，<code>15:39:36 CST</code> 处于工作日下午中段，紧邻光速云（14:32）、光年梯（14:38）与全球云（15:50）。这意味着该截图能够反映速界订阅在日间常规负载下由 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 后端）跑出的延迟、吞吐及 UDP/NAT 实况，但<strong>不可直接等推为 20:00–23:00 CST 晚高峰表现</strong>。
2. <strong>文字标明 VLESS vs 截图显示 Shadowsocks</strong>：速界品牌简介明确写明传输协议为 <code>VLESS</code>，而 8/11 截图工具界面显示跑测协议为 <code>Shadowsocks</code>。这与[极连云](/reviews/jilianyun/)（图测 SS）、[光年梯](/reviews/guangnianti/)（文字 VLESS、图测 SS）及[SOGO云](/reviews/sogoyun/)（文字 VLESS、图测 SS）属同一现象——在当时统一测试模板下，机场订阅同时保留了 Shadowsocks 节点用于兼容跑测；导入第三方客户端时可同时核对订阅内是否包含 VLESS 节点以获更低开销。

<NetworkPathObservatory title="速界标称 IEPL 专线＋VLESS/SS 双端支持理论链路" route-kind="IEPL" upstream-note="未公开地区列表与落地 ASN；AI 可用性随上游 IP 与平台风控动态变化" />

---

## 五、购买前五步核验清单与完整档案入口

对于被速界“AI 场景定位＋双端订阅”吸引、打算以 ¥25 单月试错的用户，建议按以下顺序推进：
1. 注册登录后台后先核实完整商城价格表，并试填优惠码 <code>sss1111</code> 查看实际减免幅度；
2. 确认套餐内节点是否均为 <code>1x</code> 流量倍率以及同时在线设备数量限制；
3. 导入 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [Shadowrocket](/clients/shadowrocket/) 后，先清点实际下发地区清单（美/日/新/台/港数量）；
4. 连续 3 个工作日与周末的 <strong>20:00–23:00 CST</strong> 测试您本地宽带的实际起播速率；
5. 重点针对 ChatGPT / Claude / Gemini 逐区实测 3 天，确认主力刚需模型无频繁人机验证或地区拒绝后再考虑长期续费。

- [查看 速界 完整结构化档案与套餐明细表](/brands/speedworld/)
- [查看 速界 机场转达商业介绍页](/offers/speedworld/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="速界"
  brand-slug="speedworld"
  register-url="https://guangs.speedworldaff.cc/#/register?code=xgXzEfZB"
  :coupons="['sss1111']"
  review-url="/reviews/speedworld/"
  note=""
/>

<FaqAccordion :items="[
  { q: '速界在 AI 工具支持方面的“免责声明”到底说了什么？这算是缺点吗？', a: '速界品牌资料在一方面重点宣传 ChatGPT、Claude、Gemini 等 AI 工具使用场景的同时，罕见地附上了明确免责声明：“AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定支持所有 AI 平台”。站在实证编辑立场，这反而是比“盲目拍胸脯包全解锁”更诚实的合规表达——因为现实中连头部专线也常因上游机房风控变化出现香港仅限 App 或局部拦截，用户应以月付实测为准。' },
  { q: '速界目前的套餐价格表完整吗？只有 ¥25/月 150GB 这一档吗？', a: '目前在机场塔 data/plans.json 中仅收录到速界的入门月付参考档：¥25/月（150GB，每月重置，折合 ¥16.67/百GB，即 ¥0.167/GB），完整多档价格表标记为缺失（hasFullPlanTable 为 false）。后台是否提供 300GB/500GB 大流量档以及季付/年付方案，需要点击官方入口注册登录后在商店页面直接查看，并试填优惠码 sss1111 核实具体折扣。' },
  { q: '速界的 2026-08-11 测速截图有什么工程边界？能代表晚高峰吗？', a: '速界保留的原始截图（ev-speedworld-0811）拍摄于 2026-08-11 15:39:36 CST，属于下午非晚高峰时段，使用工具为 MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端），图内展示协议为 Shadowsocks。它能够证实速界节点在日间单日快照下的连通、延迟与吞吐状态，但既不代表 20:00–23:00 CST 晚高峰表现，也未包含 AI 与流媒体解锁验证。' },
  { q: '速界支持 Clash Verge Rev、Shadowrocket 与 OpenWrt 软路由吗？', a: '支持。根据速界录入档案与 compatibility.json 记录，速界同时提供自研客户端与第三方订阅导入（supportsThirdPartySub 为 true），文字资料标明包含 VLESS 协议，而 8/11 截图亦实测到了 Shadowsocks 节点。在 Clash Verge Rev、Shadowrocket 与 v2rayN 中均标为 vendor_reported_supported，购入后即可按需导入第三方内核工具。' },
  { q: '同样是 ¥25/月入门档，速界（商业第 8 位）和光速云（商业第 1 位）或星岛梦（商业第 6 位）怎么对比？', a: '速界入门为 ¥25/150GB（缺高阶表、缺流媒体逐项记录、有 8/11 下午 15:39 截图）；星岛梦同样是 ¥25/150GB（2020 年老牌、完整 9 档表至 ¥96 年付和 ¥600 永久、明确 1x 倍率不限设备，含 8/11 01:48 截图）；而第一商业主推光速云为 ¥25/168GB（同价多 18GB，且含完整 7 档表、明确支持 Clash、6 份实测图及 62/70 节点流媒体实拍明细）。若不执着于特定渠道，光速云与星岛梦的价格表和证据覆盖度目前更完整。' }
]" />
