---
title: 机场塔评测方法论：数据分级、核实流程与可信度中心｜机场塔
shortTitle: 评测方法论
description: 全面披露机场塔（JichangT）的五级数据状态定义、冲突台账仲裁规则、缺失字段零脑补铁律、商业利益防火墙、自动化审计门禁与纠错闭环机制。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 机场塔既然接受光速云等 13 家品牌的推广佣金，如何保证评测和工具的可信度不被商业利益绑架？
    a: 机场塔在系统架构层面建立了四重物理隔离防火墙：第一，商业序列（01 光速云至 13 快狸）仅限于「机场转达」与固定商业卡位，全站推广外链强制附带 rel="nofollow sponsored noopener" 与佣金披露；第二，客观价格排行与 10 大交互工具只读结构化数值计算，不引入商业权重；第三，光速云自身的 MiaoKo 截图依然原样保留香港仅 APP(HK)、新加坡/台湾 YouTube 送中(CN) 与美国 02 1.60KB 等失败记录；第四，不接入主观评分或虚假五星评分 Schema。
  - q: 为什么在机场塔的评测和品牌档案里，大量出现 null、unknown 或“待核实”，而不是把表格填得整整齐齐？
    a: 这是机场塔“缺失字段处理铁律（Zero Fabrication）”的直接体现。例如浪网入门档流量在原截图中被遮挡缺失，系统就如实记为 null；快狸年付 30GB 未注明重置周期，就记为 unknown；暮光加速、微风网络等未写明第三方订阅政策的，均保持 null 不默认支持 Clash。用猜测或“行业惯例”替空白字段填值，本质上是对读者的信息欺诈。
  - q: 当同一家品牌在新旧资料里出现价格或流量冲突（比如微风网络、隐形人、灵猫网络）时，机场塔怎么处理？
    a: 编辑部严禁静默覆盖历史数字或只挑好看的那一版保留。所有发现的口径不一致都必须写入 data/risk-events.json 冲突台账：例如微风网络保留 137 元/年（100GB/月）与旧摘要 7 元/月（50GB）的差异记录（documented_conflict）；隐形人同时保留 144GB 与旧摘要 100GB/月及双优惠码候选（pending_verification）；U1S1 旧文提及但现行完整表缺失的 1000GB 一次性包暂不列入在售列表。
  - q: 为什么参考资料里的《机场品牌图表样式.txt》没有作为测速数据录入数据库？
    a: 因为在 source-registry.json 溯源审计中，《机场品牌图表样式.txt》被明确判定为 design_reference_only（仅用于图表样式参考），里面展示的数字属于排版占位样例，并非真实节点测速。机场塔已将其涉及飞猫云等品牌的样式样例数据彻底剔除出计算库与证据库，仅保留可验证的原图与客观文字记录。
  - q: 如果读者或品牌方发现某项套餐价格、优惠码或兼容状态已经过期，纠错更新后会同步刷新全站日期吗？
    a: 不会无差别全站刷日期。机场塔拒绝通过构建脚本每天自动把 updatedAt 改写成当天日期来制造“虚假新鲜度”。只有当特定品牌页面的核验事实发生真实变更时，编辑部才会修改对应记录与 risk-events.json / editorial-updates.json 台账，并仅刷新受影响页面的 updatedAt 与 verifiedAt 时间戳。
---

# 机场塔评测方法论与可信度中心

> <strong>方法总纲（Answer-First）</strong>：机场塔（<code>jichangt.homes</code>，Signal Tower 架构）只承认<strong>“可追溯来源、可核验边界的事实”</strong>，绝不用商家文案替代实测，绝不用单日或非晚高峰测速替代长期连续监控，也绝不为了页面版面整齐而猜填任何缺失字段。全站 33 家品牌、140 条套餐记录、24 张原始截图、85 条文字测速与 24 款客户端百科全部纳入五级数据状态标签体系与自动化构建审计门禁，让读者一眼分辨哪一项是原始截图、哪一项是用户提供记录、哪一项是品牌自述、哪一项尚处于冲突或待核实状态。

---

## 一、五级数据来源状态体系（`DataStatus`）

在站内核心类型定义 <code>data/index.ts</code> 中，每一条品牌档案、套餐价格、测速数值与兼容性结论都必须显式绑定明确的数据状态（<code>DataStatus</code>）。不同状态拥有完全不同的可信度权重，且禁止在计算或对比时跨越边界混为一谈：

| 状态等级与代码 | 中文定义 | 覆盖范围与站内真实对应物 | 工程约束与阅读边界 |
|---|---|---|---|
| <strong>L1 · <code>measured</code></strong> | 实测截图档案 | Batch 1（2026-08-11 16 张 PNG，包 SHA-256 <code>22BBBCDF...6F0D9D4</code>）与 Batch 2（2026-07-18/19 3 张补充图：微风 18:38、无忧链接 21:40/21:47 晚高峰）。 | 图内必须清晰印有测试时间、协议与工具链版本（可信云缺完整年月日已显式加注 <code>review-required</code> 复核提示）；单次快照<strong>不代表长期稳定性或全天候表现</strong>。 |
| <strong>L2 · <code>user_supplied</code></strong> | 用户提供历史资料与无时间戳截图 | Batch 3（光速云 5 张 MiaoKo 图，图内无打印时间戳、仅存文件时间 2026-08-19）、Batch 4（2026-10-19 非晚高峰 85 条文字表）及品牌清单入库档案。 | 无图内时间戳者（如光速云 5 张 MiaoKo 图）<strong>严禁推定为晚高峰实测</strong>；10/19 文字表缺截图与环境参数，仅作非高峰历史参考线索，不作排行榜依据。 |
| <strong>L3 · <code>vendor_reported</code></strong> | 品牌公开自述资料 | <code>plans.json</code> 中的在售标价与流量配额、IEPL/IPLC/BGP 线路描述、标称带宽（如 2Gbps/2.5Gbps/不限速）、设备数量与官方宣称的流媒体/AI 支持。 | 属于单方面商业披露口径，<strong>未经独立截图验证前不视作实测</strong>；标称“不限速”“不限时/永久套餐”仅代表厂商字面计费说明，不构成永久存续承诺。 |
| <strong>L4 · <code>third_party</code></strong> | 第三方开源仓库与官方商店核查 | 站内 24 款代理客户端（Clash Verge Rev、v2rayN、Shadowrocket、sing-box、OpenClash、Nikki 等）的 GitHub 官方 Release 与 Apple App Store 公开记录。 | 依据官方仓库维护动态严格标注 <code>active</code>（活跃维护）、<code>watch_maintenance</code>（如 Mihomo Party、OneClick）与 <code>limited_maintenance</code>（如 NekoBox for Android）。 |
| <strong>L5 · <code>historical</code> / <code>not_tested</code> / <code>unknown</code></strong> | 历史归档、未统一测试与未知状态 | 4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点，多源自 2026-08-09 档案）、<code>price-history.json</code>、未统一实测的 AI/流媒体项目及原文缺失字段。 | <code>historical</code> 品牌彻底退出当前在售榜单；<code>not_tested</code> 与 <code>unknown</code> 原样留白并触发工具警告，<strong>绝不用均值或“默认支持”填充</strong>。 |

---

## 二、全站八大原始信息源溯源登记表

为了防止任何一条数据变成“无源之水”，<code>data/source-registry.json</code> 对建站使用的全部 8 个原始信息源进行了统一编码与用途隔离——尤其是明确区分“可供采信的数据源”与“仅用于设计排版或规划约束、绝对禁止摘取数字的参考文件”：

| Source ID | 原始档案名称 | 来源分类（<code>type</code>） | 登记日期 | 采信边界与隔离处置说明 |
|---|---|---|---|---|
| <code>src-guangsuyun-doc-2026-12-08</code> | 《主推光速云品牌信息.txt》 | <code>user_supplied</code> | 2026-12-08 | 光速云 7 档价格、优惠码 <code>AMM</code>、轻量版与 147 套餐不打折规则、IEPL/IPLC 资料来源。 |
| <code>src-brand-list-2026-12-08</code> | 《推广机场品牌清单.txt》 | <code>user_supplied</code> | 2026-12-08 | 33 家品牌档案、01–13 商业推荐顺序、各品牌套餐表、推广链接与历史价格冲突源头。 |
| <code>src-clients-doc-2026-12-08</code> | 《第三方代理客户端.txt》 | <code>user_supplied</code> | 2026-12-08 | 24 款客户端覆盖清单与平台分类初稿源。 |
| <code>src-chart-spec-2026-08-11</code> | 《机场品牌图表样式.txt》 | <code>design_reference_only</code> | 2026-08-11 | <strong>仅作前端图表排版参考，严禁采信内部示例数字</strong>（已彻底剔除其中的虚拟演示样例）。 |
| <code>src-content-matrix-2026-08-11</code> | 《内容矩阵.txt》 | <code>spec_reference_only</code> | 2026-08-11 | 站点架构、内容矩阵与栏目规范约束文件，不作为事实数据源。 |
| <code>src-speedtest-manifest-2026-08-12</code> | 《README_16个机场测速实测资料_最新版.txt》 & <code>speedtest-manifest.json</code> | <code>measured_archive</code> | 2026-08-12 | Batch 1（16 张 8/11 原图）与 Batch 2（3 张 7/18–19 原图）的元数据、时间窗口与 SHA-256 溯源清单。 |
| <code>src-guangsuyun-miaoko-2026-08-19</code> | 光速云测试图解锁图（5 张 MiaoKo 截图） | <code>user_supplied_screenshot</code> | 2026-08-19 | Batch 3 档案；因图内无打印时间戳而锁定为 <code>user_supplied</code> / <code>review-required</code>。 |
| <code>src-official-clients-web-2026-12-08</code> | GitHub 官方开源仓库及 Apple App Store 官方页面公开核查 | <code>third_party</code> | 2026-12-08 | 校验 24 款客户端开源协议、内核归属（mihomo/xray/sing-box）与真实维护状态。 |

---

## 三、冲突台账仲裁机制（`risk-events.json`）

在整理多批次跨时间文本时，同一家品牌在不同时期的简介中经常出现价格不一致、流量额度差异、甚至存在两套优惠码候选。大多数评测站会直接删掉旧记录、只留最新或最好看的数值；而机场塔建立了公开的 <code>data/risk-events.json</code> 冲突与风险事件台账，<strong>坚持双版本并存披露，直至获得官网或实测进一步核实</strong>。当前全站入库的 10 条台账规则如下：

| 事件编号 | 涉及品牌 | 事件类型 | 当前审计状态 | 具体冲突或核查事实记录 |
|---|---|---|---|---|
| <code>evt-001</code> | [宇宙云](/brands/yuzoucloud/) | <code>archive_status</code> | <code>historical</code> | 现存资料仅保留 ¥96/年起步与 2026-08-11 21:04 晚高峰单图，月流量与完整在售套餐无法确定，按历史归档隔离。 |
| <code>evt-002</code> | [灵动云](/brands/lingdongyun/) | <code>archive_status</code> | <code>historical</code> | 29 条价格与入口来自 2026-08-09 历史档案；2026-07-20 测试摘要记录 TikTok 多失败且台湾落地识别偏欧，退出现役榜。 |
| <code>evt-003</code> | [浪网](/brands/wavenet/) | <code>archive_status</code> | <code>historical</code> | 2026-08-09 历史档案，入门档流量在原截图中被遮挡缺失，严格记为 <code>null</code> 且无实测记录。 |
| <code>evt-004</code> | [边缘节点](/brands/edgenova/) | <code>archive_status</code> | <code>historical</code> | 2026-08-09 历史档案，缺乏后续独立测速证据与当期在售核验。 |
| <code>evt-005</code> | [微风网络](/brands/breezenet/) | <code>price_conflict_record</code> | <code>documented_conflict</code> | 详细套餐表为清风 ¥137/年（100GB/月）与乘风 ¥27/月（200GB），旧摘要 ¥7/月（50GB）作为历史价格差异保留对照。 |
| <code>evt-006</code> | [隐形人](/brands/invisible/) | <code>data_discrepancy</code> | <code>pending_verification</code> | 详细表月付白银纪元为 144GB，与旧摘要 100GB/月存在差异；优惠码同时保留 <code>yxr888</code> 与 <code>moon80</code>（8 折候选）。 |
| <code>evt-007</code> | [U1S1](/brands/u1s1/) | <code>plan_discrepancy</code> | <code>documented_conflict</code> | 旧介绍提及 1000GB 一次性流量包，但现行完整套餐表无对应记录，故暂不列为在售套餐。 |
| <code>evt-008</code> | [灵猫网络](/brands/civetnet/) | <code>price_conflict_record</code> | <code>documented_conflict</code> | 详细表月付 Small 为 ¥25/150GB，旧摘要 ¥19/月保留为历史价格；优惠码同时存在 <code>lmao888</code> 与 <code>lingmao</code> 候选。 |
| <code>evt-009</code> | [可信云](/brands/kexinyun/) | <code>evidence_review_notice</code> | <code>review-required</code> | 2026-08-11 <code>MAI-TEST-BOT</code> 测速图底部仅见 <code>15:32:35 CST</code>、未完整打印年月日，发布前须复核原始测试日期。 |
| <code>evt-010</code> | [快狸](/brands/kuaili/) | <code>data_correction</code> | <code>resolved_in_audit</code> | 审计修正原文注册链接重复的 <code>https://</code> 前缀并保持推广码 <code>AiqyM8oG</code> 不变；年付 ¥120/30GB 未标重置周期记为 <code>unknown</code>。 |

---

## 四、缺失字段处理与真实性红线铁律

在自动化数据工程层面，机场塔通过 <code>scripts/audit-data.mjs</code>、<code>scripts/audit-evidence.mjs</code>、<code>scripts/audit-content.mjs</code>、<code>scripts/audit-links.mjs</code> 与 <code>scripts/audit-seo.mjs</code> 五道构建期检验脚本，强制执行以下不可退让的编辑底线：

### 1. 缺失字段“零脑补”铁律（<code>null</code> / <code>unknown</code> 显式暴露）

- <strong>套餐与流量缺口不补全</strong>：33 家品牌中，大佬云、极连云、速界、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云等 11 家在档品牌仅录入了单条入门参考价格（<code>hasFullPlanTable: false</code>），站内绝不自行编造它们的季付或年付表格；浪网入门档流量缺失，强制保持 <code>null</code>；快狸年付 30GB 未注明重置规则，强制标为 <code>unknown</code>，绝不默认填成“每月重置”。
- <strong>订阅开放与协议不默认</strong>：对于暮光加速、微风网络、星岛梦、U1S1、唯兔云、二猫云、无忧链接、一翻云等未在基础文本明确写清第三方订阅规则的品牌，<code>supportsThirdPartySub</code> 一律保持 <code>null</code>，并在[客户端兼容性查询工具](/tools/#client-compat)中弹出“未知状态，不得自动显示为确认支持”提示。
- <strong>测速空白与异质时间窗不填补</strong>：10/19 文字表中隐形人的 5 个地区记录全为 <code>null</code>；大佬云等未留截图与文字记录的品牌均标为 <code>not_tested</code>；绝不用同价位品牌或相邻日期的数据替代缺失品牌的跑分。

### 2. 禁止绝对化营销词与虚假结构化评分红线

全站严禁在非否定语境下宣称任何无法被独立连续观测证实的绝对化保证。在构建校验脚本 <code>audit-content.mjs</code> 与 <code>audit-seo.mjs</code> 中，以下两类内容一旦出现即直接阻断上线：

- <strong>禁用虚假绝对化承诺词</strong>：全站严格禁止未经否定的“全网最快机场”“99.9%在线率”“绝对不跑路”以及虚构的“实时在线人数”等营销词汇（仅在方法论或编辑原则中以“严禁 / 禁止 / 拒绝 / 不得”明确否定界定时方允许提及）。
- <strong>禁用主观星级与虚假评分 Schema</strong>：页面 JSON-LD 结构化数据禁止注入任何虚假五星汇总评分字段，全站 33 家品牌亦不设脱离实测条件的“9.8 分主观综合打分”。

### 3. 异常样本全分母保留与单位不篡改原则

关于延迟、吞吐与晚高峰界定的详细工程参数，请同步参阅专项子规范[机场性能测试方法与晚高峰观测规范](/methodology/performance/)。概括而言，核心铁律有三条：第一，<code>0.00 B/s</code>（如微风网络台湾 02）、<code>KB 级低速故障</code>（如微风日本 05 8.00KB、无忧链接 SIN-02 17.59KB、光速云美国 02 1.60KB）、<code>请求失败</code> 与 <code>送中(CN)</code> 必须完整保留并纳入可用率分母；第二，MiaoKo 截图原图内的“MB”数值严格按原图与摘要呈现，不擅自做“MB/s 反推 Mbps”去修改原始描述；第三，只有图内明文印有 <code>20:00–23:00 CST</code> 的样本才认作晚高峰，未打印时间的截图绝不越权推定为晚高峰表现。

---

## 五、商业利益防火墙与四重独立隔离机制

机场塔接受商业合作（包含页面推广链接注册可能带来的佣金收入），并公开主推光速云及 01–13 固定商业展示位。正因存在商业合作，本站才需要比非商业博客更严苛的制度防火墙来捍卫可信度（详见[商业推广利益披露声明](/disclosure/)与[编辑原则](/editorial-policy/)）：

1. <strong>展示位与排行榜物理隔离</strong>：01–13 固定顺位只出现在首页商业网格、推荐栏商业位及[「机场转达」商业介绍中心](/offers/)；而[客观价格排行榜](/pricing/ranking/)、33 家[品牌档案库](/brands/)与 10 大[消费决策工具](/tools/)完全按价格、流量、协议与证据字段运行，已调出顶部 13 家的[小明 Cloud](/brands/xiaoming-cloud/) 与[二猫云](/brands/ermaoyun/) 在客观档案与价格比对中拥有完全平等的呈现地位。
2. <strong>第一主推亦受同等严格审计</strong>：第一商业主推[光速云](/reviews/guangsuyun/)在评测页与证据中心同样被完整揭示了 5 张 MiaoKo 图缺乏图内打印时间戳、香港节点对 OpenAI 多仅 <code>APP(HK)</code>、新加坡与台湾节点 YouTube 实拍显示<code>送中(CN)</code>、香港 TikTok 多节点失败、美国 02 出现 <code>1.60KB</code> 故障以及轻量版/147 永久套餐不打折等全部真实限制。
3. <strong>外链属性与零智能化选餐</strong>：所有推广链接强制附带 <code>rel="nofollow sponsored noopener"</code>；商业卡片最多固定展示 1–3 档代表套餐，严禁动态替换高佣金套餐。
4. <strong>非官方客服与零担保边界</strong>：机场塔与 Telegram 联系账号 <code>@XXFF555333</code> 独立于所有服务商运营，绝不冒充光速云或其他任何品牌的官方客服，不经手用户充值资金，亦不作任何“永久有效”“保证退款”承诺。

---

## 六、五步纠错闭环与真实时间戳维护规范

任何静态评测网站如果缺乏纠错通道，几个月内就会沦为过时信息的坟场；而如果为了 SEO 排名每天用脚本自动修改发布时间，则会沦为虚假新鲜度的制造机。机场塔实行公开透明的五步纠错闭环（参考[联系与纠错页面](/contact/)与[更新日志](/changelog/)）：

1. <strong>第一步·线索受理</strong>：读者或品牌方可通过页面纠错指引或 Telegram <code>@XXFF555333</code> 提交价格变更、优惠码失效、订阅政策调整、错别字或原始截图日期补充证明。
2. <strong>第二步·原件核验</strong>：编辑部不轻信单方口头陈述，须对照官网当期结账页面、客户端实测日志或带完整时间戳及哈希校验的原始截图进行交叉确认。
3. <strong>第三步·双台账同步落库</strong>：确认变更后，更新 <code>data/*.json</code> 对应结构化字段，并同步将差异历史写入 <code>data/risk-events.json</code>，将版本摘要写入 <code>data/editorial-updates.json</code>。
4. <strong>第四步·自动化门禁全量复检</strong>：本地运行数据一致性检查（<code>audit:data</code>）、证据原图与哈希检查（<code>audit:evidence</code>）、CJK 内容与红线词检查（<code>audit:content</code>）、构建产物零断链检查（<code>audit:links</code>）及 SEO 与防未解析符号检查（<code>audit:seo</code>）。
5. <strong>第五步·真实时间戳精准刷新</strong>：<strong>仅针对实际发生核验或事实修改的页面</strong>更新 <code>updatedAt</code> 与 <code>verifiedAt</code>，全站严禁使用脚本无差别批量刷新日期，确保每一个日期都对应一次真实的人工审计动作。

---

## 七、五道自动化构建审计门禁的工程守门逻辑

为了确保上述所有编辑准则不会停留在口头承诺上，机场塔在 <code>package.json</code> 的 <code>verify</code> 流水线中部署了五套自动化节点脚本，每次代码或数据修改合并前都必须全量通过：

1. <strong>结构化数据审计（<code>scripts/audit-data.mjs</code>）</strong>：校验 <code>brands.json</code>、<code>plans.json</code>、<code>affiliate-links.json</code>、<code>compatibility.json</code> 与 <code>risk-events.json</code> 之间的外键一致性，检查 01–13 商业序列映射无错位，验证所有缺失字段均显式保持 <code>null</code> 或标准枚举值。
2. <strong>原始证据与哈希审计（<code>scripts/audit-evidence.mjs</code>）</strong>：扫描 <code>evidence.json</code> 中的 24 份记录，逐一核对物理硬盘上的未改动原图 PNG/JPG 与无裁切 WebP 预览图文件是否真实存在、像素尺寸是否吻合、64 位 SHA-256 摘要是否准确无误。
3. <strong>内容厚度与红线词审计（<code>scripts/audit-content.mjs</code>）</strong>：按栏目层级强制校验每页纯汉字字数下限（核心枢纽页、中心页、旗舰评测与子专题分别设定对应门槛），同时全站扫描“全网最快机场”“99.9%在线率”“绝对不跑路”“实时在线人数”等高风险营销词——凡未处于明确否定语境中的违规表述，一律直接中断构建报错。
4. <strong>构建产物零断链与防泄漏审计（<code>scripts/audit-links.mjs</code>）</strong>：在静态站点生成 <code>dist/</code> 后，遍历全站所有 HTML 文件，验证全部站内超链接与图片 <code>src</code> 指向真实存在的路由与静态资源，检查每张图片均具备非空 <code>alt</code> 属性，并严查 <code>engineering</code>、<code>research</code>、<code>reference</code>、<code>scripts</code>、<code>tests</code> 与原始 <code>data</code> 等非公开目录绝对不能泄漏到最终部署产物中。
5. <strong>SEO 与渲染完整性审计（<code>scripts/audit-seo.mjs</code>）</strong>：逐页核查单一 <code>&lt;h1&gt;</code>、标题与描述唯一性、Canonical 规范链接、开发期 <code>noindex</code> 保护状态、JSON-LD 语法合法性（同时禁用虚假汇总评分字段），并检测 <code>&lt;main&gt;</code> 正文可见区域是否存在任何因 CommonMark 标点规则导致解析失败的裸露双星号加粗标记。

---

## 八、读者通用的外部机场评测“反套路”核查五问

即使离开机场塔去阅读其他博客、论坛或视频网站的测速评测，您依然可以复用本站的评测方法论，通过以下五个问题快速戳破虚假宣传：

- <strong>第一问：测速图里有没有印清晰的年月日、时分秒和时区？</strong> 凡是把底部信息栏裁切得干干净净、只露出一条条鲜艳绿柱的截图，大概率隐瞒了凌晨闲时测试或万兆本地直连探针的前提条件。
- <strong>第二问：有没有出现哪怕 1 个 0B、超时或送中节点？</strong> 真实运行中的多地区集群很难永远处于百分之百全绿零故障。把故障样本和不可用节点如实展示出来的评测，往往比通篇完美跑分更接近真实网络现状。
- <strong>第三问：“折合每月几元”是单月就能买，还是必须一次付清一年或三年？</strong> 区分月重置、年付折算、全年总流量与一次性流量包，永远以“首次付款掏出的现金总额”作为试错风险度量标准。
- <strong>第四问：买完之后能不能导出通用订阅链接给 Clash 或软路由用？</strong> 事先问清是否强制使用闭源专属客户端，避免买完之后才发现自己的路由器或 Linux 终端根本无法接入。
- <strong>第五问：评测者是否披露了推广佣金关系，且敢不敢指出主推品牌的缺点？</strong> 只有敢于把合作主推品牌的缺失日期、送中节点与不打折条款白纸黑字写进正文的数据台账，才值得作为消费决策的参考起点。

延伸阅读：[机场性能测试方法与晚高峰观测规范](/methodology/performance/) · [商业推广利益披露声明](/disclosure/) · [编辑原则](/editorial-policy/) · [事实与原始证据中心](/evidence/)

<FaqAccordion :items="[
  { q: '机场塔既然接受光速云等 13 家品牌的推广佣金，如何保证评测和工具的可信度不被商业利益绑架？', a: '机场塔在系统架构层面建立了四重物理隔离防火墙：第一，商业序列（01 光速云至 13 快狸）仅限于「机场转达」与固定商业卡位，全站推广外链强制附带 rel=\'nofollow sponsored noopener\' 与佣金披露；第二，客观价格排行与 10 大交互工具只读结构化数值计算，不引入商业权重；第三，光速云自身的 MiaoKo 截图依然原样保留香港仅 APP(HK)、新加坡/台湾 YouTube 送中(CN) 与美国 02 1.60KB 等失败记录；第四，不接入主观评分或虚假五星评分 Schema。' },
  { q: '为什么在机场塔的评测和品牌档案里，大量出现 null、unknown 或“待核实”，而不是把表格填得整整齐齐？', a: '这是机场塔“缺失字段处理铁律（Zero Fabrication）”的直接体现。例如浪网入门档流量在原截图中被遮挡缺失，系统就如实记为 null；快狸年付 30GB 未注明重置周期，就记为 unknown；暮光加速、微风网络等未写明第三方订阅政策的，均保持 null 不默认支持 Clash。用猜测或“行业惯例”替空白字段填值，本质上是对读者的信息欺诈。' },
  { q: '当同一家品牌在新旧资料里出现价格或流量冲突（比如微风网络、隐形人、灵猫网络）时，机场塔怎么处理？', a: '编辑部严禁静默覆盖历史数字或只挑好看的那一版保留。所有发现的口径不一致都必须写入 data/risk-events.json 冲突台账：例如微风网络保留 137 元/年（100GB/月）与旧摘要 7 元/月（50GB）的差异记录（documented_conflict）；隐形人同时保留 144GB 与旧摘要 100GB/月及双优惠码候选（pending_verification）；U1S1 旧文提及但现行完整表缺失的 1000GB 一次性包暂不列入在售列表。' },
  { q: '为什么参考资料里的《机场品牌图表样式.txt》没有作为测速数据录入数据库？', a: '因为在 source-registry.json 溯源审计中，《机场品牌图表样式.txt》被明确判定为 design_reference_only（仅用于图表样式参考），里面展示的数字属于排版占位样例，并非真实节点测速。机场塔已将其涉及飞猫云等品牌的样式样例数据彻底剔除出计算库与证据库，仅保留可验证的原图与客观文字记录。' },
  { q: '如果读者或品牌方发现某项套餐价格、优惠码或兼容状态已经过期，纠错更新后会同步刷新全站日期吗？', a: '不会无差别全站刷日期。机场塔拒绝通过构建脚本每天自动把 updatedAt 改写成当天日期来制造“虚假新鲜度”。只有当特定品牌页面的核验事实发生真实变更时，编辑部才会修改对应记录与 risk-events.json / editorial-updates.json 台账，并仅刷新受影响页面的 updatedAt 与 verifiedAt 时间戳。' }
]" />
