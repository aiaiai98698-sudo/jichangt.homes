---
title: 网络性能指标百科：RTT、Ping、Mbps、MB/s 与 NAT 类型｜机场塔
shortTitle: 网络性能指标百科
description: 一站式查清代理测速中出现的全量工程术语与真实算例：ICMP Ping、TLS RTT vs HTTPS Ping 延迟差异、Mbps vs MB/s 八倍换算、BDP 带宽延迟积、Jitter/丢包、UDP NAT 类型与送中(CN)标记。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 测速截图里的 TLS RTT 和 HTTPS Ping（网页延迟）为什么经常相差 3 到 5 倍甚至 10 倍？
    a: 因为两者探测的是网络协议栈完全不同的阶段。TLS RTT 仅计算完成传输层及 TLS 加密握手所需的往返时间，主要受物理地理光程和中转跳数影响；而 HTTPS Ping 衡量的是发起完整海外 HTTPS 请求到收到首字节响应（TTFB）的总耗时，叠加上了代理封装、远端 DNS 解析、目标站建连以及排队重传延迟。例如光速云长沙电信香港专线 TLS RTT 20–31ms 而 HTTPS 81–111ms（约 3.5 倍）；但河北联通跨省拥塞下，TLS RTT 为 53–102ms，HTTPS 却飙升至 210–1347ms（甚至 1000–1800ms）。
  - q: 为什么宽带运营商写“1000M（1000 Mbps）”，测速图上却只显示 100 多 MB/s？
    a: 这是比特率（Mbps，小写 b）与字节率（MB/s，大写 B）的 8 倍单位换算差异。1 Byte = 8 bits，因此 1 MB/s = 8 Mbps。一条 1000 Mbps 的千兆宽带，理论极限字节速率是 1000 ÷ 8 = 125 MB/s，扣除 TCP/IP 与代理协议封装开销后，实测跑出 110–118 MB/s 就已经跑满了千兆家庭宽带。同理，10/19 文字表中的 529 Mbps 约合 66.1 MB/s，而微风 9Gbps 机房测出的 546 MB/s 则约合 4368 Mbps。
  - q: 什么是 BDP（带宽延迟积），它为什么能解释美国节点单线程很难跑满高带宽？
    a: BDP（Bandwidth-Delay Product）等于链路可用带宽乘以往返延迟（RTT），代表单条 TCP 连接在未收到确认前必须在管道里“在途飞行”的数据量。若两条线路都有 500 Mbps 带宽，香港（RTT 25ms）只需约 1.56 MB 的 TCP 窗口即可填满管道；而跨洋到美西（RTT 160ms）则需要 10 MB 以上的连续窗口且对单次丢包极为敏感。这就是为什么 10/19 非晚高峰记录中香港普遍达 477–548 Mbps，而美国受物理光程约束多落在 12–30 Mbps。
  - q: 测速图里的 UDP NAT 类型（如 FullCone、RestrictedCone、Symmetric）对日常使用有什么影响？
    a: 网页浏览和 4K 视频主要走 TCP，受 NAT 类型影响极小；但实时语音/视频通话（Telegram Call、Discord）、联机游戏（Switch/PS5/PC P2P 组队）以及基于 QUIC 的 HTTP/3 与 Hysteria 2 协议则高度依赖 UDP 穿透。FullCone（全锥形）穿透成功率最高，RestrictedCone（受限锥形）次之，Symmetric（对称型）或 Unknown（未识别/被阻断）则最容易导致联机失败或语音卡顿。
  - q: 看到截图里出现“送中(CN)”、“仅APP(HK)”或“1x 倍率”分别意味着什么？
    a: “送中(CN)”指海外落地 IP 因位置数据库被谷歌修正为中国大陆归属，导致 YouTube 看不到海外推荐流、无法去除大陆区屏蔽或丧失后台播放（如无忧 HKG-01 与光速云 70 节点图新加坡/台湾 YT）；“仅APP(HK)”指该香港节点屏蔽了 OpenAI 网页版访问，仅手机端 App 可调用；“1x 倍率”则指套餐面板按实际消耗流量 1:1 扣费，不额外加倍扣减。
---

# 网络性能指标百科：读懂每一项测速参数

> <strong>观测核心（Answer-First）</strong>：正确解读机场塔（<code>jichangt.homes</code>）24 张原始截图与 85 条文字记录的前提，是掌握 <strong><code>1 MB/s = 8 Mbps</code></strong>、<strong><code>TLS RTT ≠ HTTPS Ping</code></strong>、<strong><code>BDP（带宽延迟积）</code></strong> 以及 <strong><code>UDP NAT</code> 与业务风控标签</strong> 的真实物理含义。不理解指标量纲，就会把 <code>100 Mbps</code> 当成 <code>100 MB/s</code>，或把控制面握得上手的 <code>0.00B</code> 假在线节点误判为正常可用。

<ToolMetricExplainer />

---

## 一、测速图全量工程术语速查百科

在 `MAI-TEST-BOT 2.0.0-dev`、`MiaoKo / 喵速`（`4.3.3 / 4.7.0 / SC-2.3.1`）以及第三方客户端面板中，最核心的 12 项技术指标可分为<strong>延迟类、吞吐类、传输质量类与协议风控类</strong>四大阵营：

### 1. 延迟与响应类指标（单位：毫秒 <code>ms</code>）

| 指标名称 | 英文全称与测试层级 | 物理决定因素 | 站内实证参考与诊断阈值 |
|---|---|---|---|
| <strong>ICMP Ping</strong> | Internet Control Message Protocol 往返时间（网络层 L3） | 仅测本地到国内入口服务器之间的光缆距离，不经过代理协议栈 | <strong>不能代表代理真实速度</strong>；许多机场禁 ping 或与实际落地完全脱节 |
| <strong>TCP Ping / RTT</strong> | Transmission Control Protocol 建连握手往返（传输层 L4） | 测量发送 <code>SYN</code> 到收到 <code>SYN-ACK</code> 的耗时；常被中转入口机本地代答 | 若国内中转机直接应答，可能显示 15ms 绿字，却掩盖后半段跨境断流 |
| <strong>TLS RTT</strong> | Transport Layer Security 加密握手往返（表示层/安全层） | 物理光程 + 国内中转路由跳数 + 隧道握手效率 | 长沙电信测光速云香港专线为 <strong><code>20–31 ms</code></strong>；河北联通升至 <strong><code>53–102 ms</code></strong>；美西跨洋底噪通常 <strong><code>130–220 ms+</code></strong> |
| <strong>HTTPS Ping / TTFB</strong> | 完整 HTTPS 请求至首字节返回延迟（应用层 L7） | <code>TLS RTT</code> + 代理封装 + 海外 DNS 解析 + 目标站响应 + 丢包重传排队 | 健康态约为 TLS RTT 的 3–5 倍（如长沙电信 <code>81–111 ms</code>）；<strong>一旦突破 <code>1000 ms</code>（如河北联通 <code>210–1347 ms</code>、无忧 SIN-02 <code>1631 ms</code>），网页与 AI 必然出现明显白屏停顿</strong> |

### 2. 吞吐与带宽类指标（<code>Mbps</code> vs <code>MB/s</code>）

- <strong>比特率 <code>bps / Kbps / Mbps / Gbps</code>（Bit per second，小写 <code>b</code>）</strong>：通信行业与宽带运营商的通用计量口径。家用“千兆宽带”即 <code>1000 Mbps</code>，站内测试机房后端写的 `2Gbps`、`5Gbps`、`9Gbps` 也全部采用比特口径。2026-10-19 文字表（`performance.json`）中的下载数值同样采用 `Mbps`（如香港 429–548 Mbps）。
- <strong>字节率 <code>B/s / KB/s / MB/s</code>（Byte per second，大写 <code>B</code>）</strong>：文件下载器以及 `MAI-TEST-BOT`、`MiaoKo` 测速软件主表格采用的计量口径（部分 MiaoKo 图表直接简写为 `MB`、`KB` 或 `0.00B`）。
- <strong>铁律换算算式</strong>：因为计算机存储中 `1 Byte = 8 bits`，所以：
  ```text
  1 MB/s = 8 Mbps     （或 1 Mbps = 0.125 MB/s）
  1 Gbps = 1000 Mbps = 125 MB/s（物理层极限，扣除协议开销约 110–118 MB/s）
  ```
- <strong>真实算例演示</strong>：
  - <strong>算例 A（家用千兆 vs 9Gbps 机房）</strong>：微风网络在珠海联通 <code>9Gbps</code> 32 线程下香港均速达到 <code>468.91–546.20 MB/s</code>（换算为比特率高达 <code>3751–4370 Mbps</code>），远远超出普通家庭 `300M–1000M`（极限仅 `37.5–125 MB/s`）的入户物理天花板，因此家用宽带不可能直接跑出 500 MB/s。
  - <strong>算例 B（10/19 文字表 vs 长沙电信 2Gbps）</strong>：10/19 文字记录中光速云非晚高峰香港为 <code>529 Mbps</code>（<code>529 ÷ 8 ≈ 66.1 MB/s</code>）；而光速云在长沙电信 2Gbps 6 线程图中的均速为 <code>35.35–42.57 MB/s</code>（乘以 8 约合 <code>283–341 Mbps</code>）。两者都属于正常专线百兆级以上可用表现，仅因并发与后端不同而处于不同数值区间。
  - <strong>算例 C（KB 级故障识别）</strong>：无忧链接 `SIN-02` 为 <code>17.59 KB/s</code>（乘以 8 仅 <code>140.7 Kbps ≈ 0.14 Mbps</code>），光速云 `美国 02` 为 <code>1.60 KB/s</code>（仅 <code>0.0128 Mbps</code>），相比正常网页加载所需的数 Mbps，基本属于彻底丧失数据可用性。

### 3. 传输动力学核心概念：BDP（带宽延迟积）、抖动（Jitter）与丢包（Packet Loss）

#### (1) 带宽延迟积（BDP, Bandwidth-Delay Product）与算例

很多用户疑惑：“同样买了一家机场，为什么香港跑 500 Mbps，换到美国节点一下子掉到 18 Mbps？是不是美国服务器太差？”用工程公式 <strong>BDP</strong> 一算便知原因：

```text
BDP (Bytes) = 链路带宽 (bps) × 往返延迟 RTT (秒) ÷ 8
```

该公式计算的是在任意瞬间，为了把整条通信管道塞满数据（让发送端不等确认一直发包），单条 TCP 连接至少需要的“在途飞行缓冲窗口（TCP Receive/Send Window）”。
- <strong>香港算例</strong>（参考 10/19 香港基线：带宽取 <code>500 Mbps</code>、RTT 取 <code>22 ms = 0.022 s</code>）：
  `BDP = 500,000,000 × 0.022 ÷ 8 = 1,375,000 Bytes ≈ 1.31 MB`。普通系统默认 TCP 窗口（通常 2MB–4MB）轻松覆盖，因此单流或少线程极易跑满数百兆。
- <strong>美国跨太平洋算例</strong>（参考 10/19 美国基线：RTT 取 <code>160 ms = 0.160 s</code>）：
  如果想要跑满同样的 `500 Mbps`，`BDP = 500,000,000 × 0.160 ÷ 8 = 10,000,000 Bytes ≈ 9.54 MB`！这要求发送端与接收端都开启极大窗口扩展（TCP Window Scaling），且路径上几乎不能丢包；一旦高延迟下发生哪怕 <code>0.5%</code> 丢包，标准 TCP 拥塞窗口就会瞬间减半退避，导致单流速率自然回落至 `12–30 Mbps` 区间（这与 `performance.json` 中 16 家品牌非晚高峰美国区间 <code>12–30 Mbps</code> 完全吻合）。若想在跨洋高延迟下跑出 <code>313–370 MB/s</code>（如光速云珠海 9Gbps 美国节点图），则必须依靠 <code>32 线程并发聚合</code> 来把 32 个窗口叠加起来。

#### (2) 抖动（Jitter）与丢包率（Packet Loss）

- <strong>网络抖动（Jitter）</strong>：连续多次测得延迟之间的绝对波动幅度（例如连续 5 次 HTTPS 请求分别为 90ms、95ms、420ms、88ms、610ms，平均看似不高，但抖动极大）。在 <a href="/tools/#metric-explainer">指标解释器</a> 工程规范中，当 <code>jitter &gt; 30 ms</code> 时，语音通话会出现电流断续，AI 流式吐字会出现明显顿挫；而若像河北联通部分节点出现 TLS 53–102ms 到 HTTPS 210–1347ms 的剧烈离散，更是典型的尾部高抖动。
- <strong>丢包率（Packet Loss）</strong>：发送出去的数据包未能按时抵达对端而被重传或丢弃的比例。在工程警戒线中，<code>loss &gt; 2%</code> 就会让 TCP 吞吐断崖下跌，同时导致 SSH 终端按键无响应或实时游戏人物瞬移掉线。

### 4. UDP NAT 类型与业务风控专有术语

| 术语 / 标签 | 详细工程含义 | 常见出现场景与影响判断 |
|---|---|---|
| <strong><code>FullCone</code>（全锥形 NAT）</strong> | 一旦内网地址端口映射到公网出口，任何外部主机均可主动向该映射端口回包 | <strong>最高等级穿透能力</strong>：最利于 Telegram 语音/视频、P2P 联机（Switch/PS5）、WebRTC 会议及游戏加速 |
| <strong><code>RestrictedCone / PortRestricted</code></strong> | 限制锥形 / 端口限制锥形：仅允许之前主动发过包的目标 IP（及特定端口）回传数据 | 日常应用大多可用，部分严格 P2P 联机房间可能难以直连做房主 |
| <strong><code>Symmetric</code>（对称型 NAT）</strong> | 对每个不同的外部目标地址/端口都会重新分配不同的公网映射端口 | P2P 穿透难度极大，语音易接通失败或走服务器中继延迟升高 |
| <strong><code>Unknown</code> / UDP 不可用</strong> | 测速端当次未能识别出 NAT 类型，或机场代理节点关闭了 UDP 转发 | 看网页/4K 视频无影响，但 <strong>QUIC/HTTP3、WireGuard 嵌套、游戏与部分语音通话会直接失败</strong> |
| <strong><code>送中(CN)</code></strong> | 海外节点 IP 的 GeoIP / Google 定位库被污染修正为中国大陆（CN）归属 | YouTube 无法屏蔽特定大陆广告策略、失去后台播放与海外个性化推荐，或被谷歌系产品误判地区（实拍见于无忧 `HKG-01` 及光速云 70 节点新加坡/台湾） |
| <strong><code>仅APP(HK)</code></strong> | 目标 AI 平台（如 OpenAI）对该香港 IP 仅放行移动端 App API，拦截浏览器网页端访问 | 香港节点在光速云实测中普遍出现此现象；电脑端网页访问 ChatGPT 需切至新加坡、日本或美国节点 |
| <strong><code>ALISG</code> / 解锁标签</strong> | 如香港 TikTok 仅部分节点解锁并标识出 <code>ALISG</code>（阿里新加坡等上游广播归属） | 表明该节点虽标称香港入口，但特定流媒体分流或 IP 广播库归属新加坡区域 |
| <strong>流量倍率（<code>1x</code> 等）</strong> | 服务端后台统计扣减账户流量的乘数系数 | <code>1x</code> 表示消耗 1GB 真实流量面板即扣 1GB（光速云/星岛梦/唯兔云/无忧/灵猫网络已标 <code>1x</code>）；全库尚有 28 家未明示倍率记为 <code>null</code> |

---

## 二、站内真实数据算例对照表（指标联动综合判读）

为了帮您把上述所有术语融会贯通，下表直接调取 `data/measurements.json` 与 `data/evidence.json` 中的五组典型实测数据，展示如何同步看懂“延迟比、换算速率、异常定性”：

| 样本来源（后端环境） | 节点/地区 | TLS RTT / HTTPS | 图内均速（及 Mbps 换算） | 比值与异常工程判读 |
|---|---|---|---|---|
| <strong>光速云 · 长沙电信 2Gbps</strong>（6线程 SS） | 香港专线 | <code>20–31 ms</code> / <code>81–111 ms</code> | <code>35.35–42.57 MB/s</code><br>（约 <code>283–341 Mbps</code>） | HTTPS / TLS ≈ 3.6 倍，无拥塞放大，6 线程接近单用户高可用理想模型 |
| <strong>光速云 · 河北联通 2Gbps</strong>（6线程 SS） | 香港专线 | <code>53–102 ms</code> / <code>210–1347 ms</code> | <code>18.90–35.93 MB/s</code><br>（约 <code>151–287 Mbps</code>） | 跨省后 TLS 翻倍，HTTPS 尾部突破 1000ms，说明持续看视频够用但网页小请求滞后 |
| <strong>光速云 · 珠海联通 9Gbps</strong>（32线程 VLESS） | 美国 02 异常 | <code>280 ms</code> / <code>1142 ms</code> | <strong><code>1.60 KB/s</code></strong>（<code>0.0128 Mbps</code>） | 同图美国多节点跑 313–370 MB/s，唯美国 02 彻底落入 KB 级假通区，必须绕开 |
| <strong>微风网络 · 7/19 18:38 9Gbps</strong>（32线程 Vless） | 台湾 02 异常 | <code>213 ms</code> / <code>1453 ms</code> | <strong><code>0.00 B/s</code></strong>（<code>0 Mbps</code>） | 控制面握手返回 213ms，数据面完全归零，属于典型假在线死节点 |
| <strong>无忧链接 · 7/18 21:40 9Gbps</strong>（32线程 Vless） | 新加坡 SIN-02 | <code>123 ms</code> / <strong><code>1631 ms</code></strong> | <strong><code>17.59 KB/s</code></strong>（<code>0.14 Mbps</code>） | TLS RTT 与正常新加坡无异，但 HTTPS 延迟达 1.63 秒且速度跌至 KB 级，暴露晚高峰单点阻塞 |

### 五地区物理延迟基线与单流速率工程对照（源自 10/19 非晚高峰 85 条档案）

除了上述单节点微观测算，结合站内 `data/performance.json` 中 <code>2026-10-19</code> 非晚高峰五地区记录（共 17 个品牌 × 5 地区，其中隐形人 5 项全为 <code>null</code>，实际留有数值为 16 家共 80 条记录），还可以建立一套用于日常快速判伪的<strong>区域物理延迟与 BDP 基线表</strong>。一旦您自己家里的测试读数严重偏离下表的地理物理范围，往往提示存在节点绕路、虚假标注地区或本地测试配置异常：

| 目标落地地区 | 站内 10/19 非晚高峰延迟区间 | 站内 10/19 非晚高峰下载区间 | 对应字节速率折算（÷8） | 物理光程与 BDP 工程解读 |
|---|---|---|---|---|
| <strong>香港（HK）</strong> | <code>21–27 ms</code> | <code>429–548 Mbps</code> | 约 <code>53.6–68.5 MB/s</code> | 紧邻华南出海口，BDP 极小（约 1.3–1.8 MB），常规窗口即可轻松拉高吞吐；若本地测得香港延迟超 150ms 需排查是否跨省绕路或节点假标 |
| <strong>台湾（TW）</strong> | <code>31–41 ms</code> | <code>100–135 Mbps</code> | 约 <code>12.5–16.9 MB/s</code> | 地理延迟略高于香港；部分台湾商业上游单线带宽控制偏保守，实际百兆出头即可满足 4K 流媒体与动画站点需求 |
| <strong>新加坡（SG）</strong> | <code>36–46 ms</code> | <code>287–445 Mbps</code> | 约 <code>35.9–55.6 MB/s</code> | 东南亚核心网络枢纽，海缆直达与中转效率高，综合兼具低延迟（&lt;50ms）与三四百兆吞吐，是替代香港做 AI 访问的主力区 |
| <strong>日本（JP）</strong> | <code>53–67 ms</code> | <code>105–150 Mbps</code> | 约 <code>13.1–18.8 MB/s</code> | 受东亚海底光缆绕行与部分日区上游策略影响，非晚高峰文本区间集中在百兆至百五十兆级，重点留意晚高峰是否产生丢包 |
| <strong>美国（US）</strong> | <code>123–180 ms</code> | <code>12–30 Mbps</code> | 约 <code>1.5–3.8 MB/s</code> | 跨越太平洋光缆往返物理下限即在 120ms 以上；高延迟下 BDP 急剧放大，单流极易受轻微丢包制约而回落至十几到三十 Mbps（注：若有人测出美国节点仅 25ms，几乎必为假节点或本地回环） |

---

## 三、深度工程补充：缓冲膨胀（Bufferbloat）、TCP 退避与协议开销

在实验室机房之外，许多家庭宽带用户常常困惑：“为什么我的宽带是 500 Mbps、机场在测速图上也表现正常，可家里一有人在电视或电脑上全速下载，我这边和 AI 对话或打游戏延迟就瞬间暴涨 500 毫秒？”这里涉及到两个极易被忽略的底层性能指标机制：

### 1. 缓冲膨胀（Bufferbloat）与排队延迟失控

无论是家庭里的运营商光猫、低端家用路由器，还是机场超售节点所经过的中转交换机，网络设备为了防止突发流量直接丢包，通常都会内置一定容量的数据包缓存队列（Buffer）。当链路处于轻负载时，队列几乎是空的，数据包即到即走，<code>TLS RTT</code> 和 <code>HTTPS Ping</code> 都很低；但当某个大流下载把线路带宽完全塞满（100% 占用）时，后续的新建请求（例如你发送的一条 AI 提问数据包）就会被塞进一个已经装满几兆字节数据的庞大队列尾巴里慢慢排队。

这种“带宽看似跑满了，实则排队延迟暴增几百上千毫秒”的现象在网络工程上称为<strong>缓冲膨胀（Bufferbloat）</strong>。这也是为什么在光速云珠海联通 <code>9Gbps 32 线程</code> 高并发压测图中，香港节点虽然跑出了 <code>375–424 MB/s</code> 的极高吞吐，但其伴随的 <code>TLS RTT</code> 却上升到 <code>108–217 ms</code>、<code>HTTPS 延迟</code> 上升到 <code>433–1172 ms</code>——正是因为 32 个高并发下载流把队列打满，客观抬高了同时刻的探测往返时间。因此日常使用中，建议保留 10%–15% 的带宽余量或避免在单台设备上边全速 BT/网盘下载边进行实时交互。

### 2. 加密封装开销与有效净荷比（Goodput vs Throughput）

你在测速工具上看到的数值（如 `500 Mbps`）与操作系统任务管理器网卡曲线之间往往存在 `5%–12%` 的偏差。这是因为任何跨境代理数据包都要经过层层“套娃”封装：原始应用数据外层要加上 HTTP/TLS 头部、TCP 头部（20 字节）、代理协议加密载荷及验证标签（如 Shadowsocks AEAD 的 16 字节认证 Tag 或 VLESS 外层 TLS 记录头）、最外层再套上 IP 头部与以太网帧头。如果同时在老旧无线路由器上运行高复杂度加密转发，路由器单核 CPU 跑满 100% 就会直接成为新的限速瓶颈，把千兆宽带卡死在 100–200 Mbps 之间。此时换用硬件性能更强的桌面终端或 x86 / ARM64 高主频 <a href="/clients/openwrt/">OpenWrt 软路由</a>，才能真正释放物理线路指标。

---

## 四、分场景消费决策步骤：不同需求该紧盯哪几个指标？

不同用户花钱买机场的目的差异巨大，不必在购买时强求所有指标全部满分，只需按以下四类常见场景对号入座：

1. <strong>场景 A：重度网页查阅、开发查文档、AI 编程助手（ChatGPT / Claude / Gemini）</strong>
   - <strong>必盯指标</strong>：<strong><code>HTTPS Ping</code>（越接近 <code>80–250 ms</code> 越好，严防破 <code>1000 ms</code>）</strong>、<strong><code>丢包率</code></strong>、以及节点池的 <strong>AI 区域限制标签</strong>（避开香港 <code>仅APP(HK)</code>、确认新加坡/日本/美国真实解锁情况）。
   - <strong>可放宽指标</strong>：无需追求 `300+ MB/s` 极限峰值，稳定 `20–50 Mbps` 即可秒出代码流式输出。
2. <strong>场景 B：4K/8K 高码率流媒体（YouTube / Netflix / Disney+）</strong>
   - <strong>必盯指标</strong>：<strong>稳定下行速率（至少持续稳定在 <code>40–80 Mbps</code> 即 <code>5–10 MB/s</code> 以上）</strong>、<strong>低抖动防断流</strong>，以及严查是否 <strong><code>送中(CN)</code></strong>（参考无忧 <code>HKG-01</code> 与光速云新加坡/台湾 YT 送中记录）。
   - <strong>可放宽指标</strong>：对 TLS RTT 是否是 20ms 还是 60ms 不敏感，多缓冲几百毫秒对看电影毫无体感差别。
3. <strong>场景 C：海外语音通话、实时视频会议、联机游戏加速</strong>
   - <strong>必盯指标</strong>：<strong><code>UDP 转发可用性</code>（优先 <code>FullCone</code>）</strong>、<strong><code>Jitter（抖动 < 30ms）</code></strong>、<strong><code>Packet Loss（< 1%–2%）</code></strong> 以及低底噪 <code>TLS RTT</code>。
   - <strong>可放宽指标</strong>：游戏和语音每秒仅占用几十到几百 KB/s，不需要买高吞吐测速神机，重点看 <code>MAI-TEST-BOT</code> 输出的 <code>UDP / NAT</code> 列与晚高峰丢包。
4. <strong>场景 D：Git 大仓库克隆、云盘批量备份、Docker 镜像拉取</strong>
   - <strong>必盯指标</strong>：<strong>单线程/少线程持续吞吐（参考 <code>2Gbps 6线程</code> 的 <code>30–50 MB/s</code> 级别）</strong>、<strong>节点高延迟 BDP 优化与流量倍率（优先 <code>1x</code>）</strong>。

---

## 五、指标解读避坑清单

- <strong>避坑一：把测速软件输出的 <code>0 ms</code> 当成极致神速</strong>。如果在本地用 <a href="/tools/#metric-explainer">指标解释器</a> 测出 `0 ms`，通常说明测试工具根本没有穿过海外代理，只是测中了本机回环地址 `127.0.0.1`。
- <strong>避坑二：混淆 <code>MB/s</code> 和 <code>Mbps</code> 做价格或速度对比</strong>。看到别人写“某机场跑 500”，先确认后缀是 `Mbps`（约 62.5 MB/s）还是机房 `MB/s`（约 4000 Mbps）。
- <strong>避坑三：只看 <code>TLS RTT</code> 或客户端绿字 <code>Ping</code> 选节点</strong>。如前文台湾 02（213ms / 0.00B）和河北联通（53–102ms / HTTPS 1000ms+）所示，只看基础 RTT 极易踩进“延迟低却打不开网页”的坑。
- <strong>避坑四：忽视 <code>1x</code> 流量倍率与重置周期指标</strong>。同样是低延迟高吞吐节点，如果不看 `trafficMultiplier` 和重置周期（如小明 Cloud `365天 20元 600G` 属于全年总流量而非月重置），实际账单支出可能远超预期。
- <strong>避坑五：区分指标科普纠错与品牌售后</strong>。若对站内指标定义、算例或测速字段有疑问和纠错建议，可通过机场塔编辑通道 Telegram <code>@XXFF555333</code>（非品牌官方客服）反馈；实际节点连接排障请前往对应机场官网提交工单。

---

## 六、延伸阅读与交叉验证工具

- [打开交互式网络性能指标解释器（实时换算与阈值诊断）](/tools/#metric-explainer)
- [打开流量需求估算计算器（含 AI 与倍率参数）](/tools/#traffic-estimator)
- [返回性能观测中心总览](/observatory/)
- [深入阅读：节点延迟与 RTT 比较专题](/observatory/latency/)
- [深入阅读：下载速度与带宽辨析专题](/observatory/speed/)
- [深入阅读：网络抖动与丢包影响专题](/observatory/jitter/)

<FaqAccordion :items="[
  { q: '测速截图里的 TLS RTT 和 HTTPS Ping（网页延迟）为什么经常相差 3 到 5 倍甚至 10 倍？', a: '因为两者探测的是网络协议栈完全不同的阶段。TLS RTT 仅计算完成传输层及 TLS 加密握手所需的往返时间，主要受物理地理光程和中转跳数影响；而 HTTPS Ping 衡量的是发起完整海外 HTTPS 请求到收到首字节响应（TTFB）的总耗时，叠加上了代理封装、远端 DNS 解析、目标站建连以及排队重传延迟。例如光速云长沙电信香港专线 TLS RTT 20–31ms 而 HTTPS 81–111ms（约 3.5 倍）；但河北联通跨省拥塞下，TLS RTT 为 53–102ms，HTTPS 却飙升至 210–1347ms（甚至 1000–1800ms）。' },
  { q: '为什么宽带运营商写“1000M（1000 Mbps）”，测速图上却只显示 100 多 MB/s？', a: '这是比特率（Mbps，小写 b）与字节率（MB/s，大写 B）的 8 倍单位换算差异。1 Byte = 8 bits，因此 1 MB/s = 8 Mbps。一条 1000 Mbps 的千兆宽带，理论极限字节速率是 1000 ÷ 8 = 125 MB/s，扣除 TCP/IP 与代理协议封装开销后，实测跑出 110–118 MB/s 就已经跑满了千兆家庭宽带。同理，10/19 文字表中的 529 Mbps 约合 66.1 MB/s，而微风 9Gbps 机房测出的 546 MB/s 则约合 4368 Mbps。' },
  { q: '什么是 BDP（带宽延迟积），它为什么能解释美国节点单线程很难跑满高带宽？', a: 'BDP（Bandwidth-Delay Product）等于链路可用带宽乘以往返延迟（RTT），代表单条 TCP 连接在未收到确认前必须在管道里“在途飞行”的数据量。若两条线路都有 500 Mbps 带宽，香港（RTT 25ms）只需约 1.56 MB 的 TCP 窗口即可填满管道；而跨洋到美西（RTT 160ms）则需要 10 MB 以上的连续窗口且对单次丢包极为敏感。这就是为什么 10/19 非晚高峰记录中香港普遍达 477–548 Mbps，而美国受物理光程约束多落在 12–30 Mbps。' },
  { q: '测速图里的 UDP NAT 类型（如 FullCone、RestrictedCone、Symmetric）对日常使用有什么影响？', a: '网页浏览和 4K 视频主要走 TCP，受 NAT 类型影响极小；但实时语音/视频通话（Telegram Call、Discord）、联机游戏（Switch/PS5/PC P2P 组队）以及基于 QUIC 的 HTTP/3 与 Hysteria 2 协议则高度依赖 UDP 穿透。FullCone（全锥形）穿透成功率最高，RestrictedCone（受限锥形）次之，Symmetric（对称型）或 Unknown（未识别/被阻断）则最容易导致联机失败或语音卡顿。' },
  { q: '看到截图里出现“送中(CN)”、“仅APP(HK)”或“1x 倍率”分别意味着什么？', a: '“送中(CN)”指海外落地 IP 因位置数据库被谷歌修正为中国大陆归属，导致 YouTube 看不到海外推荐流、无法去除大陆区屏蔽或丧失后台播放（如无忧 HKG-01 与光速云 70 节点图新加坡/台湾 YT）；“仅APP(HK)”指该香港节点屏蔽了 OpenAI 网页版访问，仅手机端 App 可调用；“1x 倍率”则指套餐面板按实际消耗流量 1:1 扣费，不额外加倍扣减。' }
]" />
