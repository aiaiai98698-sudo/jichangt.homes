---
title: 唯兔云机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: 唯兔云转达
description: 机场塔「机场转达」商业介绍页（第11位）：唯兔云10档全谱系套餐真实成本、14.9元节假日限时与79.9元限量年付边界、优惠码 weitu666 及 Trojan/SS 兼容与午后证据提示。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 唯兔云排在机场塔「机场转达」第 11 位，是否代表其价格或速度仅排第 11 名？
    a: 不是。第 11 位是机场塔 13 家商业合作展示序列中的固定展示位序，绝不代表客观测速、稳定性或性价比排名第 11。事实上唯兔云常规月付「普通版」仅 ¥19.90/150GB（约 ¥0.133/GB），在站内客观价格排行榜中单价具备一定竞争力，但同时存在缺晚高峰实测图与客户端政策待核查的局限。
  - q: 唯兔云的 ¥14.9 节假日限时档、¥79.90 限量年付和永久不限时包随时都能买到吗？
    a: 不保证随时有货。在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.90/年（年付版限量款）以及三档永久不限时包（¥100/¥160/¥340）均明确标为 limited（限时或限量状态）。全年常态在售的基础套餐是 ¥19.90/150GB 普通版与 ¥120/年加强专线（75GB/月），实际可购档位以官网商店实时库存为准。
  - q: 唯兔云支持 Clash Verge Rev 和 Shadowrocket 第三方导入吗？为什么资料写 Trojan 而截图是 Shadowsocks？
    a: 站内基础档案尚未给出明确书面确认。在 data/compatibility.json 中，唯兔云的 proprietaryClient 标为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown。虽然 2026-08-11 MAI-TEST-BOT 通过 Shadowsocks 协议跑通了其节点（品牌文字则标明 Trojan 协议），购买前仍建议先注册登录后台查看是否支持导出标准订阅。
  - q: 唯兔云的优惠码 weitu666 适用于哪些套餐？买永久不限时包靠谱吗？
    a: 优惠码 weitu666 已录入站内档案，但当前 10 档套餐的 discountEligible 均为 null，具体折扣比例与适用范围须在官网结账页面实试确认，切勿轻信网传失效码。至于三档永久不限时包（¥0.680–¥1.000/GB），“永久不限时”仅指流量不清零规则，绝不构成服务商永久运营的担保，不建议一次性囤积过量资金。
  - q: 通过本页链接注册唯兔云遇到限时套餐下架或退款纠纷，可以找 @XXFF555333 处理吗？
    a: 不能直接处理。机场塔及关联 Telegram 账号 @XXFF555333 并非唯兔云官方客服，不经手任何交易资金、不掌握唯兔云后台面板权限，也不提供任何退款保证或服务担保。所有套餐库存、充值及售后工单均须直接联系唯兔云官方面板客服。
---

# 唯兔云 — 机场转达商业介绍（第 11 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 11 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定代表套餐，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非唯兔云官方客服</strong>，不经手充值资金，亦不提供任何退款保证或永久可用担保。

<BrandOfferCard slug="weituyun" />

## 一、第 11 位商业顺位确立与常态/限时双轨边界

在机场塔（<code>https://jichangt.homes</code>）的 13 家固定商业推荐顺序中，<strong>唯兔云（<code>weituyun</code>，WeituYun）</strong>固定居第 11 位（位于第 10 位 U1S1 之后、第 12 位光年梯之前）。首先必须遵循本站透明商业披露准则：第 11 位仅是固定商业展示顺位，<strong>绝不代表客观测速排名、稳定性排序或安全等级高低</strong>。站内 [客观价格排行榜](/pricing/ranking/) 与独立评测均直接基于底层结构化数据运算，与商业序位彻底隔离；非商业名单中的 16 家现役在档品牌及 4 家已停止现役推荐的 <code>historical</code> 历史归档品牌（宇宙云、灵动云、浪网、边缘节点）在技术披露口径上亦完全平权。

对唯兔云而言，购买前最重要的一条合规认知是<strong>严格区分“常态在售套餐”与“限时/限量套餐”</strong>：品牌原始资料同时包含 2023 年以来的常态月付/年付方案与 5 档标记为 <code>limited</code> 的节假日限时、限量年付及永久不限时包，读者不可把限时活动门槛误当成全年随时可下单的固定底价。

---

## 二、核心资料与全 10 档结构化套餐真实成本核算

<InfrastructureSnapshot brand-slug="weituyun" />

上方转达卡片按固定规则读取唯兔云的代表切片，而依据 <code>data/plans.json</code>，唯兔云实际录入有完整 <strong>10 档结构化套餐</strong>（<code>hasFullPlanTable: true</code>）。下表完整列出了常态周期（<code>active_record</code>）与限时限量（<code>limited</code>）全部 10 档的标称金额、流量额度及真实单位成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 在售状态 | 折算单 GB 成本 | 成本与适用批注 |
|---|---|---:|---:|---|---|---:|---|
| <strong>唯兔云·节假日限时开启（14.9元）</strong> | 月付 | ¥14.90 | 100GB | 每月重置 | <code>limited</code>（限时） | ¥0.149 / GB | 节假日限时低门面价，单价反高于普通版 |
| <strong>唯兔云·普通版</strong> | 月付 | ¥19.90 | 150GB | 每月重置 | <code>active_record</code> | ¥0.133 / GB | <strong>常态入门主力</strong>，折合 ¥13.27 / 百GB |
| <strong>唯兔云·进阶版</strong> | 月付 | ¥29.90 | 200GB | 每月重置 | <code>active_record</code> | ¥0.150 / GB | 单位成本反高于普通版，适合刚需 160–200GB |
| <strong>唯兔云·专业版</strong> | 月付 | ¥59.90 | 500GB | 每月重置 | <code>active_record</code> | <strong>¥0.120 / GB</strong> | 中重度性价比档，折合 ¥11.98 / 百GB |
| <strong>唯兔云·至尊版</strong> | 月付 | ¥119.90 | 1000GB | 每月重置 | <code>active_record</code> | <strong>¥0.120 / GB</strong> | 大流量 1TB 档，单价与专业版几乎持平 |
| <strong>唯兔云·年付版限量款</strong> | 年付 | ¥79.90 | 45GB/月 | 每月重置 | <code>limited</code>（限量） | ¥0.148 / GB | 折合 ¥6.66 / 月（年总 540GB），仅限实测满意后评估 |
| <strong>唯兔云·年付加强专线</strong> | 年付 | ¥120.00 | 75GB/月 | 每月重置 | <code>active_record</code> | ¥0.133 / GB | 常态年付（折合 ¥10.00 / 月，年总 900GB） |
| <strong>唯兔云·永久不限时（100G）</strong> | 一次性付费 | ¥100.00 | 100GB | 一次性总流量 | <code>limited</code> | ¥1.000 / GB | 仅作低频应急备用，切勿理解成运营寿命永久担保 |
| <strong>唯兔云·永久不限时（200G）</strong> | 一次性付费 | ¥160.00 | 200GB | 一次性总流量 | <code>limited</code> | ¥0.800 / GB | 单位成本较 100G 起步档下降 20% |
| <strong>唯兔云·永久不限时（500G）</strong> | 一次性付费 | ¥340.00 | 500GB | 一次性总流量 | <code>limited</code> | ¥0.680 / GB | 一次性大包相对温和，但仍远高于月重置常态档 |

结合 <code>data/brands.json</code> 档案，这 10 档套餐背后还有四条核心财务真相：

1. <strong>常态月付 <code>普通版（¥19.90/150GB）</code> 比限时 14.9 元档与进阶版更划算</strong>：普通版单 GB 仅 ¥0.133（¥13.27/百GB），而 ¥14.90/100GB 节假日档单价为 ¥0.149/GB，¥29.90/200GB 进阶版更是达到 ¥0.150/GB。如果您平时每月仅消耗 120–150GB，直接选购常态 ¥19.90 普通版反而省下单位成本。
2. <strong>明确标明 <code>1x</code> 倍率与不限设备连接</strong>：档案记载唯兔云自 <strong>2023 年</strong>起运营，线路为 <strong>IPLC 专线</strong>，覆盖 <strong>香港、台湾、新加坡、日本、美国</strong> 五大核心方向，明确标注 <strong><code>1x</code> 流量倍率</strong> 与 <strong>不限设备连接</strong>，官方宣称不限速（请注意：官方宣称不限速不代表用户端无上限跑满本地宽带）。<code>1x</code> 倍率的明确声明有助于降低“热门地区被暗扣 2 倍流量”的账面缩水风险，但购买后仍应在后台核对真实扣量。
3. <strong>支付方式字段待后台确认</strong>：目前档案中 <code>paymentMethods</code> 为空数组 <code>[]</code>，具体支持支付宝、微信还是 USDT 结算，需注册登录官网购买页核实。
4. <strong>永久不限时包的合规理解</strong>：唯兔云的三档永久不限时流量包（¥100/¥160/¥340）虽然溢价低于部分同行（如隐形人 ¥1.171–¥1.431/GB），但“永久不限时”永远仅指在产品正常运营期间流量不按月清零，绝不构成永久不停止服务的承诺。

---

## 三、已核实优惠码与折扣口径说明

唯兔云在 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 中录入的核实优惠码为 <strong><code>weitu666</code></strong>。不过，目前 <code>data/plans.json</code> 内全部 10 档套餐（包括常态档、限时 14.9 元档、限量年付及不限时包）的 <code>discountEligible</code> 字段均为 <code>null</code>。

这意味着本站尚未取得唯兔云官方关于 <code>weitu666</code> 固定折扣比例及排除款项的书面细则。读者在官网结算页面下单时，请先手动输入 <code>weitu666</code> 核验系统实时扣除金额，确认与预期一致再付款；对于已经标为 <code>limited</code> 的特价款（如 ¥14.9 限时月付或 ¥79.9 限量年付），更应默认可能不支持叠加优惠码，并以结账页面最终金额为准，切勿轻信网传失效码。

---

## 四、客户端导入边界与 Trojan/Shadowsocks 双口径核对

在客户端兼容维度，唯兔云同样存在“书面开放政策留白”与“协议交叉提示”两点必须前置确认的细节：

- <strong>第三方订阅政策尚未在文字档案中明确</strong>：依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，唯兔云的 <code>hasProprietaryClient</code> 为 <code>false</code>，<code>proprietaryClient</code> 记为 <code>not_reported</code>，<code>supportsThirdPartySub</code> 为 <code>null</code>。因此，<strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 系客户端在台账中均保守标记为 <code>unknown</code></strong>，绝不可在未核实面板前直接假定百分百适配 Clash 托管订阅。
- <strong>文档标明 Trojan vs 8/11 截图实测 Shadowsocks</strong>：品牌文字资料明确写出传输协议为 <strong>Trojan</strong>，而在 2026-08-11 <code>MAI-TEST-BOT</code> 测速原图中，界面显示跑测协议为 <strong>Shadowsocks</strong>。这一交叉线索表明第三方测速工具在测试期间确实成功拉取并跑通了唯兔云的 Shadowsocks 节点（后台可能同时下发 Trojan 与 Shadowsocks 分组）。建议您在注册账号后、尚未付款前，先进入用户面板检查是否提供标准的 Clash/Mihomo 或 Shadowrocket 订阅复制入口，并确认对应支持的协议版本。

---

## 五、原始测试证据覆盖说明与真实局限

唯兔云在站内同时保有 <strong>1 张原始测试截图</strong> 与 <strong>5 条 2026-10-19 文字测速记录</strong>，但两者均存在<strong>未覆盖晚高峰</strong>的时间窗边界：

1. <strong><code>2026-08-11 13:55:08 CST</code> 午后非高峰原图（<code>ev-weituyun-0811</code>）</strong>：原始文件 <code>唯兔云-节点测速实测.png</code>（SHA-256 前十位 <code>D7D4E946B0</code>）拍摄于 <strong>2026-08-11 13:55:08 CST</strong>，测试环境为 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 后端，Shadowsocks 协议）。下午 13:55 处于工作日日间低并发窗口，能够证实当次快照下各节点的延迟、吞吐及 UDP/NAT 字段真实状态（保留异常值，未提供机读 CSV/JSON），但<strong>不能用来证明 20:00–23:00 CST 晚高峰同样不拥堵</strong>。
2. <strong><code>2026-10-19</code> 五地区非晚高峰文字记录（<code>user_supplied</code>）</strong>：原文明确标注测于 <strong><code>non_peak_hours</code>（非晚高峰）</strong>——香港 <code>27ms / 500Mbps</code>、台湾 <code>37ms / 100Mbps</code>、新加坡 <code>44ms / 414Mbps</code>、日本 <code>56ms / 147Mbps</code>、美国 <code>179ms / 17Mbps</code>。该记录缺少原始截图与并发环境参数，虽能体现亚洲近端快于跨洋美国节点的常规特征，但同样无法代表晚高峰表现。
3. <strong>AI 与流媒体解锁待逐项实拍验证</strong>：在 <code>data/availability.json</code> 中，唯兔云对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均记为 <code>vendor_reported</code>（品牌资料记载支持），<strong>Gemini 记为 <code>conditional</code>（视节点而定）</strong>，全站目前缺少独立拍摄的逐节点解锁矩阵截图。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

通过本页透明入口前往唯兔云注册并准备下单前，请严格完成以下三步确认：

1. <strong>第一步：月付试水（优先核对订阅出口再选常态 ¥19.90 普通版）</strong>
   注册登录后台后，先确认两件事：第一，查看仪表盘是否直接提供 Clash/Shadowrocket 等通用订阅导入入口以及可用的付款方式；第二，核对商城实时库存，即使遇到节假日 ¥14.90/100GB 限时档，也可对比常态 <strong>¥19.90/150GB 普通版</strong>（单 GB 成本更低）。首单务必仅购 1 个月并尝试填入 <code>weitu666</code> 核验实付金额，切勿跳过月付直接购买 ¥79.90/¥120 年付或大额一次性不限时包。
2. <strong>第二步：节点核验（核实 1x 倍率＋本地晚高峰与 Gemini 逐区实测）</strong>
   成功连线后，先跑少量流量对照面板余量核实 <code>1x</code> 倍率是否真实落地；随后连续 3 个晚间在 <strong>20:00–23:00 CST 晚高峰</strong> 测试本地电信/联通/移动宽带到香港、新加坡、日本、台湾及美国节点的真实加载速度与丢包率，并逐一验证标为 <code>conditional</code> 的 Gemini 及您日常使用的 AI/流媒体平台是否出现送中或拦截。
3. <strong>第三步：备用容灾（常态主备搭配，不重仓买断）</strong>
   由于唯兔云当前缺少晚高峰原始测速截图，且美国方向非高峰文字记录亦偏慢（179ms / 17Mbps），建议日常主力之外另配一条不同上游或小额按量备用通道做容灾切换。深入参数对照请前往 [唯兔云独立深度评测](/reviews/weituyun/)、[唯兔云完整档案](/brands/weituyun/) 与 [客观价格排行榜](/pricing/ranking/)。

<FaqAccordion :items="[
  { q: '唯兔云排在机场塔「机场转达」第 11 位，是否代表其价格或速度仅排第 11 名？', a: '不是。第 11 位是机场塔 13 家商业合作展示序列中的固定展示位序，绝不代表客观测速、稳定性或性价比排名第 11。事实上唯兔云常规月付「普通版」仅 ¥19.90/150GB（约 ¥0.133/GB），在站内客观价格排行榜中单价具备一定竞争力，但同时存在缺晚高峰实测图与客户端政策待核查的局限。' },
  { q: '唯兔云的 ¥14.9 节假日限时档、¥79.90 限量年付和永久不限时包随时都能买到吗？', a: '不保证随时有货。在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.90/年（年付版限量款）以及三档永久不限时包（¥100/¥160/¥340）均明确标为 limited（限时或限量状态）。全年常态在售的基础套餐是 ¥19.90/150GB 普通版与 ¥120/年加强专线（75GB/月），实际可购档位以官网商店实时库存为准。' },
  { q: '唯兔云支持 Clash Verge Rev 和 Shadowrocket 第三方导入吗？为什么资料写 Trojan 而截图是 Shadowsocks？', a: '站内基础档案尚未给出明确书面确认。在 data/compatibility.json 中，唯兔云的 proprietaryClient 标为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown。虽然 2026-08-11 MAI-TEST-BOT 通过 Shadowsocks 协议跑通了其节点（品牌文字则标明 Trojan 协议），购买前仍建议先注册登录后台查看是否支持导出标准订阅。' },
  { q: '唯兔云的优惠码 weitu666 适用于哪些套餐？买永久不限时包靠谱吗？', a: '优惠码 weitu666 已录入站内档案，但当前 10 档套餐的 discountEligible 均为 null，具体折扣比例与适用范围须在官网结账页面实试确认，切勿轻信网传失效码。至于三档永久不限时包（¥0.680–¥1.000/GB），“永久不限时”仅指流量不清零规则，绝不构成服务商永久运营的担保，不建议一次性囤积过量资金。' },
  { q: '通过本页链接注册唯兔云遇到限时套餐下架或退款纠纷，可以找 @XXFF555333 处理吗？', a: '不能直接处理。机场塔及关联 Telegram 账号 @XXFF555333 并非唯兔云官方客服，不经手任何交易资金、不掌握唯兔云后台面板权限，也不提供任何退款保证或服务担保。所有套餐库存、充值及售后工单均须直接联系唯兔云官方面板客服。' }
]" />
