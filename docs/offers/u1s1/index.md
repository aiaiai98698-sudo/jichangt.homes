---
title: U1S1机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: U1S1转达
description: 机场塔「机场转达」商业介绍页（第10位）：U1S1 5档在售套餐成本核算、evt-007 旧文1000GB一次性包冲突、优惠码 akaka 口径、客户端未明边界及 22:33 晚高峰截图说明。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: U1S1 排在机场塔「机场转达」第 10 位，是否意味着它的速度和稳定性不如前 9 位？
    a: 不是。第 10 位是机场塔 13 家固定商业推荐序列中的展示位序，绝不代表客观测速或稳定性排名。恰恰在 2026-08-11 的 16 家机场实测批次中，U1S1（22:33:29 CST）反而是仅有的两家落入 20:00–23:00 晚高峰观测窗内的现役商业品牌之一；但单日快照仍不能代表全年所有地区的长期表现。
  - q: 以前听说 U1S1 有 1000GB 一次性流量包，为什么上方卡片和本文套餐表里没有？
    a: 根据站内风险台账 evt-007（documented_conflict）与历史价格库 hist-u1s1-old 的核查记录，早期文字简介曾提及 1000GB 一次性包，但最新核对的 5 档详细结构化价目表中已无此条目（当前在售表仅包含 4 档月付和 1 档年付）。本站严格禁止展示已不在最新表内的套餐，若确有需要须登录官网实时商城确认。
  - q: U1S1 支持 Clash Verge Rev 或 Shadowrocket 第三方导入吗？
    a: 目前尚不能直接默认为兼容。在 data/brands.json 与 data/compatibility.json 中，U1S1 的 hasProprietaryClient 为 false，supportsThirdPartySub 为 null，因此 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标记为 unknown。虽然 8/11 测速系统通过 Shadowsocks 口径完成了跑测，仍建议先注册进入官网后台确认是否有通用订阅导出入口后再付款。
  - q: U1S1 的优惠码 akaka 可以直接打折吗？5 档套餐里哪一档单位成本比较划算？
    a: 优惠码 akaka 已收录在站内档案，但当前 5 档套餐的 discountEligible 均为 null，具体折扣比例与适用范围须在官网结账页面实测核验，切勿轻信网传失效码。按原价折算，月付「你以为用不到包」（¥40/300GB，约 ¥0.133/GB）是中度甜点档，月付「我全都要包」（¥180/1500GB，¥0.120/GB）单位成本最低，新手建议从 ¥20/120GB 入门月付起步试水。
  - q: 通过本页链接注册 U1S1 遇到套餐争议或退款诉求，可以找 @XXFF555333 处理吗？
    a: 不能直接处理。机场塔及关联 Telegram 账号 @XXFF555333 并非 U1S1 官方客服，不经手用户充值资金、不掌握 U1S1 后台面板权限，也不提供任何退款保证或服务担保。所有账户充值、订阅故障与售后诉求均须直接登录 U1S1 官方面板联系其工单客服。
---

# U1S1 — 机场转达商业介绍（第 10 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 10 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定代表套餐，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非 U1S1 官方客服</strong>，不经手充值资金，亦不提供任何退款保证或永久可用担保。

<BrandOfferCard slug="u1s1" />

## 一、第 10 位商业坐标与 <code>evt-007</code> 历史套餐冲突披露

在机场塔（<code>https://jichangt.homes</code>）确立的 13 家固定商业推荐顺序中，<strong>U1S1（<code>u1s1</code>）</strong>位居第 10 位（紧随第 09 位隐形人之后、位于第 11 位唯兔云之前）。需要明确重申：商业转达序列 01 至 13 位仅是站内固定商业入口展示次序，<strong>既不代表客观性能排名，也不构成对任何商业品牌长期稳定性的承诺</strong>。在本站独立运行的 [客观价格排行榜](/pricing/ranking/) 与全部 33 家品牌（含 16 家非顶部商业榜现役品牌及 4 家已停止现役推荐的 <code>historical</code> 历史归档品牌）证据档案库中，所有产品均按同一套客观规则披露优势与盲区。

针对 U1S1，合规官与编辑部在建档时首先隔离了一处已记录在案的方案差异（风险台账 <strong><code>evt-007</code></strong>，状态为 <code>documented_conflict</code>）：早期非结构化简介中曾出现过“1000GB 一次性流量包”的描述，但在最新核实入库的 5 档详细价格表中并无此一次性商品（无报价亦无在售状态记录）。因此本站将该旧文条目封存至 <code>data/price-history.json</code>（<code>hist-u1s1-old</code>），<strong>严禁将其列为当前在售套餐</strong>，避免读者带着错误预期前往下单。

---

## 二、核心资料与全 5 档代表套餐真实成本核算

<InfrastructureSnapshot brand-slug="u1s1" />

上方转达卡片从 U1S1 的完整 5 档结构化价格表（<code>hasFullPlanTable: true</code>）中按固定规则抽取代表规格展示。为了便于消费者精确计算每 GB 支出，以下依据 <code>data/plans.json</code> 完整列出 U1S1 当前活跃的 4 档月付套餐与 1 档年付套餐，以及被隔离的历史冲突条目：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 折算月均费用 | 折算单 GB 成本 | 账目结构与消费批注 |
|---|---|---:|---:|---|---:|---:|---|
| <strong>u1s1·普通人真够了包</strong> | 月付 | ¥20.0 | 120GB | 每月重置 | ¥20.00 / 月 | ¥0.167 / GB | 低门槛试水档，折合 ¥16.67 / 百GB |
| <strong>u1s1·你以为用不到包</strong> | 月付 | ¥40.0 | 300GB | 每月重置 | ¥40.00 / 月 | ¥0.133 / GB | <strong>中度甜点档</strong>：月费翻倍但流量增至 2.5 倍，单价与年付持平 |
| <strong>u1s1·瘾大就拉满包</strong> | 月付 | ¥100.0 | 700GB | 每月重置 | ¥100.00 / 月 | ¥0.143 / GB | 单价反略高于 40 元档，适合月耗 450–700GB 用户 |
| <strong>u1s1·我全都要包</strong> | 月付 | ¥180.0 | 1500GB | 每月重置 | ¥180.00 / 月 | <strong>¥0.120 / GB</strong> | 全系单价最低大流量档，折合 ¥12.00 / 百GB |
| <strong>u1s1·就是好用包</strong> | 年付 | ¥96.0 | 60GB/月 | 每月重置 | ¥8.00 / 月 | ¥0.133 / GB | 年总 720GB，与星岛梦同价同量，仅限实测满意后考虑 |
| <em>旧文 1000GB 一次性包</em> | <em>一次性</em> | <em>无报价</em> | <em>1000GB</em> | <em>一次性</em> | <em>未入在售表</em> | <em>—</em> | <strong><code>evt-007</code> 历史冲突</strong>：详细套餐表无记录，暂不作为在售 |

围绕这套价目与基础设施参数，还有四项细节必须在付款前读懂：

1. <strong>中档月付（¥40/300GB）呈现罕见价格甜点</strong>：多数机场随流量增加逐步降价，而 U1S1 在 ¥40 档直接将单位成本压低至 <strong>¥0.133/GB（¥13.33/百GB）</strong>，这一单价已经与需要锁死 12 个月的 ¥96 年付「就是好用包」完全持平，却保留了按月退出的灵活性。反而 ¥100/700GB 档回升至 ¥0.143/GB，因此月流量需求在 150GB–300GB 的用户以 ¥40 档最为划算，真正需要 1TB 以上再考虑 ¥180/1500GB。
2. <strong>设备数、地区与未公开倍率边界</strong>：档案记载 U1S1 自 <strong>2025 年</strong>起运营，线路标称为 <strong>IPLC 专线</strong>，覆盖 <strong>香港、台湾、新加坡、日本、美国</strong> 五大核心方向，且明确标明 <strong>不限设备同时连接</strong>、官方宣称带宽 <strong>2000Mbps</strong>（请注意：标称上限不等于用户端实测保底速度）。同时，<code>trafficMultiplier</code>（流量倍率）与 <code>paymentMethods</code>（付款方式）当前均为 <code>null / []</code>，注册后务必先查看面板是否对特定地区节点设置高倍率扣费。
3. <strong>运营年限较短下的长周期克制原则</strong>：2025 年建档意味着其跨年度公开运营样本相对有限，切忌因 ¥96 年付月均仅 ¥8.00 就跳过首月测试直接锁死一年资金。

---

## 三、已核实优惠码与折扣口径说明

在 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 中，U1S1 录入的核实优惠码为 <strong><code>akaka</code></strong>。但与商业序列中写明固定周期折扣的品牌不同，U1S1 原始资料并未给出 <code>akaka</code> 的固定折扣比例，且 <code>data/plans.json</code> 中全部 5 档套餐的 <code>discountEligible</code> 字段均为 <code>null</code>。

因此，读者在点击透明链接注册进入 U1S1 官方面板下单时，必须以结账界面手动填入 <code>akaka</code> 后系统即时回显的实付金额为准——确认是否支持月付档减免、还是仅针对特定周期生效。同时，<strong>切勿轻信任何外部页面流传的“U1S1 永久 5 折内部码”“隐藏 1000GB 买断优惠码”</strong>等未核实信息。

---

## 四、客户端导入边界与协议交叉核查

在客户端兼容性维度，U1S1 是商业名单中<strong>“基础文字 policy 留白、但测速证据存在间接线索”</strong>的代表案例，切不可想当然地默认为全面开放 Clash 订阅：

- <strong>书面政策留白，兼容性全项标为 <code>unknown</code></strong>：依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，U1S1 的 <code>hasProprietaryClient</code> 为 <code>false</code>（未报自有专属客户端），同时 <code>supportsThirdPartySub</code> 为 <code>null</code>（资料未明确当前第三方订阅开放政策），<code>protocols</code> 数组亦为空 <code>[]</code>。按照机场塔严禁脑补的合规准则，<strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 系客户端在台账中全部保守标为 <code>unknown</code>，绝不可默认归入 Clash 兼容</strong>。
- <strong>8/11 截图带来的技术线索与实操建议</strong>：尽管文字档案缺失，但在 2026-08-11 的 <code>MAI-TEST-BOT</code> 测速原图中，测试系统确实通过 <strong>Shadowsocks</strong> 协议拉取并测通了 U1S1 节点。这说明其后台架构存在生成可被测速工具解析的订阅节点的能力；但面向普通用户的后台面板是否直接开放“复制 Clash/Mihomo 订阅”或“一键导入 Shadowrocket”，仍以注册后在仪表盘亲眼所见为准。建议务必在支付订单前先登录后台，确认订阅导出按钮与支持的客户端教程后再下单。

---

## 五、原始测试证据覆盖说明与真实局限

在证据厚度上，U1S1 同时拥有 <strong>1 张原始测试截图</strong> 与 <strong>5 条 2026-10-19 文字测速记录</strong>，两份资料拍摄时间与性质截然不同，必须严格分开解读：

1. <strong><code>2026-08-11 22:33:29 CST</code> 晚高峰时间窗原图（<code>ev-u1s1-0811</code>）</strong>：原始截图 <code>U1S1-节点测速实测.png</code>（SHA-256 前十位 <code>9FA7285DAF</code>）拍摄于 <strong>2026-08-11 22:33:29 CST</strong>，正式落入 <strong><code>peak_hours</code>（20:00–23:00 CST 晚高峰观测窗）</strong>。在 8/11 批次的 16 家机场中，仅有极连云（22:46:50）与 U1S1（22:33:29）等极少数现役品牌留下了晚高峰时段内的原始快照。图内使用 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 后端）实测 Shadowsocks 节点，完整保留延迟、吞吐及 UDP/NAT 字段且未美化异常值，审核状态为 <code>measured / review-required</code>。但其局限在于仅是单日单运营商快照，未提供机读 CSV/JSON，也不能直接等推为官方宣称的“2000Mbps 全年晚高峰达标”。
2. <strong><code>2026-10-19</code> 五地区非晚高峰文字表（<code>user_supplied</code>）</strong>：该表明确标注测于 <strong>非晚高峰时段（<code>non_peak_hours</code>）</strong>——香港 <code>24ms / 538Mbps</code>、台湾 <code>39ms / 107Mbps</code>、新加坡 <code>46ms / 414Mbps</code>、日本 <code>57ms / 133Mbps</code>、美国 <code>134ms / 20Mbps</code>。这组数据直观反映出近端港新表现强劲、跨洋美国偏慢（20Mbps）的地理分化，但缺失原始截图与测试并发环境参数，不可当作受控实验结论。
3. <strong>AI 与流媒体解锁待独立实拍验证</strong>：在 <code>data/availability.json</code> 中，U1S1 对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均记为 <code>vendor_reported</code>（品牌资料记载支持），<strong>Gemini 记为 <code>conditional</code>（视节点而定）</strong>，但全站尚缺机场塔独立拍摄的逐节点解锁矩阵截图。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

在通过上方转达入口注册 U1S1 前，建议严格按以下三步完成审慎核验：

1. <strong>第一步：月付试水（先查后台订阅与在售商品再选 ¥20 档）</strong>
   注册登录后先别急着付款，先在面板核实：当前在售列表是否确实只有 4 档月付 + 1 档年付（再次确认旧文 1000GB 一次性包是否已下线）、支持的付款方式，以及仪表盘是否提供标准的 Clash/Shadowrocket 订阅导出入口。确认符合工具习惯后，首次仅下单 <strong>¥20/月「普通人真够了包」（120GB）</strong>，并在结账栏试填 <code>akaka</code> 核对优惠幅度；切勿未经试水直接购入 ¥96 年付或 ¥180 大包。
2. <strong>第二步：节点核验（核查扣费倍率＋本地晚高峰与 Gemini 实测）</strong>
   拉取节点后，先做一次小流量下载并在面板核对已用流量，排查是否存在未声明的高倍率扣费；随后连续 3 个晚间在 <strong>20:00–23:00 CST</strong> 测试您本地电信/联通/移动宽带下香港、新加坡、日本、台湾及美国节点的真实延迟与 4K 加载表现，并重点测试标为 <code>conditional</code> 的 Gemini 与高频刚需的 ChatGPT/Claude/YouTube 是否存在送中或人机验证拦截。
3. <strong>第三步：备用容灾（避免单线依赖与历史套餐误判）</strong>
   考虑到 U1S1 建档年份（2025 年）较近、美国方向非高峰文字记录亦仅 20Mbps，且任何 IPLC 专线均可能面临上游阶段性维护，建议为重要生产力场景保留一条不同上游或按量计费的备用链路。您可随时对照 [U1S1 独立深度评测](/reviews/u1s1/)、[U1S1 完整档案](/brands/u1s1/) 与 [客观价格排行榜](/pricing/ranking/) 做交叉比对。

<FaqAccordion :items="[
  { q: 'U1S1 排在机场塔「机场转达」第 10 位，是否意味着它的速度和稳定性不如前 9 位？', a: '不是。第 10 位是机场塔 13 家固定商业推荐序列中的展示位序，绝不代表客观测速或稳定性排名。恰恰在 2026-08-11 的 16 家机场实测批次中，U1S1（22:33:29 CST）反而是仅有的两家落入 20:00–23:00 晚高峰观测窗内的现役商业品牌之一；但单日快照仍不能代表全年所有地区的长期表现。' },
  { q: '以前听说 U1S1 有 1000GB 一次性流量包，为什么上方卡片和本文套餐表里没有？', a: '根据站内风险台账 evt-007（documented_conflict）与历史价格库 hist-u1s1-old 的核查记录，早期文字简介曾提及 1000GB 一次性包，但最新核对的 5 档详细结构化价目表中已无此条目（当前在售表仅包含 4 档月付和 1 档年付）。本站严格禁止展示已不在最新表内的套餐，若确有需要须登录官网实时商城确认。' },
  { q: 'U1S1 支持 Clash Verge Rev 或 Shadowrocket 第三方导入吗？', a: '目前尚不能直接默认为兼容。在 data/brands.json 与 data/compatibility.json 中，U1S1 的 hasProprietaryClient 为 false，supportsThirdPartySub 为 null，因此 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标记为 unknown。虽然 8/11 测速系统通过 Shadowsocks 口径完成了跑测，仍建议先注册进入官网后台确认是否有通用订阅导出入口后再付款。' },
  { q: 'U1S1 的优惠码 akaka 可以直接打折吗？5 档套餐里哪一档单位成本比较划算？', a: '优惠码 akaka 已收录在站内档案，但当前 5 档套餐的 discountEligible 均为 null，具体折扣比例与适用范围须在官网结账页面实测核验，切勿轻信网传失效码。按原价折算，月付「你以为用不到包」（¥40/300GB，约 ¥0.133/GB）是中度甜点档，月付「我全都要包」（¥180/1500GB，¥0.120/GB）单位成本最低，新手建议从 ¥20/120GB 入门月付起步试水。' },
  { q: '通过本页链接注册 U1S1 遇到套餐争议或退款诉求，可以找 @XXFF555333 处理吗？', a: '不能直接处理。机场塔及关联 Telegram 账号 @XXFF555333 并非 U1S1 官方客服，不经手用户充值资金、不掌握 U1S1 后台面板权限，也不提供任何退款保证或服务担保。所有账户充值、订阅故障与售后诉求均须直接登录 U1S1 官方面板联系其工单客服。' }
]" />
