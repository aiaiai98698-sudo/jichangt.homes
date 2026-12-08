---
title: 机场测速与网络性能研究：延迟、速度及历史测试证据｜机场塔
shortTitle: 性能观测中心
description: Signal Observatory 性能观测中心超级支柱页：深入展开四层证据分级标准、MAI-TEST-BOT 与 MiaoKo 工具架构差异、TLS RTT vs HTTPS Ping、三网跨省实证、晚高峰 20:00-23:00 认证规则、0B/送中异常样本统计学意义及 10 组高频 GEO 问答。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: CollectionPage
faqs:
  - q: 机场塔性能观测中心（Signal Observatory）为什么不把所有机场排成一张总速度榜？
    a: 因为站内 24 张原始截图与 85 条文字记录分别出自不同日期、不同并发线程（单线程、6线程、32线程）、不同后端带宽（2Gbps、5Gbps、9Gbps）以及不同代理协议（Shadowsocks、VLESS、AnyTLS），强行混排在统计学上无效，甚至会严重误导家庭宽带用户。
  - q: 站内四层性能证据档案具体是如何划分可信边界的？
    a: 本站按来源与验证属性划分为四层：2026-07-18/19 补充实测（含无忧链接双晚高峰图与微风网络图）、2026-08-11 同批 16 机场原始图（含可信云缺年月日 review-required 标记）、2026-08-19 光速云 5 张 MiaoKo 图（无图内打印时间戳，归为 user_supplied）以及 2026-10-19 非晚高峰 85 条纯文字参考记录（无截图）。
  - q: MAI-TEST-BOT 与 MiaoKo（喵速）两套测速工具在测试结果上有哪些关键差异？
    a: 8/11 批次中 14 家使用的 MAI-TEST-BOT 2.0.0-dev 运行于珠海联通 5Gbps 32线程环境、测试协议为 Shadowsocks 并输出延迟、吞吐及 UDP/NAT 字段；而喵速 4.7.0 / SC-2.3.1 在 7/18-19 与光速云批次中分别使用了珠海联通 9Gbps（32线程/单线程）与三省 2Gbps（6线程），测算了 VLESS、AnyTLS 与流媒体解锁细节。
  - q: 测速图里的 TLS RTT 和 HTTPS Ping（网页延迟）有什么本质区别？
    a: TLS RTT 仅测量 TCP 建连与 TLS 握手往返耗时（反映物理距离和跨境路由效率）；HTTPS Ping 则包含完整 HTTP 请求与首字节返回耗时（叠加了服务器转发开销、拥塞丢包重传与协议握手延迟）。例如河北联通测光速云时 TLS RTT 为 53-102ms，但 HTTPS 延迟在大量节点飙升至 1000-1800ms。
  - q: 为什么只有印有 20:00-23:00 CST 时间戳的截图才能认证为晚高峰样本？
    a: 晚高峰是我国民用宽带国际出口与中转入口负载最高的时段。站内仅无忧链接（21:40/21:47 CST）、U1S1（22:33 CST）、极连云（22:46 CST）和宇宙云（21:04 CST）具备明确晚高峰打印时间戳；凌晨 0 点至 1 点或白天 8 点至 19 点的截图不能等同于晚高峰负载表现。
  - q: 可信云在 2026-08-11 批次的截图为什么被标为 review-required？
    a: 因为可信云原始截图底部只清晰打印了时分秒（15:32:35 CST），未完整打印年月日，其日期系根据同批次打包时间推断（date-inferred-from-batch-time-visible-in-image），故风险台账 evt-009 与证据库将其标记为待复核。
  - q: 光速云那 5 张 MiaoKo 截图为什么没有被直接归入“晚高峰实测”？
    a: 光速云 5 张 MiaoKo 截图（长沙电信、广西移动、河北联通及珠海联通 70 节点双图）均未在图内打印测试日期与具体时钟，仅在文件修改时间上显示 2026-08-19，因此归入 user_supplied 与 unknown 时段，只作三网拓扑与异常采样参考，不作晚高峰定论。
  - q: 为什么站内截图把台湾02 0.00B、新加坡 SIN-02 17.59KB 和美国02 1.60KB 也完整保留下来？
    a: 只展示全绿高速节点属于典型的幸存者偏差。保留 0B 断流、KB 级极慢节点及 YouTube 送中(CN) 记录，才能真实反映节点池的长尾可用率、单节点维护响应与业务容灾必要性。
  - q: 同一个机场在长沙电信、广西移动和河北联通下的表现为什么差异这么大？
    a: 国内跨省骨干网调度与运营商国际/中转入口路径不同。在光速云 62 节点 Shadowsocks 同源测试中，长沙电信香港专线均值 35.35-42.57 MB/s、HTTPS 81-111ms；而河北联通跨省后香港专线 TLS RTT 翻倍至 53-102ms、HTTPS 延迟飙升至 210-1347ms，均速降至 18.90-35.93 MB/s。
  - q: 2026-10-19 的 85 条五地区测速文字记录能用来决定哪家机场更快吗？
    a: 不能作为唯一决定依据。该组记录共覆盖 17 家品牌（含隐形人字段为 None）在非晚高峰（non_peak_hours）下的 5 个地区延迟与下载参考值，且没有原始图片佐证，仅用于观察各地区物理延迟基线与闲时参考。
---

# 机场测速与网络性能研究：延迟、速度及历史测试证据

> <strong>观测核心结论（Answer-First）</strong>：机场塔 <strong>Signal Observatory（性能观测中心）</strong>当前严格归档四组来源与条件各异的历史性能证据：<strong>2026-07-18/19 补充实测 3 张截图</strong>、<strong>2026-08-11 16 机场同批原始截图</strong>、<strong>光速云 5 张 MiaoKo 三网与 70 节点截图（无图内时间戳，文件时间 2026-08-19）</strong>，以及 <strong>2026-10-19 85 条非晚高峰五地区文字记录</strong>。由于各批次使用的测试工具、并发线程（单线程 / 6 线程 / 32 线程）、测试后端带宽（2Gbps / 5Gbps / 9Gbps）与协议（Shadowsocks / VLESS / AnyTLS）均不相同，本中心拒绝将它们揉合为虚假的“全网最快机场总榜”或宣称“99.9% 在线率”，而是严格按测试环境分层建档、完整保留每一个 <code>0.00B</code> 断流与 <code>送中(CN)</code> 异常样本。

---

## 一、四层真实性能档案可视化总览

在阅读具体工具架构与三网实证拆解之前，先通过以下三组基于站内结构化数据渲染的观测图表，建立对历史批次、晚高峰窗口以及地区延迟分布的直观基准：

<HistoricalMeasurementChart />

<PeakHourComparisonChart />

<LatencyDistributionChart />

---

## 二、四层证据分级标准：如何给每一份“测速数据”定级与划界？

在中文代理评测领域，最容易制造误导的手法就是“数据混装”——把机房 9Gbps 测速、普通家庭宽带测速、用户口头汇总的文字表格、甚至找不到生成日期的旧截图混在一起做柱状图对比。为了让读者清晰识别每一项数字的可信边界，机场塔对站内全部 24 张原始截图与 85 条文字记录执行<strong>四层证据分级标准（Four-Tier Evidence Stratification）</strong>：

| 证据层级 | 批次 ID（<code>batchId</code>） | 数据状态（<code>dataStatus</code>） | 审核状态（<code>reviewStatus</code>） | 样本规模与时间属性 | 核心工程定位与使用边界 |
|---|---|---|---|---|---|
| <strong>Tier 1：已标定晚高峰/临近晚高峰高精度测速图</strong> | <code>batch-2026-07-18-19</code> | <code>measured</code> | <code>review-required</code> | 3 张（无忧链接 7/18 21:40 & 21:47 CST；微风网络 7/19 18:38 CST） | <strong>最核心的晚高峰与御三家流媒体参照样本</strong>；50 节点全量拉测，同时暴露 0B 与送中长尾异常 |
| <strong>Tier 2：同批跨品牌机房对照原始截图</strong> | <code>batch-2026-08-11</code> | <code>measured</code> | <code>review-required</code> | 16 张（14 家 MAI-TEST-BOT 5Gbps SS + 快狸/宇宙云 喵速 9Gbps VLESS） | <strong>跨品牌同日横比样本</strong>；但内含凌晨、白天、晚高峰三类时段，且可信云底部缺年月日 |
| <strong>Tier 3：三网跨省与全节点补充图（无打印时间戳）</strong> | <code>guangsuyun-miaoko-2026-08-19</code> | <code>user_supplied</code> | <code>review-required</code> | 5 张（光速云长沙电信/广西移动/河北联通 62 节点 + 珠海联通 70 节点双图） | <strong>罕见的三网同源对照与 AI/流媒体细分样本</strong>；因图内无打印时间戳，严禁冒充晚高峰实测 |
| <strong>Tier 4：非晚高峰五地区纯文字汇总参考</strong> | <code>text-records-2026-10-19</code> | <code>user_supplied</code> | <code>review-required</code> | 85 条（17 个品牌 × 香港/台湾/新加坡/日本/美国 5 地区，隐形人字段为 <code>None</code>） | <strong>仅作闲时基准与地区延迟轮廓参考</strong>；无原始截图佐证，不参与晚高峰及稳定性裁定 |

### 为什么几乎所有批次都保留了 <code>review-required</code> 审核状态？

许多读者会好奇：既然这 24 张图片已经归档在 [事实与原始证据中心](/evidence/)，为什么元数据中仍然保留 <code>review-required</code>？这正是机场塔反过度包装的核心工程纪律：
1. <strong>防止机器推断掩盖人工核验缺口</strong>：例如 <code>batch-2026-08-11</code> 中的可信云（<code>ev-kexinyun-0811</code>），图内底部只打印了 <code>15:32:35 CST</code> 而没有完整打印年月日，其 <code>2026-08-11</code> 归属是通过同批打包时间推断（<code>date-inferred-from-batch-time-visible-in-image</code>）并在风险台账 <code>evt-009</code> 登记的；又如光速云 5 张 MiaoKo 图仅凭文件修改时间 <code>2026-08-19</code> 归档（<code>no-printed-timestamp-file-mtime-only</code>）。
2. <strong>明确区分“观测快照”与“长期承诺”</strong>：任何一次单点截屏都是特定日期、特定后端与特定路由下的历史切片，标记 <code>review-required</code> 旨在提醒读者与后续复核编辑——测速图必须结合品牌最新订阅状况、价格账单与本人本地测试共同交叉印证，绝不将历史截图包装成“永久有效”的免检金牌。

---

## 三、MAI-TEST-BOT vs MiaoKo（喵速）工具架构与测量口径差异

同一批节点，用 <code>MAI-TEST-BOT</code> 跑出来的数据和用 <code>MiaoKo（喵速）</code> 跑出来的数据，不仅在界面排版上不同，在底层的<strong>网络栈路径、并发线程模型、协议支持以及指标定义</strong>上都存在显著差异。不了解工具架构，就无法正确读懂这 24 张截图。

### 1. 工具栈与测试参数架构对照表

| 技术维度 | <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>主端 4.3.3 (696)/(697) + 喵速 4.7.0 / SC-2.3.1</code> |
|---|---|---|
| <strong>在站内覆盖批次与品牌</strong> | <code>batch-2026-08-11</code> 中的 14 家（SOGO云、U1S1、二猫云、飞猫云、光年梯、光速云、极连云、可信云、灵猫网络、全球云、速界、唯兔云、星岛梦、一翻云） | <code>batch-2026-08-11</code> 快狸与宇宙云；<code>batch-2026-07-18-19</code> 微风与无忧链接；<code>guangsuyun-miaoko-2026-08-19</code> 光速云 5 图 |
| <strong>站内实录测试机房后端</strong> | 珠海联通 5Gbps 机房端 | 珠海联通 9Gbps（<code>[A11-32]</code> / <code>[A14-1]</code>）及三网分省 2Gbps（A-长沙电信、A-广西移动、河北联通） |
| <strong>并发线程模型</strong> | 32 线程并发压测吞吐 | 速度详测使用 32 线程（珠海联通 9Gbps）或 6 线程（三网 2Gbps）；70 节点流媒体解锁明确标注<strong>单线程</strong>（<code>[A14-1] 珠海联通 9Gbps 单线程</code>） |
| <strong>主要呈现协议</strong> | 站内 14 张批次截图统一展示 <strong>Shadowsocks</strong> | 站内截图展示 <strong>VLESS</strong>、<strong>AnyTLS</strong>（70 节点解锁图）以及 <strong>Shadowsocks</strong>（三网 62 节点 <code>SC-2.3.1</code>） |
| <strong>核心输出字段侧重</strong> | 节点延迟、吞吐速度、以及明确输出的 <strong>UDP / NAT 类型字段</strong> | 拆解展示 <strong>TLS RTT</strong>、<strong>HTTPS Ping</strong>、平均速度、峰值速度，以及精细化流媒体与 AI 解锁状态（YouTube/Netflix/Disney+/TikTok/OpenAI/Gemini/Abema/巴哈姆特） |

### 2. 为什么不能拿 5Gbps Shadowsocks 去和 9Gbps VLESS 直接比平均速度？

从工程原理上看，这种跨工具、跨协议、跨后端的直接比大小会犯三个低级错误：
- <strong>物理上联口天花板相差近一倍</strong>：5Gbps 机房口理论单节点/聚合极限吞吐约为 625 MB/s 物理层上限（扣除协议头开销后更低），而 9Gbps 机房口理论极限在 1125 MB/s 左右。在 32 线程并发打满的情况下，9Gbps 后端测出的香港节点均值（如光速云 375.35–424.21 MB/s、微风 468.91–546.20 MB/s、无忧链接 392.62–554.59 MB/s）天然高于 5Gbps 甚至 2Gbps 后端（长沙电信 35.35–42.57 MB/s）。
- <strong>协议加密与转发路径差异</strong>：<code>MAI-TEST-BOT</code> 的 Shadowsocks 测试侧重 AEAD 加密下的吞吐与 UDP/NAT 转发能力；而 <code>喵速 4.7.0</code> 测算的 VLESS 在无额外冗余加解密层（依赖外层 TLS）的情况下，于高主频测试机上更容易跑出极高的单流与多流吞吐，这也是 <code>batch-2026-08-11</code> 内部快狸与宇宙云需要单列注明“喵速 9Gbps VLESS”的根本原因。
- <strong>线程数掩盖单流卡顿</strong>：32 线程 HTTP/HTTPS 多片下载可以靠并发数填满高延迟窗口（BDP，带宽延迟积），哪怕单条 TCP 连接存在轻微丢包或拥塞，其余 31 条线程仍能拉高总均值；而 6 线程（三网 2Gbps 测试）或单线程（实际浏览网页与单视频流）下，一旦跨境链路上出现丢包或跨省抖动，速度与首包响应会立刻断崖式体现。

---

## 四、TLS RTT vs HTTPS Ping：拆解“低延迟假象”与首包响应瓶颈

在阅读站内 MiaoKo 截图与 `measurements.json` 汇总数据时，很多读者会产生一个直觉困惑：<strong>为什么同一个节点，TLS RTT 显示只有 50–100 ms，但旁边的 HTTPS 延迟却飙到了 1000 ms 以上？</strong>理解这两项指标的底层网络栈差异，是区分“表面延迟好看”与“网页实际秒开”的分水岭。

### 1. 两个延迟指标的协议栈拆解

```text
用户测速端                               国内中转入口                     海外落地节点                 目标测速站点
   |                                         |                                |                            |
   |--- (1) TCP SYN ------------------------>|--- 跨境隧道建立 -------------->|                            |
   |<-- (2) TCP SYN-ACK ---------------------|                                |                            |
   |--- (3) ClientHello (TLS握手) ---------->|                                |                            |
   |<-- (4) ServerHello + 证书 --------------|                                |                            |
   |   [ === 此处测得近似 TLS RTT === ]        |                                |                            |
   |                                         |                                |                            |
   |--- (5) 代理协议鉴权 + 目标请求 --------->|--- 转发目标域名连接 ---------->|--- TCP+TLS ---------------->|
   |                                         |                                |<-- HTTP 200 / 首字节返回 ---|
   |<-- (6) 加密回传首包数据 -----------------|                                |                            |
   |   [ === 此处累积计入 HTTPS Ping === ]     |                                |                            |
```

- <strong>TLS RTT（Transport Layer Security Round-Trip Time）</strong>：主要衡量的是测速客户端与代理节点（或中转入口配合远端完成握手）之间完成传输层与 TLS 握手所需的时间。当国内中转机直接代答或快速透传握手时，TLS RTT 反映的是偏重底层链路往返距离的“物理轮廓”。
- <strong>HTTPS Ping（HTTPS 首包响应延迟）</strong>：测量的是完整发起一次海外目标 HTTPS 请求（通常是向 Google / Cloudflare 等测试站点发送请求）并收到完整响应头的总耗时。它叠加了<strong>本地到国内入口拥塞 + 国内入口调度排队 + 跨境隧道传输 + 海外落地机向目标站建连与 DNS 解析 + 丢包重传</strong>的完整路径成本。

### 2. 站内 9 组精确测量区间对比（`measurements.json` 实证）

| 测量样本 ID | 测试环境与时段 | 地区与状态 | 协议 | TLS RTT 区间 | HTTPS Ping 区间 | 平均速度区间 | 核心工程解读 |
|---|---|---|---|---|---|---|---|
| <code>m-gsy-ct-hk</code> | 长沙电信 2Gbps（6 线程） | 香港专线 | Shadowsocks | <strong>20–31 ms</strong> | <strong>81–111 ms</strong> | 35.35–42.57 MB/s | <strong>健康标杆形态</strong>：HTTPS 约为 TLS RTT 的 3–4 倍，无明显跨省拥塞与落地阻塞 |
| <code>m-gsy-cmcc-sg</code> | 广西移动 2Gbps（6 线程） | 新加坡 | Shadowsocks | <strong>59–69 ms</strong> | <strong>180–206 ms</strong> | 50.13–53.12 MB/s | 新加坡物理距离长于香港，HTTPS 约 200ms 左右，符合健康物理规律 |
| <code>m-gsy-cu-hk</code> | 河北联通 2Gbps（6 线程） | 香港专线 | Shadowsocks | <strong>53–102 ms</strong> | <strong>210–1347 ms</strong> | 18.90–35.93 MB/s | <strong>典型首包劣化</strong>：TLS RTT 翻倍后，HTTPS 出现严重长尾破千毫秒，网页体感明显发涩 |
| <code>m-gsy-zh-hk</code> | 珠海联通 9Gbps（32 线程） | 香港 | VLESS | 108–217 ms | 433–1172 ms | 375.35–424.21 MB/s | 高并发下测速机本身端口/调度队列推高了探测延迟，但大并发吞吐依然拉满 |
| <code>m-gsy-zh-us02</code> | 珠海联通 9Gbps（32 线程） | 美国02（异常样本） | VLESS | 280 ms | 1142 ms | <strong>1.60 KB/s</strong> | 能完成基本握手（280ms），但实际数据通路近乎彻底卡死 |
| <code>m-breeze-zh-hk</code> | 微风网络 7/19 18:38（9Gbps 32线程） | 香港 | Vless | 97–211 ms | 490–1172 ms | 468.91–546.20 MB/s | 香港 01–15 节点峰值可达 570–619 MB/s，属于高吞吐区间 |
| <code>m-breeze-zh-tw02</code> | 微风网络 7/19 18:38（9Gbps 32线程） | 台湾02（异常样本） | Vless | 213 ms | 1453 ms | <strong>0.00 B/s</strong> | 节点未彻底离线，能返回延迟但吞吐完全归零（典型假通故障） |
| <code>m-wuyou-zh-hk</code> | 无忧链接 7/18 21:40 晚高峰（9Gbps 32线程） | 香港 | Vless | 100–130 ms | 494–807 ms | 392.62–554.59 MB/s | <strong>已验证晚高峰表现</strong>：晚 21:40 仍保持 15 节点高吞吐稳定区 |
| <code>m-wuyou-zh-sg02</code> | 无忧链接 7/18 21:40 晚高峰（9Gbps 32线程） | 新加坡 SIN-02（异常） | Vless | 123 ms | <strong>1631 ms</strong> | <strong>17.59 KB/s</strong> | TLS RTT 与正常新加坡差距不大，但 HTTPS Ping 飙至 1631ms 且速度跌至 KB 级 |

从这张表可以提炼出一个极具实战价值的判断法则：<strong>一旦某个节点的 HTTPS Ping 突破 1000 ms（无论其 TLS RTT 是否看起来只有一两百毫秒），意味着用户在浏览器里点击链接或与 AI 进行流式对话时，必然会感受到明显的“白屏等待”或“首字卡顿”</strong>；同时，像台湾02这种“TLS RTT 213 ms 正常但速度 0.00 B/s”的样本，也直接拆穿了只靠客户端“一键 Ping 延迟测试”选节点的盲区——客户端自带的延迟数字有绿字，并不代表数据通道真的能传输流量。

---

## 五、三网跨省实证：同一订阅在电信 / 联通 / 移动下的真实分化

“我用某机场看 4K 秒开，为什么你买了同一家却刷不出网页？”——过去这种争论往往陷入盲人摸象，而站内 `guangsuyun-miaoko-2026-08-19` 批次提供的<strong>光速云 62/62 节点同源三网截图</strong>（长沙电信、广西移动、河北联通，统一采用 <code>主端 4.3.3 (697) / 喵速 SC-2.3.1</code> 2Gbps 6 线程 Shadowsocks 测速），加上珠海联通 9Gbps 70 节点对比图，让我们第一次能用硬数据拆解跨省跨网的分化机制。

### 1. 华南电信 vs 华南移动 vs 华北联通的三重对照发现

1. <strong>长沙电信（华中/南方电信参考）：最均衡的首包延迟与 AI 分区结构</strong>
   在长沙电信 2Gbps 6 线程环境下，光速云 62/62 节点全部参与测试，香港专线 TLS RTT 压低至 <strong>20–31 ms</strong>，HTTPS 延迟维持在 <strong>81–111 ms</strong>，平均速度在 <strong>35.35–42.57 MB/s</strong>（约合 280–340 Mbps 有效单用户 6 线程实用吞吐）。同时，该图清晰记录了两个核心业务信号：香港节点虽然快，但 OpenAI 多数显示 <code>仅APP(HK)</code> 且 Gemini 失败；而新加坡节点成功解锁了 OpenAI 与 Gemini；欧洲方向如德国节点跑出 <strong>4.32 MB/s</strong>（约 34 Mbps），仍具备基础可用性。
2. <strong>广西移动（华南移动参考）：亚太枢纽高吞吐与冷门欧美塌方并存</strong>
   在广西移动 2Gbps 6 线程环境下，同样 62/62 节点实测中，新加坡与日本节点均值反而冲到了 <strong>50–53 MB/s</strong>（其中新加坡区间记录为 50.13–53.12 MB/s，HTTPS 180–206 ms），香港专线也维持在 <strong>33–52 MB/s</strong> 的高水准。但到了远端冷门地区与特定流媒体上，移动路径暴露了明显短板：<strong>德国01 骤降至 43.08 KB/s 与 199.08 KB/s</strong>，台湾地区出现 Disney+ 解锁失败，香港同样普遍显示 OpenAI 仅 <code>APP(HK)</code>。这解释了为什么移动用户主用新加坡和香港极爽，但一旦切到欧洲节点就可能跌回拨号时代的速度。
3. <strong>河北联通（北方联通跨省参考）：跨省传输放大 HTTPS 延迟至破千毫秒</strong>
   当同一个 62 节点订阅被放到河北联通 2Gbps 6 线程下测试时，情况发生了肉眼可见的质变：香港专线的 TLS RTT 从长沙电信的 20–31 ms 跳升至 <strong>53–102 ms</strong>；更致命的是 HTTPS 首包延迟（<code>m-gsy-cu-hk</code> 区间 210–1347 ms，且全图大量节点集中在 <strong>1000–1800 ms</strong> 区间），香港专线均值回落到 <strong>18.90–35.93 MB/s</strong>。虽然 18–35 MB/s（150–280 Mbps）用于持续看视频依然绰绰有余，但破千毫秒的 HTTPS 延迟意味着北方用户如果访问依赖密集小请求加载的网页或交互工具，体感的“跟手度”会明显不如华南电信。
4. <strong>珠海联通 9Gbps 70 节点补充图（VLESS + AnyTLS）：揭示高并发上限与大面积风控细节</strong>
   在同一批次另外两张珠海联通 9Gbps 70 节点图中，协议切换为 VLESS（及解锁测试中的部分 AnyTLS）：32 线程测速下香港多节点均值 375–424 MB/s、新加坡 219–315 MB/s、美国多节点 313–370 MB/s；而单线程流媒体解锁图则暴露出更严苛的平台风控现实——<strong>新加坡与台湾的 YouTube 几乎全部显示 <code>送中(CN)</code></strong>、香港 TikTok 多节点失败（仅部分解锁 ALISG）、日本 Abema 多失败、且 <code>电信-英国01/02</code> 请求失败，但巴哈姆特动画多节点正常解锁。

### 2. 给不同地区消费者的三网验证实务建议

- <strong>南方宽带用户（广东/湖南/广西/江浙沪等）</strong>：距离香港、新加坡、台湾跨境入口物理距离近，国内 BGP 跳数少，通常能在 20–60 ms 区间享受到极低的 HTTPS 首包响应；选型重点应放在“晚高峰不拥塞”和“香港之外是否有干净的新加坡/日本/美国 AI 节点”。
- <strong>北方宽带用户（京津冀/东北/西北等）</strong>：切忌直接套用广东、珠海机房测出来的延迟和速率，购买前优先核实品牌是否部署了华北/北方本地接入入口（或三网多地域 BGP 入口），且必须先买 1 个月月付套餐实测日常网页 HTTPS 打开流畅度。

---

## 六、晚高峰 20:00–23:00 窗口认证规则与 24 张截图全量时段审计

互联网跨境链路的真实承载力，在凌晨 2 点和晚上 9 点完全是两个世界。午夜后国内民用宽带睡眠、视频流媒体与跨境办公流量大幅回落，即便是普通公网中转线路也能跑出漂亮的满速图；唯有在 <strong>20:00–23:00 CST（中国标准时间）</strong>这一全民居家用网高峰期，跨境专线容量余量、BGP 入口抗压能力以及运营商 QoS 策略才会接受真正的大考。

为此，Signal Observatory 制定了严格的<strong>晚高峰窗口认证规则</strong>：<strong>只有截图内部明确打印出时间且落入 <code>20:00:00–23:00:00 CST</code> 的记录，方能标注为 <code>peak_hours</code>；凡图内未打印时钟、打印时间落入凌晨或白天、或年月日残缺的样本，一律严禁宣传为晚高峰实测。</strong>

### 24 张原始截图时间窗口与审计状态全表

| 时段分类（<code>timeSlot</code>） | 样本数量 | 包含品牌与精确打印时间戳（CST） | 工具与协议 | 观测中心认定结论 |
|---|---|---|---|---|
| <strong>认证晚高峰（<code>peak_hours</code>，20:00–23:00）</strong> | <strong>5 张</strong> | • 无忧链接（<code>2026-07-18 21:40:48</code> 测速；<code>21:47:23</code> 解锁）<br>• 宇宙云（<code>2026-08-11 21:04:24</code>，已标 <code>historical</code>）<br>• U1S1（<code>2026-08-11 22:33:29</code>）<br>• 极连云（<code>2026-08-11 22:46:50</code>） | 无忧/宇宙云：喵速 9Gbps VLESS；U1S1/极连云：MAI-TEST-BOT 5Gbps SS | <strong>全站唯五具备硬核晚高峰时间戳的原始截图</strong>，是核验 20:00–23:00 承压能力的最高优先级证据 |
| <strong>晚高峰前夕（<code>evening_pre_peak</code>，18:30–20:00 前）</strong> | <strong>1 张</strong> | • 微风网络（<code>2026-07-19 18:38:20</code>） | 喵速 4.7.0 珠海联通 9Gbps 32线程 Vless | 处于晚间爬坡阶段，展示 50 节点全量高吞吐（468–546 MB/s）与局部 0B 异常 |
| <strong>白天与傍晚时段（<code>daytime_or_evening</code>）</strong> | <strong>11 张</strong> | • 飞猫云（<code>08:52:30</code>）· 二猫云（<code>10:45:27</code>）<br>• 唯兔云（<code>13:55:08</code>）· 光速云（<code>14:32:56</code>）<br>• 光年梯（<code>14:38:04</code>）· 可信云（<code>15:32:35</code>，缺年月日标 <code>review-required</code>）<br>• 速界（<code>15:39:36</code>）· 全球云（<code>15:50:43</code>）<br>• 灵猫网络（<code>18:45:40</code>）· SOGO云（<code>18:57:59</code>）<br>• 快狸（<code>19:52:22</code>，9Gbps VLESS） | 除快狸为喵速 9Gbps VLESS 外，其余 10 张均为 MAI-TEST-BOT 5Gbps SS | 均属 2026-08-11 同日批次，可证明当天节点连通性与基础设施正常运转，但<strong>不可外推为 21 点晚高峰峰值保证</strong> |
| <strong>凌晨低负载时段（<code>early_morning</code>，00:00–05:00）</strong> | <strong>2 张</strong> | • 一翻云（<code>2026-08-11 00:21:30</code>）<br>• 星岛梦（<code>2026-08-11 01:48:13</code>） | MAI-TEST-BOT 5Gbps Shadowsocks | 属于跨夜后闲时窗口，仅用于核验 UDP/NAT 字段与基础节点池在线状态 |
| <strong>无图内时间戳（<code>unknown</code>）</strong> | <strong>5 张</strong> | • 光速云 MiaoKo 5 张（长沙电信/广西移动/河北联通 62 节点 + 珠海联通 70 节点双图，文件修改时间 <code>2026-08-19</code>） | 喵速 SC-2.3.1 2Gbps 6线程 / 喵速 4.7.0 9Gbps | 归入 <code>user_supplied</code>，因无打印时间戳，仅作为三网拓扑差异与解锁风控实证，不可按晚高峰归档 |

通过这张全量审计表可以立刻看穿市场上常见的话术漏洞：当某些测评只给你看 01:48 凌晨或 10:45 上午的漂亮成绩单却不告诉你时间时，在 Signal Observatory 的坐标系下它就会立刻露出“非晚高峰样本”的原形。

### 2026-08-11 同批 16 张原始截图全量元数据清单

为了方便研究者逐一对照核验，下表完整列出 <code>batch-2026-08-11</code> 批次全部 16 张原始截图的打印时间、测试工具、展示协议与日期置信度标记（均与站内 `evidence.json` 原数据一一对应）：

| 品牌（Slug） | 打印测试时间（CST） | 时段归类 | 工具与协议 | 日期置信度与审核备注 |
|---|---|---|---|---|
| [一翻云](/reviews/yifanyun/)（<code>yifanyun</code>） | <code>00:21:30</code> | 凌晨闲时 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>）；输出 UDP/NAT 字段 |
| [星岛梦](/reviews/xingdaomeng/)（<code>xingdaomeng</code>） | <code>01:48:13</code> | 凌晨闲时 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>）；不可外推晚高峰 |
| [飞猫云](/reviews/flycat/)（<code>flycat</code>） | <code>08:52:30</code> | 早间白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [二猫云](/reviews/ermaoyun/)（<code>ermaoyun</code>） | <code>10:45:27</code> | 上午白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [唯兔云](/reviews/weituyun/)（<code>weituyun</code>） | <code>13:55:08</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [光速云](/reviews/guangsuyun/)（<code>guangsuyun</code>） | <code>14:32:56</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>）；另有 8/19 五图补充三网数据 |
| [光年梯](/reviews/guangnianti/)（<code>guangnianti</code>） | <code>14:38:04</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [可信云](/reviews/kexinyun/)（<code>kexinyun</code>） | <code>15:32:35</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | <strong>底部缺年月日（<code>date-inferred-from-batch-time-visible-in-image</code>）</strong>，<code>evt-009</code> 标 <code>review-required</code> |
| [速界](/reviews/speedworld/)（<code>speedworld</code>） | <code>15:39:36</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [全球云](/reviews/globalcloud/)（<code>globalcloud</code>） | <code>15:50:43</code> | 午后白天 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [灵猫网络](/reviews/civetnet/)（<code>civetnet</code>） | <code>18:45:40</code> | 傍晚爬坡 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [SOGO云](/reviews/sogoyun/)（<code>sogoyun</code>） | <code>18:57:59</code> | 傍晚爬坡 | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 图内可见完整时间戳（<code>visible-in-image</code>） |
| [快狸](/reviews/kuaili/)（<code>kuaili</code>） | <code>19:52:22</code> | 晚高峰前夕 | <code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code> / VLESS | 该批次中率先切换至 9Gbps VLESS 的两家之一 |
| [宇宙云](/reviews/yuzoucloud/)（<code>yuzoucloud</code>） | <code>21:04:24</code> | <strong>认证晚高峰</strong> | <code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code> / VLESS | 品牌本体因缺月流量与在售套餐已归档 <code>historical</code> |
| [U1S1](/reviews/u1s1/)（<code>u1s1</code>） | <code>22:33:29</code> | <strong>认证晚高峰</strong> | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 5Gbps 环境下保留完整 22:33 晚高峰时间戳与 UDP/NAT 实测 |
| [极连云](/reviews/jilianyun/)（<code>jilianyun</code>） | <code>22:46:50</code> | <strong>认证晚高峰</strong> | <code>MAI-TEST-BOT 2.0.0-dev</code> / Shadowsocks | 5Gbps 环境下保留完整 22:46 晚高峰时间戳与 UDP/NAT 实测 |

### 为什么 MAI-TEST-BOT 输出的 UDP/NAT 字段与 MiaoKo 单线程解锁同样关键？

除了下载吞吐与延迟数字，上述 14 张 <code>MAI-TEST-BOT</code> 截图还有一个常被新手忽略的价值维度——<strong>UDP 转发状态与 NAT 类型检测（例如 Full Cone / Symmetric / Blocked）</strong>。在日常网络应用中，普通网页浏览和 4K 视频主要运行在 TCP 协议之上，即便机场关闭了 UDP 转发或者强制限制在对称型 NAT，看视频依然感觉“一切正常”；但一旦进入 <strong>QUIC/HTTP3 网页加速、Telegram 语音与视频通话、联机游戏加速（如 Switch/PS5/PC 端 P2P 联机）以及基于 UDP 的 WireGuard/Hysteria 2 嵌套场景</strong>，UDP 不通或严格对称型 NAT 会直接导致语音接通失败、游戏无法组队或 HTTP3 回落慢一拍。

与此同时，MiaoKo 在光速云 70 节点流媒体详测中明确使用了 <code>[A14-1] 珠海联通 9Gbps 单线程</code> 来替代 32 线程并发压测，背后的工程考量同样严谨：
1. <strong>避免高并发触发目标流媒体的瞬时风控误判</strong>：如果用 32 线程同时向 YouTube、Netflix、Disney+、TikTok 或 Abema 发起密集探测请求，不仅会占用落地机大量出站套接字，还极易在测试瞬间触发目标 CDN 的速率限制（429 Too Many Requests），把本来能正常解锁的节点误判为失败。
2. <strong>还原单用户的真实解锁响应</strong>：单线程逐一请求节点落地出口，模拟的正是单个家庭用户在浏览器或流媒体客户端中点开视频、请求 AI API 时的真实连接环境。如果单线程下依然出现 <code>送中(CN)</code>、<code>仅APP(HK)</code>、<code>TikTok 失败</code> 或 <code>电信-英国01/02 请求失败</code>，说明该落地的 IP 信誉库标记或区域网关策略已经客观存在，绝非并发干扰所致。

---

## 七、0B 断流、KB 级假死与送中(CN) 异常样本的统计学意义

在常规机场宣传页上，我们几乎永远看不到 `0.00 B/s`、`1.60 KB/s` 或 `送中(CN)` 字样——推广者习惯把异常节点在测速前手动删除，或者用裁剪图片截掉底部失败行。但在工程观测与统计学视野下，<strong>删除长尾故障样本的行为（即“幸存者偏差”）会彻底摧毁一份性能评测的真实性</strong>。

站内原始截图中忠实保留的五大典型异常样本，恰恰揭示了代理网络运行中最真实的四类工程故障：

### 1. 五大站内保留异常样本深度剖析

| 异常样本记录 | 所属品牌与批次 | 实测异常表现 | 配套延迟指标 | 工程成因与消费启示 |
|---|---|---|---|---|
| <strong>台湾02 <code>0.00 B/s</code></strong> | 微风网络（2026-07-19 18:38 50节点） | 吞吐完全归零 | TLS RTT 213 ms / HTTPS 1453 ms | <strong>“假在线”节点特征</strong>：TCP/TLS 控制面尚能握手，但实际转发数据面阻塞或被远端限流，证明单靠客户端 Ping 延迟无法发现死节点 |
| <strong>日本05 <code>8.00 KB/s</code></strong> | 微风网络（2026-07-19 18:38 50节点） | 极低速爬行 | 高延迟伴随极微弱回包 | 单节点落入严重拥塞或上游线路断流降级路由，提醒用户同一地区必须准备 3 个以上备用编号节点 |
| <strong>新加坡 <code>SIN-02</code> <code>17.59 KB/s</code></strong> | 无忧链接（2026-07-18 21:40 晚高峰 50节点） | 晚高峰单点极低速 | TLS RTT 123 ms / HTTPS <strong>1631 ms</strong> | 与同批香港 15 节点 392–554 MB/s 形成强烈反差，说明<strong>晚高峰拥塞往往先在局部热门非港节点上呈点状爆发</strong> |
| <strong>美国02 <code>1.60 KB/s</code>（及 16.00 KB）</strong> | 光速云（文件时间 2026-08-19 珠海联通 70节点） | 美区单节点失效 | TLS RTT 280 ms / HTTPS 1142 ms | 同图其余美国多节点跑出 313–370 MB/s，印证了 10 个美国节点池冗余设置的必要性——单个编号异常可由同区其余 9 个节点无缝兜底 |
| <strong>YouTube <code>送中(CN)</code></strong> | 无忧链接 7/18 21:47（<code>HKG-01</code>）；光速云 70 节点（新加坡与台湾几乎全送中） | YouTube 归属地被识别为中国大陆 | — | <strong>IP 广播库污染风险</strong>：大量大陆用户开启手机位置权限或 YouTube App 定位上报导致机房 IP 位置数据库被谷歌修正为 CN，导致无法关闭广告或使用后台播放/特定区内容 |

### 2. 统计学启示：为什么“有轻微长尾异常的全量测速”反而更值得参考？

在一个包含 50 至 70 个跨洲际节点的真实商业订阅池中，由于海外上游机房维护、BGP 路由临时收敛、上游防攻击清洗或单个落地 IP 被目标流媒体风控，<strong>任意时刻存在 2%–5% 的单节点速率波动或阶段性送中属于物理与商业系统的正常熵增</strong>。
- 当一份评测全量扫描 62 或 70 个节点，既拍出主流香港节点 375–554 MB/s 的健康区间，又坦然把台湾02 `0.00B`、美国02 `1.60KB`、新加坡 `SIN-02` `17.59KB` 和 `HKG-01 送中(CN)` 摆在台面上时，说明这份数据<strong>没有经过人为删减与造假美颜</strong>。
- 相反，对于消费者而言，看到异常样本后的正确决策动作不是恐慌“所有节点都不能用”，而是检查：<strong>第一，异常节点占总节点池的比例是否可控？第二，同一个目标地区（如香港、新加坡、美国）是否配置了足够多的平行节点供手动或自动切换（如 URLTest 测速组）？第三，是否准备了另一家不同上游的小额不限时备用套餐作为极端断网时的兜底？</strong>

---

## 八、2026-10-19 五地区 85 条纯文字记录的客观使用规范

除了上述 24 张截图，站内还收录了 <code>text-records-2026-10-19</code> 批次的 <strong>85 条文字测速记录</strong>（涵盖 17 个品牌 × 香港、台湾、新加坡、日本、美国 5 个地区，其中隐形人 5 条字段记录为 <code>None</code>，其余 16 家共 80 条具备具体延迟与下载参考值）。阅读这组数据时务必遵守三条红线：

1. <strong>必须明确其为 <code>non_peak_hours</code>（非晚高峰）与 <code>user_supplied</code>（用户整理提供）</strong>：85 条数据没有任何原始测速图片核对并发线程、后端机房和具体协议，不可用来推翻带时间戳截图的结论。在数据完整性层面，该批覆盖了 17 个品牌（光速云、暮光加速、飞猫云、微风网络、星岛梦、隐形人、U1S1、唯兔云、小明 Cloud、二猫云、无忧链接、Firefly、灵猫网络、一翻云、SOGO云、闪跃、全球云），其中隐形人在五个地区上的延迟与下载字段均严谨记录为 <code>None</code>（缺失不补填），实际具备数值参考的为 16 个品牌共 80 条记录。
2. <strong>主要用于观察跨品牌五地区物理延迟轮廓</strong>：在非晚高峰环境下，16 家具备数值的记录表现出了高度一致的地理梯度——香港集中于 <strong>21–27 ms</strong>（429–548 Mbps，其中仅小明 Cloud 为 429 Mbps，其余多集中于 477–548 Mbps）、台湾集中于 <strong>31–41 ms</strong>（100–135 Mbps）、新加坡集中于 <strong>36–46 ms</strong>（287–445 Mbps）、日本集中于 <strong>53–67 ms</strong>（105–150 Mbps）、美国集中于 <strong>123–180 ms</strong>（12–30 Mbps）。这组数字再次印证了跨地区物理距离对带宽延迟积（BDP）的天然约束：香港和新加坡吞吐普遍高出美西十倍以上，而台湾与日本受限于部分测试样本落点及单线程/中转策略分布，非晚高峰吞吐多落在 100–150 Mbps 区间。一旦你发现某品牌在自己家里实测香港延迟高达 150 ms 或美国只有 20 ms（通常意味着假节点、绕路或节点标签错误），就可以用这组基准线快速察觉异常。
3. <strong>结合原始截图与指标工具联动验证</strong>：遇到任何指标看不懂或想交叉检索具体品牌的 24 张原图细节，请直接联动站内工具与原始中心。尤其是对于只出现在 10/19 文字表中而缺少原始截图的品牌（例如暮光加速、Firefly、闪跃以及数值缺失的隐形人），消费者在决策时应保持更高的审慎度，优先通过月付实测补齐本人本地晚高峰样本。

---

## 九、家庭宽带自检与原图防篡改核验操作规范

阅读完实验室机房的 24 张截图与 85 条基准文字记录后，用户最终要回答的问题仍是：“这套机场在我自己家的宽带、路由器和电脑上究竟好不好用？”为了打通“实验室观测数据”到“个人本地实测”的最后一公里，建议按以下四步执行本地验证与原图核验：

1. <strong>原始图片完整性与哈希校验（SHA-256 只读归档）</strong>：机场塔的 24 张原始测试图片全部保留原始像素分辨率与文件哈希值（SHA-256），未做涂抹、裁剪或速度栏美颜处理。当你在站内 [事实与原始证据中心](/evidence/) 打开任意图片时，可先查看底部的工具版本号、并发线程标记与时间置信度，若发现可信云 <code>review-required</code> 或光速云 MiaoKo <code>no-printed-timestamp-file-mtime-only</code> 提示，应主动在脑中调低其时段权重，避免误当晚高峰定论。
2. <strong>剔除家庭本地 Wi-Fi 与低性能路由器瓶颈</strong>：许多用户自测跑不满百兆时，把原因直接归咎于机场节点，实际上家庭网络中存在三个常见内耗点——2.4GHz Wi-Fi 同频干扰、光猫未改桥接导致的双重 NAT 缓冲膨胀，以及老旧硬路由在开启代理加密转发（尤其是高加密算法或 sing-box/Mihomo 规则匹配）时 CPU 跑满。正式给机场下结论前，建议先用网线直连电脑或使用性能充足的终端在本地测速对比，排除局域网内耗。
3. <strong>观察跨日抖动（Jitter）与连续丢包而非峰值瞬间</strong>：在晚高峰 20:30–22:30 连续三天进行实际网页首开、AI 流式回复和 4K 视频拖动测试。如果某个节点白天或刚连上前 10 秒能跑 300 Mbps，但连续观看 5 分钟就频繁断流、或者延迟在 25 ms 与 600 ms 之间剧烈跳动，说明该节点存在严重抖动或跨境拥塞，实际可用性远不如“稳定维持 80 Mbps、延迟恒定在 35 ms”的低抖动节点。
4. <strong>建立个人“故障对照与切换预案”</strong>：参考无忧链接（SIN-02 异常 + HKG-01 送中）、微风网络（台湾02 0.00B）和光速云（美国02 1.60KB）揭示的长尾故障规律，在 Mihomo/Clash 客户端中为香港、新加坡、日本、美国四个常用地区分别配置自动测速组（URLTest）或故障转移组（Fallback），并常备一份不同品牌的不限时流量包。当主力机场某条区域线路出现短暂抽风或送中时，一秒切换即可保障核心工作不断线。

### 性能观测二级研究专题与工具直达

- <strong>核心证据库与单品牌深度档案</strong>：[前往事实与原始证据中心（浏览全部 24 张原图）](/evidence/) · [光速云三源性能档案](/observatory/guangsuyun/) · [历史测速档案库](/observatory/history/)
- <strong>时段与运营商专题</strong>：[20:00–23:00 晚高峰性能研究](/observatory/peak-hours/) · [不同时间段性能变化规律](/observatory/time-slots/) · [三网运营商差异研究](/observatory/isp-research/) · [节点可用率计算规则](/observatory/availability/)
- <strong>指标工程与反造假方法论</strong>：[网络延迟与 RTT 比较](/observatory/latency/) · [下载速度与带宽辨析](/observatory/speed/) · [网络抖动研究](/observatory/jitter/) · [丢包率对体验的影响](/observatory/packet-loss/) · [测速方法规范](/observatory/methodology/) · [测速截图可信度判断](/observatory/credibility/) · [网络性能指标百科](/observatory/metrics/)
- <strong>交互核查工具</strong>：[网络性能指标解释器](/tools/#metric-explainer) · [历史性能查询工具](/tools/#history-query) · [品牌证据查询](/tools/#evidence-lookup)

<FaqAccordion :items="[
  { q: '机场塔性能观测中心（Signal Observatory）为什么不把所有机场排成一张总速度榜？', a: '因为站内 24 张原始截图与 85 条文字记录分别出自不同日期、不同并发线程（单线程、6线程、32线程）、不同后端带宽（2Gbps、5Gbps、9Gbps）以及不同代理协议（Shadowsocks、VLESS、AnyTLS），强行混排在统计学上无效，甚至会严重误导家庭宽带用户。' },
  { q: '站内四层性能证据档案具体是如何划分可信边界的？', a: '本站按来源与验证属性划分为四层：2026-07-18/19 补充实测（含无忧链接双晚高峰图与微风网络图）、2026-08-11 同批 16 机场原始图（含可信云缺年月日 review-required 标记）、2026-08-19 光速云 5 张 MiaoKo 图（无图内打印时间戳，归为 user_supplied）以及 2026-10-19 非晚高峰 85 条纯文字参考记录（无截图）。' },
  { q: 'MAI-TEST-BOT 与 MiaoKo（喵速）两套测速工具在测试结果上有哪些关键差异？', a: '8/11 批次中 14 家使用的 MAI-TEST-BOT 2.0.0-dev 运行于珠海联通 5Gbps 32线程环境、测试协议为 Shadowsocks 并输出延迟、吞吐及 UDP/NAT 字段；而喵速 4.7.0 / SC-2.3.1 在 7/18-19 与光速云批次中分别使用了珠海联通 9Gbps（32线程/单线程）与三省 2Gbps（6线程），测算了 VLESS、AnyTLS 与流媒体解锁细节。' },
  { q: '测速图里的 TLS RTT 和 HTTPS Ping（网页延迟）有什么本质区别？', a: 'TLS RTT 仅测量 TCP 建连与 TLS 握手往返耗时（反映物理距离和跨境路由效率）；HTTPS Ping 则包含完整 HTTP 请求与首字节返回耗时（叠加了服务器转发开销、拥塞丢包重传与协议握手延迟）。例如河北联通测光速云时 TLS RTT 为 53-102ms，但 HTTPS 延迟在大量节点飙升至 1000-1800ms。' },
  { q: '为什么只有印有 20:00-23:00 CST 时间戳的截图才能认证为晚高峰样本？', a: '晚高峰是我国民用宽带国际出口与中转入口负载最高的时段。站内仅无忧链接（21:40/21:47 CST）、U1S1（22:33 CST）、极连云（22:46 CST）和宇宙云（21:04 CST）具备明确晚高峰打印时间戳；凌晨 0 点至 1 点或白天 8 点至 19 点的截图不能等同于晚高峰负载表现。' },
  { q: '可信云在 2026-08-11 批次的截图为什么被标为 review-required？', a: '因为可信云原始截图底部只清晰打印了时分秒（15:32:35 CST），未完整打印年月日，其日期系根据同批次打包时间推断（date-inferred-from-batch-time-visible-in-image），故风险台账 evt-009 与证据库将其标记为待复核。' },
  { q: '光速云那 5 张 MiaoKo 截图为什么没有被直接归入“晚高峰实测”？', a: '光速云 5 张 MiaoKo 截图（长沙电信、广西移动、河北联通及珠海联通 70 节点双图）均未在图内打印测试日期与具体时钟，仅在文件修改时间上显示 2026-08-19，因此归入 user_supplied 与 unknown 时段，只作三网拓扑与异常采样参考，不作晚高峰定论。' },
  { q: '为什么站内截图把台湾02 0.00B、新加坡 SIN-02 17.59KB 和美国02 1.60KB 也完整保留下来？', a: '只展示全绿高速节点属于典型的幸存者偏差。保留 0B 断流、KB 级极慢节点及 YouTube 送中(CN) 记录，才能真实反映节点池的长尾可用率、单节点维护响应与业务容灾必要性。' },
  { q: '同一个机场在长沙电信、广西移动和河北联通下的表现为什么差异这么大？', a: '国内跨省骨干网调度与运营商国际/中转入口路径不同。在光速云 62 节点 Shadowsocks 同源测试中，长沙电信香港专线均值 35.35-42.57 MB/s、HTTPS 81-111ms；而河北联通跨省后香港专线 TLS RTT 翻倍至 53-102ms、HTTPS 延迟飙升至 210-1347ms，均速降至 18.90-35.93 MB/s。' },
  { q: '2026-10-19 的 85 条五地区测速文字记录能用来决定哪家机场更快吗？', a: '不能作为唯一决定依据。该组记录共覆盖 17 家品牌（含隐形人字段为 None）在非晚高峰（non_peak_hours）下的 5 个地区延迟与下载参考值，且没有原始图片佐证，仅用于观察各地区物理延迟基线与闲时参考。' }
]" />
