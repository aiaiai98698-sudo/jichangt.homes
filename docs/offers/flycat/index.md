---
title: 飞猫云机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: 飞猫云转达
description: 机场塔「机场转达」商业介绍页（第03位）：飞猫云7档套餐真实成本、优惠码flycat888口径、专属客户端不开放第三方订阅边界、剔除86.5MB/s样例声明与购前清单。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 飞猫云支持把订阅链接导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 不支持。据品牌档案与兼容性矩阵明确记载，飞猫云采用自研专属客户端“下载登录即用”，不提供第三方通用订阅链接（supportsThirdPartySub 为 false）。因此无法直接导入 Clash Verge Rev、Shadowrocket、v2rayN 或 OpenClash/Nikki 软路由，有自定义分流与软路由刚需的用户切勿误购。
  - q: 网上流传的“飞猫云 2026.6.1 晚高峰 86.5 MB/s”是真实测速成绩吗？
    a: 不是。该数字出自早期《机场品牌图表样式.txt》中的暗色卡片排版设计样例（design_reference_only），没有任何对应的原始截图、哈希校验或测试后端记录，已在机场塔全站数据清洗时从证据链彻底剔除。飞猫云真正入库的截图仅有 2026-08-11 08:52:30 CST 早间快照。
  - q: 飞猫云 84 元学生版年付性价比如何？新手能直接买年付吗？
    a: 飞猫·学生版实付 ¥84/年、每月重置 50GB（折合 ¥7/月、¥0.140/GB），在百元内年付档中起步总价很低；但年付属于一次性锁定支出，且飞猫云无晚高峰与 AI 逐节点解锁实测截图。初次使用强烈建议先花 ¥25 买一个月飞猫·星耀版（150GB），确认专属客户端安装、本地晚高峰速率与日常需求后再决定是否转年付。
  - q: 优惠码 flycat888 对学生版（¥84/年）和不限时套餐（¥680）都有效吗？
    a: 站内档案仅收录了优惠码 flycat888，全部 7 档套餐的 discountEligible 字段目前均为 null（适用范围未在原始表中写明）。请在飞猫云官方结账页面输入 flycat888 查看是否实际减免，切勿轻信外部站点流传的过期优惠码或非官方充值渠道。
  - q: 如果购买飞猫云后专属客户端无法安装或发生掉单，@XXFF555333 能帮忙退款或补发吗？
    a: 不能。机场塔及 Telegram 账号 @XXFF555333 非飞猫云官方客服，无法访问飞猫云后台、不提供任何退款担保或长期运营保证。有关客户端下载包更新、支付掉单与售后问题，必须直接联系飞猫云官网官方支持。
---

# 飞猫云 — 机场转达商业介绍（第 03 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 03 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定代表套餐，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非飞猫云官方客服</strong>，不经手任何充值资金，亦不提供退款保证或长期存续担保。

<BrandOfferCard slug="flycat" />

## 一、第 03 位商业顺位说明与虚假模板样例澄清

在机场塔（<code>https://jichangt.homes</code>）13 家固定商业推荐顺序中，<strong>飞猫云（FlyCat）</strong>位居第 03 位。站方在此重申：<strong>第 03 位是透明商业展示顺序，绝不等于速度或稳定性排在全站前三</strong>。在客观数据治理方面，飞猫云还有一个必须在下单前向读者澄清的档案红线：

本站早期用于规范视觉卡片样式的内部文档《机场品牌图表样式.txt》中，曾以“飞猫云测速报告 · 2026.6.1 晚高峰 · 86.5 MB/s”作为占位排版样例。机场塔依据严格的内容与事实审计标准，已将该视觉样例文案定性为 <strong><code>design_reference_only</code>（仅作界面排版参考，非真实测试数据）</strong> 并从全部证据链中彻底剥离。<strong>截至目前，没有任何真实原始截图证明飞猫云在晚高峰跑出 86.5 MB/s</strong>，用户在评估飞猫云时只能采信下文列明的真实归档记录。

---

## 二、核心资料与全 7 档套餐真实成本核算

<InfrastructureSnapshot brand-slug="flycat" />

上方的 <code>BrandOfferCard</code> 按固定规则提取了飞猫云 <strong>7 档在售结构化套餐</strong> 中的 3 档代表切片（最低月付星耀版 ¥25/150GB、中位月付银河版 ¥85/600GB 与年付学生版 ¥84/50GB/月）。以下完整列出 <code>data/plans.json</code> 收录的飞猫云全部 7 档价格规格、计费机制与单位成本核算：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 折算单 GB 成本 | 产品定位与适配人群评估 |
|---|---|---:|---:|---|---:|---|
| <strong>飞猫·星耀版</strong> | 月付 | ¥25 | 150GB | 每月重置 | ¥0.167 / GB | <strong>唯一推荐的首月试错入门档</strong> |
| <strong>飞猫·星环版</strong> | 月付 | ¥45 | 300GB | 每月重置 | ¥0.150 / GB | 中度日用，单价略低于星耀版 |
| <strong>飞猫·银河版</strong> | 月付 | ¥85 | 600GB | 每月重置 | <strong>¥0.142 / GB</strong> | 高流量月付，单价为常规月付最低 |
| <strong>飞猫·宇宙版</strong> | 月付 | ¥150 | 1000GB | 每月重置 | ¥0.150 / GB | 1TB 大月流量，单 GB 成本略高于银河版 |
| <strong>飞猫·定制套餐</strong> | 月付 | ¥550 | 500GB | 每月重置 | ¥1.100 / GB | 高价定制档，具体专属资源需与官方确认 |
| <strong>飞猫·学生版</strong> | 年付 | ¥84 | 50GB/月 | 每月重置 | <strong>¥0.140 / GB</strong> | 一次性付 ¥84（折合 ¥7.00/月，年总 600GB） |
| <strong>飞猫·不限时套餐</strong> | 一次性付费 | ¥680 | 1000GB | 一次性总流量 | ¥0.680 / GB | 标为限量，资金门槛 ¥680 较高，须谨慎 |

针对这组价格账本，消费者有四笔账需要提前算清：

1. <strong>同为 ¥25 月付，对比第 01 位光速云差异明显</strong>：飞猫·星耀版（¥25/150GB，¥0.167/GB）比光速云极速版（¥25/168GB，¥0.149/GB）每月少 18GB 流量，且线路类型仅标注“轻量加速（具体专线未标）”，未像光速云、微风网络、星岛梦那样明确写出 IEPL 或 IPLC 专线架构。它的核心差异化优势不在单位流量低价，而在专属免配置客户端。
2. <strong>银河版单价优于宇宙版</strong>：与光速云类似，飞猫云在月付 600GB 的银河版（¥85/月，¥0.142/GB）处达到常规月付最低单价；1000GB 的宇宙版（¥150/月）单 GB 成本反而升至 ¥0.150/GB。月均用量低于 600GB 的用户不必盲目上宇宙版。
3. <strong>¥84 学生版（年付）的低门槛与锁死代价</strong>：学生版全年总价仅 ¥84（折合 ¥7/月），总支出门槛低于光速云轻量版（¥99/年·69GB/月）、星岛梦贴心小包（¥96/年·60GB/月）与暮光年付（¥109/年·70GB/月），适合预算极其紧凑且轻度使用的学生或网页办公群体。但注意它每月仅 50GB，且一旦年付，全年只能绑定飞猫专属客户端，无法半途迁入软路由。
4. <strong>¥680 不限时套餐的高沉没成本</strong>：1000GB 一次性总流量折合 ¥0.680/GB，单价不仅高于星岛梦 ¥600/1TB（¥0.600/GB）和光速云 ¥147/247GB（¥0.595/GB），一次性掏出 ¥680 在没有晚高峰截图支撑的情况下资金风险过高，普通用户不建议直接购买。此外，飞猫云的 <code>deviceLimit</code>（同时在线设备数）、<code>trafficMultiplier</code>（流量倍率）与 <code>paymentMethods</code>（支付方式）在当前档案中均为未详列（<code>null / []</code>），需在官网面板内自行核实。

---

## 三、已核实优惠码与折扣口径说明

依据 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 的记录，飞猫云已录入的核实优惠码为 <strong><code>flycat888</code></strong>。需要如实告知的是，<code>data/plans.json</code> 中飞猫云 7 档套餐的 <code>discountEligible</code> 字段目前均为 <code>null</code>——即原始资料未明确限定 <code>flycat888</code> 是全场通用、仅限月付，还是排除特价的 ¥84 学生版与 ¥680 不限时套餐。

因此，请读者在下单结账页亲自输入 <code>flycat888</code> 并观察最终应付金额是否变化，切勿按想象假定打折比例；同时<strong>切勿轻信第三方贴吧、搜索引擎广告中流传的所谓“飞猫内部永久 5 折码”“免付费体验兑换码”</strong>等未核实失效码，以免误入虚假钓鱼页或浪费时间。

---

## 四、客户端导入边界：专属客户端登录即用，严防买错平台

客户端兼容性是飞猫云与其他主流专线机场<strong>分歧最彻底的一道硬边界</strong>。据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 明确记录：

- <strong>明确不支持第三方订阅（<code>supportsThirdPartySub: false</code>）</strong>：飞猫云采用自研专属客户端“下载登录即用”路线，<strong>明确不提供第三方通用订阅链接</strong>。在兼容性矩阵中，<code>Clash Verge Rev</code>、<code>Shadowrocket</code> 与 <code>v2rayN</code> 均被严肃标记为 <strong><code>not_supported_proprietary_only</code>（仅专属客户端，不支持第三方导入）</strong>，<code>sing-box</code> 生态标记为 <code>unknown</code>。
- <strong>适合谁 vs 不适合谁</strong>：
  - <strong>适合人群</strong>：不想折腾 YAML 规则、不懂节点协议、尤其是不想在 iPhone 上折腾非大陆区 Apple ID 购买付费 Shadowrocket 或 Stash 的纯新手（前提是先在官网确认当前 iOS/桌面端官方安装包可正常下载安装）。
  - <strong>严禁误购人群</strong>：依赖 <strong>OpenWrt 软路由（OpenClash / Nikki / HomeProxy）</strong> 全家共享网络的用户、习惯用 Clash Verge Rev / Mihomo Party 编写精细化 AI 与分流规则的进阶玩家，以及习惯把多机场订阅聚合在一个客户端内无缝切换的用户。

---

## 五、原始测试证据覆盖说明与真实局限

排除掉已被剔除的“86.5 MB/s 排版样例”后，飞猫云在机场塔站内真正入库的客观测试证据包含 <strong>1 张原始测试截图</strong> 与 <strong>5 条 2026-10-19 文字记录</strong>，其有效范围与局限如下：

1. <strong>2026-08-11 早间单日截图（<code>ev-flycat-0811</code>）</strong>：该截图由 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程）于 <strong>2026-08-11 08:52:30 CST</strong> 拍摄，测试显示协议为 <code>Shadowsocks</code>，数据状态为 <code>measured / review-required</code>。图内如实保留节点延迟、吞吐及 UDP/NAT 字段与异常样本，但因为拍摄时刻在 <strong>上午 08:52（国内宽带低负载早间非高峰窗口）</strong>，它<strong>不能用来证明飞猫云在晚上 20:00–23:00 CST 晚高峰的抗拥塞能力</strong>，也不包含 AI/流媒体解锁测试及机读 CSV/JSON 原始文件。
2. <strong>2026-10-19 五地区文字记录（<code>user_supplied</code>，非晚高峰）</strong>：<code>data/performance.json</code> 收录了飞猫云五地区非晚高峰文字参考：香港延迟 <code>21 ms</code> / 下载 <code>526 Mbps</code>、台湾 <code>41 ms</code> / <code>116 Mbps</code>、新加坡 <code>45 ms</code> / <code>413 Mbps</code>、日本 <code>54 ms</code> / <code>138 Mbps</code>、美国 <code>178 ms</code> / <code>14 Mbps</code>。同样由于原文标明非晚高峰且缺原始截图与并发环境参数，只能作为亚太/北美闲时延迟梯度的参考。
3. <strong>AI 与流媒体解锁状态</strong>：据 <code>data/availability.json</code>，飞猫云对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均属于品牌资料自述支持（<code>vendor_reported</code>），Gemini 标注为视节点而定（<code>conditional</code>），站内暂无独立逐节点解锁实拍图验证。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

在通过本页链接注册飞猫云之前，请按以下三步逐项核验，避免因专属客户端限制或早间证据误差造成消费损失：

1. <strong>第一步：月付试水（先确认专属客户端能否安装并首月选 ¥25 星耀版）</strong>
   注册飞猫云账号后，<strong>先不要付费</strong>，先进入官网下载中心核实你主力使用的设备（Windows / macOS / Android / iOS）对应的专属客户端安装包当前是否可正常下载、签名是否有效、登录流程是否顺畅。确认软件可装后再选择最低月付档 <strong>飞猫·星耀版（¥25/月·150GB）</strong> 试水，并在结算界面输入优惠码 <code>flycat888</code> 核对实际金额；切勿跳过月付直接购买 ¥84 年付学生版或 ¥680 不限时包。
2. <strong>第二步：节点核验（晚高峰实际使用＋专属端分流与解锁验证）</strong>
   由于 8/11 截图拍于上午 08:52、10/19 记录亦为非晚高峰，买下星耀版后必须在本地宽带的 <strong>20:00–23:00 CST 晚高峰时段</strong> 实地测试客户端内各区域（亚太、欧美）节点的网页起播速度与断流情况；同时核实专属客户端内的设备数量限制、国内网站直连分流是否正常（避免国内网盘或系统更新偷跑 50GB/150GB 流量），并实测你刚需的 ChatGPT / Gemini / Netflix 是否稳定可用。
3. <strong>第三步：备用容灾（评估“锁定专属端”的长期迁移成本）</strong>
   使用专属客户端虽然省心，但也意味着无法使用第三方开源客户端的底层调优工具，且一旦飞猫云某天维护停摆，你的客户端内无法直接挂载别家订阅无缝切换。因此即使测试满意准备长期续费或升级，也建议在手机或电脑上保留一款开源第三方客户端（如 Clash Verge Rev、Karing 或 Shadowrocket）配合低门槛备用订阅，并结合 [飞猫云独立深度评测](/reviews/flycat/) 与 [飞猫云完整档案](/brands/flycat/) 做好双通道容灾。

<FaqAccordion :items="[
  { q: '飞猫云支持把订阅链接导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '不支持。据品牌档案与兼容性矩阵明确记载，飞猫云采用自研专属客户端“下载登录即用”，不提供第三方通用订阅链接（supportsThirdPartySub 为 false）。因此无法直接导入 Clash Verge Rev、Shadowrocket、v2rayN 或 OpenClash/Nikki 软路由，有自定义分流与软路由刚需的用户切勿误购。' },
  { q: '网上流传的“飞猫云 2026.6.1 晚高峰 86.5 MB/s”是真实测速成绩吗？', a: '不是。该数字出自早期《机场品牌图表样式.txt》中的暗色卡片排版设计样例（design_reference_only），没有任何对应的原始截图、哈希校验或测试后端记录，已在机场塔全站数据清洗时从证据链彻底剔除。飞猫云真正入库的截图仅有 2026-08-11 08:52:30 CST 早间快照。' },
  { q: '飞猫云 84 元学生版年付性价比如何？新手能直接买年付吗？', a: '飞猫·学生版实付 ¥84/年、每月重置 50GB（折合 ¥7/月、¥0.140/GB），在百元内年付档中起步总价很低；但年付属于一次性锁定支出，且飞猫云无晚高峰与 AI 逐节点解锁实测截图。初次使用强烈建议先花 ¥25 买一个月飞猫·星耀版（150GB），确认专属客户端安装、本地晚高峰速率与日常需求后再决定是否转年付。' },
  { q: '优惠码 flycat888 对学生版（¥84/年）和不限时套餐（¥680）都有效吗？', a: '站内档案仅收录了优惠码 flycat888，全部 7 档套餐的 discountEligible 字段目前均为 null（适用范围未在原始表中写明）。请在飞猫云官方结账页面输入 flycat888 查看是否实际减免，切勿轻信外部站点流传的过期优惠码或非官方充值渠道。' },
  { q: '如果购买飞猫云后专属客户端无法安装或发生掉单，@XXFF555333 能帮忙退款或补发吗？', a: '不能。机场塔及 Telegram 账号 @XXFF555333 非飞猫云官方客服，无法访问飞猫云后台、不提供任何退款担保或长期运营保证。有关客户端下载包更新、支付掉单与售后问题，必须直接联系飞猫云官网官方支持。' }
]" />
