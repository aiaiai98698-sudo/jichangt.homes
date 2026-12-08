---
title: 编辑原则与事实核查标准｜机场塔 JichangT
shortTitle: 编辑原则
description: 公开机场塔 JichangT 编辑部的内容核查规范、四层数据状态分级体系（verified/review-required/unknown）、禁止绝对化营销词原则及错漏更正渠道说明。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: Article
faqs:
  - q: 机场塔如何区分“真实测速截图”“用户提供记录”和“厂商自述”？
    a: 全站所有字段和证据在 data/index.ts 中均绑定了明确的数据状态标签：具备完整工具链信息与原始截图的 Batch 1（8/11 16 张）和 Batch 2（7/18-19 3 张）标注为 measured；光速云 5 张无图内打印时间戳的 MiaoKo 截图、2026-10-19 非晚高峰 85 条文字表及清单档案标注为 user_supplied；官网标价与标称带宽标注为 vendor_reported；客户端仓库核查标注为 third_party；4 家历史老旧档案标注为 historical。
  - q: 为什么参考资料里的《机场品牌图表样式.txt》以及飞猫云旧图表样式不能当成实测数据？
    a: 在 data/source-registry.json 溯源审查中，《机场品牌图表样式.txt》（src-chart-spec-2026-08-11）被明确归类为 design_reference_only（仅用于设计排版参考）。其中包含的飞猫云等图表样式数值属于界面展示占位，并非真实节点运行记录，因此编辑原则明令禁止将其录入实测或性能对比库。
  - q: 为什么机场塔对可信云 8/11 截图和光速云 MiaoKo 截图都标注了 review-required？
    a: 证据核查不看品牌商业顺位而只看客观凭证完整度。可信云 8/11 截图底部只可见 15:32:35 时分秒、缺少完整年月日，日期系按压缩包批次推算；光速云 5 张 MiaoKo 截图只有文件修改时间 2026-08-19 而图内未打印时间戳。依据编辑原则，凡存在时间推算或缺失打印时间戳的证据，必须显式标注 review-required，且严禁将无时间戳图片推定为晚高峰表现。
  - q: 遇到不同时期资料价格或优惠码相互冲突（例如微风网络、隐形人、U1S1、灵猫网络）时如何仲裁？
    a: 编辑部严格禁止静默覆盖或擅自挑一个顺眼的数字。所有发现的版本冲突必须全量写入 data/risk-events.json 冲突台账（如 evt-005 至 evt-008），同时保留现行详表与历史旧摘要，标明 documented_conflict 或 pending_verification 状态，待进一步核验后再记录修正历史。
  - q: 机场塔如何防止页面通过脚本每天“自动刷新日期”？
    a: 站方将日期真实性列为编辑红线：publishedAt、updatedAt 与 verifiedAt 必须对应真实的建档或人工复核事件，绝不使用自动化脚本在每次构建时批量改写为当天日期。任何后续修订均须先登记至 data/editorial-updates.json 或 data/risk-events.json，再精准刷新受影响页面的日期。
---

# 机场塔编辑原则与内容生产准则

> <strong>编辑总纲（Answer-First）</strong>：机场塔（<code>jichangt.homes</code>）坚持<strong>“无来源不采信、无边界不下结论、无证据不排榜”</strong>的内容生产铁律。所有品牌档案、价格数据、性能截图与客户端评测均受五级数据状态分类、缺失字段零脑补规则、禁用绝对化营销词红线以及五道自动化构建审计脚本的刚性约束。商业合作顺位与内容编辑判断之间保持制度级隔离。

---

## 一、五级数据来源分级与八大原始信息源边界

在中文网络评测中，最容易误导读者的做法是把“商家宣传页写的 2.5Gbps”和“实验室测速抓到的实时吞吐”混在同一个表格里展示。为此，机场塔在底层数据结构中强制区分五类数据来源状态，并对建站全部 8 个原始信息源实施溯源隔离（<code>data/source-registry.json</code>）：

| 数据状态 / 来源分类 | 站内真实覆盖资产 | 编辑采信原则与禁止越界条款 |
|---|---|---|
| <strong><code>measured</code>（实测截图档案）</strong> | Batch 1（<code>batch-2026-08-11</code>，16 张 PNG，归档包 SHA-256 校验）与 Batch 2（<code>batch-2026-07-18-19</code>，3 张补充图：微风网络 18:38、无忧链接 21:40/21:47）。 | 必须保留原始分辨率与字节校验；图内无晚高峰 <code>20:00–23:00 CST</code> 水印者不得称作晚高峰；可信云缺完整年月日须持续保留 <code>review-required</code>。 |
| <strong><code>user_supplied</code>（用户提供与无时间戳图）</strong> | Batch 3（光速云 5 张 MiaoKo 图，仅有文件时间 <code>2026-08-19</code> 无图内时间戳）、Batch 4（<code>2026-10-19</code> 非晚高峰 85 条文字记录）及品牌基础清单。 | 无图内时间戳的截图<strong>严禁推定为晚高峰实测</strong>；10/19 文字记录无原图和环境参数，<strong>严禁用于生成跨品牌速度榜单</strong>。 |
| <strong><code>vendor_reported</code>（品牌公开资料）</strong> | 各品牌在售标价、宣称线路类型（IEPL/IPLC/BGP）、标称带宽（如单节点 2.5Gbps、2000Mbps 或不限速）、设备限制与协议说明。 | 仅作为服务商单方面披露信息呈现，未见独立截图前不认定为实测；“不限时/永久套餐”仅解释流量不清零，不构成永久运行承诺。 |
| <strong><code>third_party</code>（开源与商店核查）</strong> | 6 大平台 24 款第三方客户端的 GitHub 官方仓库、开源许可证（GPL-3.0 / AGPL-3.0）及 Apple App Store 官方商店核验信息。 | 必须核对真实仓库归属与近期维护状态，如实标注 <code>watch_maintenance</code> 或 <code>limited_maintenance</code> 提示，绝不推荐来源不明下载站。 |
| <strong><code>historical</code> / <code>design_reference_only</code></strong> | 4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点）、100 条历史价格，以及《机场品牌图表样式.txt》（飞猫云旧图表样式）与《内容矩阵.txt》。 | <code>historical</code> 品牌彻底隔离出当前在售榜；<strong>《机场品牌图表样式.txt》仅作设计样式参考，其中飞猫云旧图表样式严禁充当实测数据</strong>。 |

---

## 二、缺失字段“零脑补”与异常样本“全保留”铁律

当原始资料存在空白、遮挡或版本冲突时，编辑部执行比“补充行业均值”严厉得多的处理规范：

1. <strong>结构化字段宁缺毋滥</strong>：全站 33 家品牌中，大佬云、极连云、速界、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云 11 家目前仅收录单条入门参考价格，故明确标注 <code>hasFullPlanTable: false</code>，绝不编造其余周期价目表；浪网入门档流量在原图被遮挡，严格记为 <code>null</code>；快狸年付 30GB 未写明重置周期，严格记为 <code>unknown</code>；隐形人 10/19 五地区文字表全部缺失，5 条记录均保持 <code>null</code>。
2. <strong>订阅兼容不搞默认推断</strong>：对于暮光加速、微风网络、星岛梦、U1S1、唯兔云、二猫云、无忧链接、一翻云等未明确写清第三方订阅开放情况的品牌，<code>supportsThirdPartySub</code> 保持 <code>null</code>，并在兼容性矩阵与工具中提示“未知，不可默认归入 Clash 兼容”；快狸则精确注明“仅限一次性订阅支持 Clash 与 Shadowrocket”。
3. <strong>异常节点样本绝不剔除</strong>：所有测速原图中出现的 <code>0.00 B/s</code>（微风网络台湾 02）、<code>8.00 KB</code>（微风日本 05）、<code>17.59 KB/s</code>（无忧链接 SIN-02）、<code>1.60 KB/s</code>（光速云美国 02）、<code>请求失败</code>（光速云电信-英国 01/02）以及 <code>送中(CN)</code> / <code>仅 APP(HK)</code> 记录全部原样保留并写入摘要与评测正文，绝不为了截图美观而裁剪或人为拉高均值。
4. <strong>数值单位与口径原样忠实呈现</strong>：MiaoKo 原图标注的“MB”数值与“MB/s”摘要按原始记录呈现，不擅自做单位反推篡改；严格区分 <code>monthly_reset</code>（107 条）、<code>total_one_time</code>（30 条）、<code>annual_total</code>（2 条，如小明 Cloud 365 天 20 元 600G 与 40 元 2000G）与 <code>unknown</code>（1 条），防止读者落入“分母陷阱”。

---

## 三、冲突台账仲裁机制与禁止绝对化营销红线

在多批次资料核对过程中，一旦发现同一品牌在新旧记录中出现价格、流量或优惠码分歧，编辑部严禁悄悄删掉旧数据，而必须登记进公开的 <code>data/risk-events.json</code> 台账（当前共 10 条审计记录 <code>evt-001</code> 至 <code>evt-010</code>）：

- <strong>价格与套餐口径冲突并存</strong>：例如微风网络详表 137 元/年（100GB/月）与 27 元/月（200GB）和旧摘要 7 元/月（50GB）并存（<code>evt-005</code>）；隐形人 144GB 月付详表与 100GB 旧摘要及双优惠码候选 <code>yxr888</code> / <code>moon80</code> 并存（<code>evt-006</code>）；U1S1 旧文提及 1000GB 一次性包但详表缺失故暂不列入在售（<code>evt-007</code>）；灵猫网络 25 元/150GB 与旧摘要 19 元及双码 <code>lmao888</code> / <code>lingmao</code> 并存（<code>evt-008</code>）。
- <strong>审计纠错留痕透明公开</strong>：例如在核验快狸注册入口时发现原文存在重复 <code>https://</code> 前缀，编辑部在保持推广码 <code>AiqyM8oG</code> 完全不变的前提下修正格式并记录为 <code>evt-010</code>（<code>resolved_in_audit</code>）。
- <strong>绝对化营销禁用红线</strong>：全站内容与代码校验脚本（<code>scripts/audit-content.mjs</code> 与 <code>scripts/audit-seo.mjs</code>）明确<strong>严禁</strong>在非否定语境下出现“全网最快机场”“99.9%在线率”“绝对不跑路”“实时在线人数”等无法被验证的绝对化词句，同时<strong>禁止</strong>在结构化数据中使用主观五星评分（<code>AggregateRating</code>）。

---

## 四、时间戳真实性与五步纠错审核闭环

机场塔承诺<strong>绝不通过自动化脚本每天刷新全站日期制造虚假新鲜度</strong>。页面顶部的 <code>publishedAt</code>、<code>updatedAt</code> 与 <code>verifiedAt</code> 仅在底层结构化数据或文章事实经过真实人工修订后才会同步更新，并受站内五步纠错闭环严格管辖：

1. <strong>受理反馈</strong>：读者或品牌方通过 [联系与纠错通道](/contact/)（Telegram <code>@XXFF555333</code>，非任何品牌官方客服）提交变更线索或勘误材料。
2. <strong>原件核验</strong>：编辑部要求核对官网公开价目表截图、带完整时间戳的原始测速图、或 GitHub/App Store 官方页面公告，不轻信无凭证的口头消息。
3. <strong>结构化入库</strong>：核实无误后同步更新 <code>data/*.json</code>，并在 <code>data/risk-events.json</code> 与 <code>data/editorial-updates.json</code> 写明变更摘要与审计状态。
4. <strong>五道自动化审计复检</strong>：构建前依次执行数据外键一致校验（<code>audit-data</code>）、证据原图与 SHA-256 哈希校验（<code>audit-evidence</code>）、CJK 字数与红线词校验（<code>audit-content</code>）、静态产物零断链与防目录泄漏校验（<code>audit-links</code>）及 SEO 与裸露星号渲染校验（<code>audit-seo</code>）。
5. <strong>精准刷新与发布</strong>：仅刷新实际发生修订的页面时间戳，并在 [更新记录](/changelog/) 留下版本留痕。

延伸阅读：[评测方法论中心](/methodology/) · [性能测试与晚高峰规范](/methodology/performance/) · [商业推广利益披露](/disclosure/) · [联系与纠错通道](/contact/)

<FaqAccordion :items="[
  { q: '机场塔如何区分“真实测速截图”“用户提供记录”和“厂商自述”？', a: '全站所有字段和证据在 data/index.ts 中均绑定了明确的数据状态标签：具备完整工具链信息与原始截图的 Batch 1（8/11 16 张）和 Batch 2（7/18-19 3 张）标注为 measured；光速云 5 张无图内打印时间戳的 MiaoKo 截图、2026-10-19 非晚高峰 85 条文字表及清单档案标注为 user_supplied；官网标价与标称带宽标注为 vendor_reported；客户端仓库核查标注为 third_party；4 家历史老旧档案标注为 historical。' },
  { q: '为什么参考资料里的《机场品牌图表样式.txt》以及飞猫云旧图表样式不能当成实测数据？', a: '在 data/source-registry.json 溯源审查中，《机场品牌图表样式.txt》（src-chart-spec-2026-08-11）被明确归类为 design_reference_only（仅用于设计排版参考）。其中包含的飞猫云等图表样式数值属于界面展示占位，并非真实节点运行记录，因此编辑原则明令禁止将其录入实测或性能对比库。' },
  { q: '为什么机场塔对可信云 8/11 截图和光速云 MiaoKo 截图都标注了 review-required？', a: '证据核查不看品牌商业顺位而只看客观凭证完整度。可信云 8/11 截图底部只可见 15:32:35 时分秒、缺少完整年月日，日期系按压缩包批次推算；光速云 5 张 MiaoKo 截图只有文件修改时间 2026-08-19 而图内未打印时间戳。依据编辑原则，凡存在时间推算或缺失打印时间戳的证据，必须显式标注 review-required，且严禁将无时间戳图片推定为晚高峰表现。' },
  { q: '遇到不同时期资料价格或优惠码相互冲突（例如微风网络、隐形人、U1S1、灵猫网络）时如何仲裁？', a: '编辑部严格禁止静默覆盖或擅自挑一个顺眼的数字。所有发现的版本冲突必须全量写入 data/risk-events.json 冲突台账（如 evt-005 至 evt-008），同时保留现行详表与历史旧摘要，标明 documented_conflict 或 pending_verification 状态，待进一步核验后再记录修正历史。' },
  { q: '机场塔如何防止页面通过脚本每天“自动刷新日期”？', a: '站方将日期真实性列为编辑红线：publishedAt、updatedAt 与 verifiedAt 必须对应真实的建档或人工复核事件，绝不使用自动化脚本在每次构建时批量改写为当天日期。任何后续修订均须先登记至 data/editorial-updates.json 或 data/risk-events.json，再精准刷新受影响页面的日期。' }
]" />
