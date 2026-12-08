---
title: 闪电鼠深度评测：¥5.6/月折算低预算档与商业第5位同源参数审计｜机场塔
shortTitle: 闪电鼠评测
description: 独立评测非顶部在档品牌闪电鼠（Shandianshu）：剖析 2024 年 ¥5.6/月（60GB）年付折算账本、季付及以上 7 折与优惠码 sd88 核验边界、与商业第 5 位大佬云高度重合的参数对比，以及缺表缺图状态下的试错方案。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 闪电鼠“折合约 ¥5.6/月（60GB）”可以直接按月花 5.6 元买单月吗？
    a: 不可以。根据机场塔 data/plans.json 收录口径，¥5.6/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，并非单月零售价。按 12 个月估算年度理论总额约为 ¥67.2，对应每月重置 60GB（每百 GB 约 ¥9.33）。由于当前缺失完整多档套餐价格表（hasFullPlanTable 为 false），后台是否存在短期月付试错档以及最终实际扣款额，必须注册登录后查看结算页面。
  - q: 闪电鼠和大佬云（商业第 5 位）参数几乎一样，是不是同一家机场？
    a: 在目前已知的档案文本中，两者确实呈现高度镜像重合——同为 2024 年运营资料、同为年付折合约 ¥5.6/月（60GB/月）、同为 IEPL 专线、VLESS 协议、自研＋第三方双端支持及季付及以上 7 折。但在注册入口域名与优惠码上两者互相独立（大佬云为 dly888，闪电鼠为 sd88）。因为缺乏底层机房 ASN 与工商实体对照，机场塔既不会臆测它们归属同一运营团队，也不会用其中一家的信息代填另一家。
  - q: 闪电鼠在资料里写明了 VLESS 协议和第三方订阅，能用 Clash Verge Rev 和 Shadowrocket 吗？
    a: 具备理论支持前提。在 compatibility.json 数据库中，闪电鼠在自研客户端标为 supported，在 Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系客户端标为 conditional_sub_format。只要您使用支持 VLESS 现代参数的 Mihomo 或 Xray 内核最新版，通常可以顺利导入订阅，但仍建议在购入前核查后台是否设有多设备连接数上限。
  - q: 闪电鼠为什么没有任何 8/11 测速截图或 10/19 地区速率记录？
    a: 在原始测试资料包（2026-08-11 16 机场压缩包、2026-07-18/19 补充测试、2026-10-19 五地区文字表）中均未收录闪电鼠。遵循机场塔“缺省字段绝不脑补”的铁律，站内将闪电鼠的测速状态与 9 项 AI/流媒体可用性均如实标记为 not_tested，等待后续补充真实测试依据。
  - q: 优惠码 sd88 和“季付及以上 7 折”在闪电鼠后台可以同时叠加吗？
    a: 目前原始资料仅记录了季付及以上 7 折与优惠码 sd88 两项优惠线索，并未说明两者究竟是互斥关系（比如 5.6 元已经算进了 7 折后的折合价），还是可以在 7 折基础上再用 sd88 叠加减免。用户在正式付款前，务必先在购物车输入 sd88 预览最终应付款再作判断。
---

# 闪电鼠（Shandianshu）独立评测：¥5.6/月折算低预算档（缺完整表与实测图）

> <strong>评测核心（Answer-First）</strong>：<strong>闪电鼠（Shandianshu）</strong>收录于机场塔（<code>jichangt.homes</code>）全库档案第 25 号（<strong>非顶部 13 家商业榜但在档</strong>），原始资料记载自 2024 年起运营，核心定位为<strong>年付折合约 ¥5.6/月（60GB/月）</strong>的极低预算入门级产品，标明 <strong>IEPL 专线</strong>、<strong>VLESS 协议</strong>、<strong>自研客户端＋第三方订阅双支持</strong>，并记录有“季付及以上 7 折”及优惠码 <code>sd88</code>。把闪电鼠放在全站 33 家档案里横比，最突出的特征是它与商业第 05 位的[大佬云](/reviews/dalaoyun/)在公开规格上高度重合，但同样面临<strong>缺失完整多档套餐价目表（<code>hasFullPlanTable: false</code>）、无任何 8/11 测速截图与 10/19 文字表、且 9 项 AI 与流媒体解锁均处于 <code>not_tested</code> 状态</strong>。如果您考虑用其作超低预算备用通道，务必先执行“零付款查后台价格表＋确认短周期试错档”的自保步骤。

<InfrastructureSnapshot brand-slug="shandianshu" />

---

## 一、全站坐标定位：从 25 号在档库看懂闪电鼠的已知与未知

在机场塔的分类标准中，第 01–13 位是透明公开的商业推广顺位，而第 14–30 位（如小明 Cloud、无忧链接、SOGO云、闪电鼠、梯子云等）则属于<strong>完整在档库（非顶部 13 家商业序列）</strong>。必须明确：不在前 13 名商业榜单内，并不意味着闪电鼠的线路一定逊于商业榜品牌；反之，它与商业第 05 位大佬云之间客观上站在完全相同的技术实证起跑线上。

以下是依据 <code>data/brands.json</code>、<code>data/plans.json</code>、<code>data/compatibility.json</code> 与 <code>data/availability.json</code> 还原的闪电鼠完整档案审计清单：

| 核查项目 | 当前数据库记录值 | 数据状态 | 消费决策含义 |
|---|---|---|---|
| <strong>站内归档序号与序列</strong> | 总库第 25 号（非顶部商业榜） | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>） |
| <strong>运营起始年份</strong> | 2024 年 | <code>vendor_reported</code> | 较新运营记录，缺跨年多轮大样本回溯 |
| <strong>标称线路与协议</strong> | IEPL 专线 / VLESS | <code>vendor_reported</code> | 协议标明清晰（优于未写明协议的榴莲云） |
| <strong>客户端与订阅政策</strong> | 自研客户端 ＋ 第三方订阅 | <code>vendor_reported</code> | 具备 Clash / Shadowrocket / v2rayN 兼容前提 |
| <strong>入门参考与计费口径</strong> | 年付折算约 ¥5.6/月（60GB/月） | <code>entry_reference_only</code> | <strong>每百 GB 折合 ¥9.33</strong>，缺完整月/季/高流量表 |
| <strong>折扣与优惠码</strong> | 季付及以上 7 折 / 优惠码 <code>sd88</code> | <code>user_supplied</code> | 折扣叠加规则待后台购物车实核 |
| <strong>设备数、倍率与地区数</strong> | 均未披露（<code>null</code> / <code>[]</code>） | <code>unknown</code> | 未知多设备限制与是否存在 2x 倍率节点 |
| <strong>测速图与解锁矩阵</strong> | 无 8/11 图、无 10/19 表、9 项全未测 | <code>not_tested</code> | 无客观速率基线与 AI/流媒体解锁验证 |

---

## 二、¥5.6/月（60GB）低预算账本与单位成本边界

对于关注“每百 GB 成本压进 10 元以内”的价格敏感型用户而言，闪电鼠的参考标价乍看十分诱人，但财务审计必须把“折算月价”还原回“实际现金支出”与“净可用流量”两本账：

1. <strong>年度预付金额与每百 GB 单位成本推演</strong>：
   - <strong>参考标价口径</strong>：¥5.6/月（<code>yearly_monthly_equiv_ref</code>），每月重置 60GB。
   - <strong>算术年度总额</strong>：`¥5.6 × 12 = ¥67.2 / 年`（全年理论总配额 720GB），折合 <strong>¥0.093 / GB</strong>，即 <strong>¥9.33 / 百GB</strong>。
   - <strong>折扣口径的两种可能</strong>：由于资料同时记载了“季付及以上 7 折”与优惠码 <code>sd88</code>，存在两种常见计费结构——要么官网年付标价即为约 ¥67–¥68/年（或原价 ¥96/年叠加 7 折正好等于 ¥67.2/年），要么在年付基础上还可叠加 <code>sd88</code>。由于缺失完整价目表，实际结账扣款以注册进入面板的实时价格为准。
2. <strong>60GB 配额的风险放大器：未知的流量倍率（<code>trafficMultiplier</code>）</strong>：
   60GB/月（日均约 2GB）用来应付文档检索、邮件同步、文本类 AI 交互通常绰绰有余，但一旦用来观看 4K 流媒体或后台同步大文件，额度很容易在月中见底。更需要注意的是，闪电鼠的 <code>trafficMultiplier</code> 为 <code>null</code>（未公开声明全节点 `1x`）。如果某些专线节点在后台配置了 <code>2x</code> 倍率，那么您每月实际可用净流量会立即缩水为 <strong>30GB</strong>（实际每百 GB 成本翻倍至 <strong>¥18.67</strong>）。
3. <strong>与同阵营低预算品牌的横比差异</strong>：
   在站内五家“5.6 元低预算镜像集群”（[5.6 元五品牌专题页](/compare/budget-56-tier-comparison/)）中，闪电鼠、大佬云、云界线、环球梯四家的技术文本完全一致（均明文标注 <code>IEPL + VLESS + 双端支持 + 季付7折</code>），仅[榴莲云](/reviews/liulianyun/)缺少 <code>VLESS</code> 协议声明。此外，在 2025 年档里还有[梯子云](/reviews/tiziyun/)（年付折合约 ¥7.4/月 60GB，约 ¥12.33/百GB）与[神行加速](/reviews/shenxing/)（年付折合约 ¥14/月 120GB，约 ¥11.67/百GB）填补不同流量需求梯度。

---

## 三、技术架构与客户端兼容性推演

<NetworkPathObservatory title="闪电鼠标称 IEPL 专线与 VLESS 理论路径" route-kind="IEPL" upstream-note="未提供地区清单与 ASN 数据，跨省延迟与落地风控需个人实测" />

与某些强行锁定自家封闭客户端的品牌不同，闪电鼠在公开档案中明确支持<strong>自研客户端＋第三方订阅导入</strong>，并且指明了底层传输协议包含 <strong>VLESS</strong>。这带来了两项实务便利：
- <strong>主流桌面与移动端均可自由选端</strong>：在 <code>data/compatibility.json</code> 中，除了自研桌面/移动端（适合不想折腾的新手），第三方工具如 Windows/macOS 上的 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[v2rayN](/clients/v2rayn/) 以及 iOS 端的 [Shadowrocket](/clients/shadowrocket/) 均处于 <code>vendor_reported_supported</code> 状态；使用 [Hiddify](/clients/hiddify/) 或 [sing-box](/clients/sing-box/) 系列客户端时则标记为 <code>conditional_sub_format</code>（取决于面板是否直接提供 sing-box 格式或通用 base64/clash 订阅转换）。
- <strong>为什么 VLESS 协议更依赖新版内核？</strong>：VLESS 本身在客户端与服务端之间降低了传统双重加解密的计算负载，但实际部署时常搭配 Reality、XTLS-Vision 或 WebSocket+TLS 等传输层参数。若从网络上下载了多年前停止维护的老旧代理软件，可能无法识别订阅中的 VLESS 参数；请务必从 GitHub 官方 Release 获取最新 Mihomo 或 Xray 内核客户端。

---

## 四、性能与解锁证据现状：缺测情况下的自保验证清单

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

<ServiceAvailabilityMatrix brand-slug="shandianshu" />

上面这张全部显示为 <code>not_tested</code> 的矩阵，体现的是机场塔对客观证据的敬畏。正如我们在[为什么专线依然可能卡顿](/academy/why-dedicated-line-still-unstable/)中反复提醒读者的：标称 IEPL 专线只能说明跨境中间段理论上绕开了公网国际出口拥塞，但国内入口带宽是否超售、三网跨省路由是否绕路、海外落地 IP 是否被 ChatGPT/Netflix/YouTube 标记送中，必须亲手实测才能下结论。

在决定为闪电鼠掏钱之前，建议按以下<strong>四步试错顺序</strong>操作：
1. <strong>注册查看真实套餐结构</strong>：点击下方直达链接进入后台，确认除了年付档之外，是否存在 <strong>15–20 元的短期月付或按月试用包</strong>；同时输入优惠码 <code>sd88</code> 测试最终折后金额。
2. <strong>警惕“无短期试错档却强绑年付”</strong>：如果后台强制只能一次买一整年、且您不愿承担“无 8/11 截图盲买近百元”的风险，强烈建议先看看具备 <code>2026-08-11</code> 实测截图且确认可单月购入的[极连云](/reviews/jilianyun/)（¥18/月 100GB，22:46 晚高峰图）、[光年梯](/reviews/guangnianti/)（¥18/月 110GB，14:38 图）或[光速云](/reviews/guangsuyun/)（¥25/月 168GB 或 ¥99/年 69GB/月）。
3. <strong>本地晚高峰 3 晚实测</strong>：若购入最小周期，在工作日与周末的 <code>20:00–23:00 CST</code> 于当地电信/联通/移动宽带下连续测 4K 缓冲稳定性，并核对后台已用流量扣减与客户端实际统计是否呈 <code>1.0x</code> 比例。
4. <strong>逐项测试刚需应用</strong>：不要拿“能打开 Google 搜索”代替 AI 或流媒体验收，务必亲自测试您的常用 ChatGPT/Claude/Gemini 账号与地区节点风控状态。

---

## 五、完整档案与对照工具

- [查看 闪电鼠 完整结构化档案与套餐明细表](/brands/shandianshu/)
- [查看 5.6 元低预算五品牌专题横向对照](/compare/budget-56-tier-comparison/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="闪电鼠"
  brand-slug="shandianshu"
  register-url="https://qwerty.shandianshuaff.com/#/?code=rUE75iYh"
  :coupons="['sd88']"
  review-url="/reviews/shandianshu/"
  note=""
/>

<FaqAccordion :items="[
  { q: '闪电鼠“折合约 ¥5.6/月（60GB）”可以直接按月花 5.6 元买单月吗？', a: '不可以。根据机场塔 data/plans.json 收录口径，¥5.6/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，并非单月零售价。按 12 个月估算年度理论总额约为 ¥67.2，对应每月重置 60GB（每百 GB 约 ¥9.33）。由于当前缺失完整多档套餐价格表（hasFullPlanTable 为 false），后台是否存在短期月付试错档以及最终实际扣款额，必须注册登录后查看结算页面。' },
  { q: '闪电鼠和大佬云（商业第 5 位）参数几乎一样，是不是同一家机场？', a: '在目前已知的档案文本中，两者确实呈现高度镜像重合——同为 2024 年运营资料、同为年付折合约 ¥5.6/月（60GB/月）、同为 IEPL 专线、VLESS 协议、自研＋第三方双端支持及季付及以上 7 折。但在注册入口域名与优惠码上两者互相独立（大佬云为 dly888，闪电鼠为 sd88）。因为缺乏底层机房 ASN 与工商实体对照，机场塔既不会臆测它们归属同一运营团队，也不会用其中一家的信息代填另一家。' },
  { q: '闪电鼠在资料里写明了 VLESS 协议和第三方订阅，能用 Clash Verge Rev 和 Shadowrocket 吗？', a: '具备理论支持前提。在 compatibility.json 数据库中，闪电鼠在自研客户端标为 supported，在 Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系客户端标为 conditional_sub_format。只要您使用支持 VLESS 现代参数的 Mihomo 或 Xray 内核最新版，通常可以顺利导入订阅，但仍建议在购入前核查后台是否设有多设备连接数上限。' },
  { q: '闪电鼠为什么没有任何 8/11 测速截图或 10/19 地区速率记录？', a: '在原始测试资料包（2026-08-11 16 机场压缩包、2026-07-18/19 补充测试、2026-10-19 五地区文字表）中均未收录闪电鼠。遵循机场塔“缺省字段绝不脑补”的铁律，站内将闪电鼠的测速状态与 9 项 AI/流媒体可用性均如实标记为 not_tested，等待后续补充真实测试依据。' },
  { q: '优惠码 sd88 和“季付及以上 7 折”在闪电鼠后台可以同时叠加吗？', a: '目前原始资料仅记录了季付及以上 7 折与优惠码 sd88 两项优惠线索，并未说明两者究竟是互斥关系（比如 5.6 元已经算进了 7 折后的折合价），还是可以在 7 折基础上再用 sd88 叠加减免。用户在正式付款前，务必先在购物车输入 sd88 预览最终应付款再作判断。' }
]" />
