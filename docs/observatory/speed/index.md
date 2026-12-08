---
title: 下载速度比较：测试后端带宽与并发线程的影响｜机场塔
shortTitle: 下载速度比较
description: 深入解析代理测速中的后端带宽天花板（2Gbps vs 5Gbps vs 9Gbps）、并发线程模型（32线程 vs 6线程 vs 单线程）、BDP 带宽延迟积、协议加密开销与家用千兆宽带的真实吞吐瓶颈。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么同一家光速云在珠海联通测出 424 MB/s，在长沙电信和河北联通却只有 18–42 MB/s？
    a: 核心原因是测试后端带宽与并发线程完全不同。珠海联通截屏运行在 9Gbps 机房口与 32 线程 VLESS 环境下（物理极限约 1125 MB/s），香港节点跑出 375.35–424.21 MB/s；而长沙电信（35.35–42.57 MB/s）与河北联通（18.90–35.93 MB/s）运行在 2Gbps 6线程 Shadowsocks 环境下（物理极限 250 MB/s）。同时河北联通跨省 HTTPS 延迟高达 210–1347ms，在 6 线程下受带宽延迟积限制显著拉低了均速。
  - q: 测速图里的 MB/s 和运营商宣传的 1000M（Mbps）宽带怎么换算？
    a: 二进制字节率与网络比特率存在 8 倍换算关系，即 1 MB/s = 8 Mbps。一条家用 1000 Mbps（千兆）宽带扣除以太网/IP/TCP 协议头开销后，实际极限下载速度大约在 115–120 MB/s 左右。因此 9Gbps 机房跑出的 400–550 MB/s（相当于 3.2–4.4 Gbps）已经远超单条家用千兆宽带的物理上限。
  - q: 为什么 32 线程并发测速总是比 6 线程或单线程好看得多？
    a: 根据带宽延迟积公式 BDP = 带宽 × RTT，在高延迟长距离链路上，单条 TCP 连接会受限于拥塞窗口增长速率与微量丢包降窗；而 32 线程同时建立 32 条独立连接并行拉流，可以把单条连接的排队空隙填满，从而“掩盖”长途抖动。但用户日常看单个视频或下载单个文件往往只有 1 至 4 条连接，因此 6 线程图与单线程体验更贴近家庭真实使用。
  - q: 2026-10-19 非晚高峰文字表中，为什么香港能跑到 429–548 Mbps，美国却只有 12–30 Mbps？
    a: 在单端或低并发常规测速下，16 品牌香港节点延迟仅 21–27ms，TCP 窗口可在几十毫秒内快速撑满达到 429–548 Mbps；而美国节点延迟在 123–180ms 之间（往返耗时是香港的 6 倍左右），一旦测试时长较短或链路上存在轻微拥塞，单流窗口来不及爬升或受限于常规单端策略，吞吐就会落在 12–30 Mbps。
  - q: 家里办了千兆宽带且用了专线机场，为什么电脑测速还是跑不到 200 Mbps？
    a: 常见瓶颈通常出在本地最后一公里：第一，使用老旧百兆口路由器或穿墙后的 2.4GHz Wi-Fi；第二，光猫处于路由模式导致双重 NAT 与小内存缓冲溢出；第三，低端 ARM 硬路由同时承担 AES-GCM/VLESS 加密转发与上万条 Clash 规则匹配，导致 CPU 单核跑满 100%。排查时务必先用网线直连电脑终端实测对比。
  - q: 买机场时看到“单节点 2.5Gbps”或“不限速”宣传，是不是意味着我一个人就能独占 2.5Gbps？
    a: 不是。“单节点最高 2.5Gbps”或“2Gbps 端口”通常指该中转/落地节点物理网卡的总共享出口容量，同一时刻有几十至数百名用户共用该端口。实际分配到单名用户的体验取决于晚高峰余量、自身宽带上限及协议加密效率，绝不等于单人独享。
---

# 下载速度比较：测试后端带宽与并发线程的影响

> <strong>观测核心（Answer-First）</strong>：在代理测速报告中，“下载速度”是受测试环境操纵空间最大的指标。机场塔（<code>jichangt.homes</code>）在四批次原始档案中如实记录了三种截然不同的后端量级：<strong><code>9Gbps 32线程</code></strong>（如无忧链接 <code>392.62–554.59 MB/s</code>、微风网络 <code>468.91–546.20 MB/s</code>、光速云 <code>375.35–424.21 MB/s</code>）、<strong><code>5Gbps 32线程</code></strong>（8/11 批次 14 家 <code>MAI-TEST-BOT</code>）以及 <strong><code>2Gbps 6线程</code></strong>（光速云三省测试 <code>18.90–53.12 MB/s</code>）。<strong>离开测试机自身网卡上限、并发线程数与协议栈去单独对比“平均速度 MB/s”，在工程上毫无意义</strong>；而对普通家用千兆宽带用户而言，决定实际刷剧和下载体验的往往不是 32 线程能冲到多少百 MB/s，而是 <strong>6 线程或单流下能不能稳定跑满 100–300 Mbps（12.5–37.5 MB/s）</strong>。

<PerformanceMonitoringChart brand-slug="guangsuyun" />

---

## 一、单位换算与三档测速后端物理天花板

在看任何一张机场测速图之前，必须先完成最基础的量纲对齐。电信运营商和家用路由器界面默认使用<strong>比特率（<code>Mbps</code>，Megabits per second）</strong>，而 <code>MAI-TEST-BOT</code> 与 <code>MiaoKo / 喵速</code> 等命令行测速图默认输出<strong>字节率（<code>MB/s</code>，Megabytes per second）</strong>，两者之间的换算倍率固定为 <strong><code>1 MB/s = 8 Mbps</code></strong>（即 <code>1 Gbps = 1000 Mbps = 125 MB/s</code>）。

如果忽略了测试机本身的物理上联带宽，直接把不同机器测出来的图片摆在一起比高下，就会闹出“把 2Gbps 机器当成机场上限、把 9Gbps 机房当成家用体验”的笑话：

| 测速后端物理规格 | 理论物理层上限（换算 MB/s） | 站内对应批次与工具栈 | 站内实测典型吞吐范围 | 对比与消费解读边界 |
|---|---|---|---|---|
| <strong><code>2Gbps</code> 省网测试端</strong><br>（6 线程 · <code>Shadowsocks</code>） | <strong><code>250 MB/s</code></strong><br>（<code>2000 Mbps</code>） | <code>guangsuyun-miaoko-2026-08-19</code><br>长沙电信 / 广西移动 / 河北联通<br>（<code>喵速 SC-2.3.1</code>） | • 长沙电信香港：<code>35.35–42.57 MB/s</code>（283–341 Mbps）<br>• 广西移动新加坡：<code>50.13–53.12 MB/s</code>（401–425 Mbps）<br>• 河北联通香港：<code>18.90–35.93 MB/s</code>（151–287 Mbps） | <strong>最贴近中高端家庭宽带的日常实用参考</strong>：6 线程模拟多网页与常见下载器的真实并发，2Gbps 上限足以验证 300M–500M 家宽需求 |
| <strong><code>5Gbps</code> 珠海联通端</strong><br>（32 线程 · <code>Shadowsocks</code>） | <strong><code>625 MB/s</code></strong><br>（<code>5000 Mbps</code>） | <code>batch-2026-08-11</code> 中 14 家品牌<br>（<code>MAI-TEST-BOT 2.0.0-dev</code>） | 按节点实际容量在 <code>0–500+ MB/s</code> 之间分布，同批次包含凌晨/白天/晚高峰 | <strong>跨品牌中大型并发对照盘</strong>：所有 14 家共享同一 5Gbps 物理天花板，互相横比需叠加对齐测试时间段（如 U1S1 22:33 vs 极连云 22:46） |
| <strong><code>9Gbps</code> 珠海联通端</strong><br>（32 线程 · <code>VLESS</code>） | <strong><code>1125 MB/s</code></strong><br>（<code>9000 Mbps</code>） | <code>batch-2026-07-18-19</code>（微风、无忧）<br><code>batch-2026-08-11</code>（快狸、宇宙云）<br><code>guangsuyun</code> 70 节点双图 | • 微风网络香港：<code>468.91–546.20 MB/s</code>（峰值 <code>619 MB/s</code>）<br>• 无忧链接香港：<code>392.62–554.59 MB/s</code><br>• 光速云香港：<code>375.35–424.21 MB/s</code>（美区 <code>313–370 MB/s</code>） | <strong>高压极限压力舱</strong>：用来探测机场中转母机集群和落地出口在极限并发下的容量天花板，数值远超任何单条家庭宽带承载极限 |
| <strong><code>2026-10-19</code> 文字记录</strong><br>（<code>non_peak_hours</code>） | 未披露后端上限 | <code>performance.json</code><br>16 品牌具备数值（80 条有效记录） | • 香港：<code>429–548 Mbps</code>（53.6–68.5 MB/s）<br>• 新加坡：<code>287–445 Mbps</code><br>• 日/台：<code>100–150 Mbps</code> / 美：<code>12–30 Mbps</code> | <strong>低并发闲时速率轮廓</strong>：明显受单流或较低并发策略约束，体现地理距离对单用户测速的物理衰减 |

---

## 二、32 线程 vs 6 线程 vs 单线程：为什么线程数能把美国节点从 18Mbps 变成 370MB/s？

细心的读者在对比站内数据时，一定会发现一个极其震撼的差异：同样是<strong>光速云的美国节点</strong>，在 `2026-10-19` 文字表里显示为 <strong><code>18 Mbps</code>（约 <code>2.25 MB/s</code>）</strong>，而在珠海联通 <code>9Gbps 32线程 VLESS</code> 截图里，美国多节点却跑出了 <strong><code>313–370 MB/s</code>（合 <code>2500–2960 Mbps</code>）</strong>！两者的数字相差了整整 <strong>150 倍以上</strong>。这究竟是数据造假，还是背后存在硬核的传输层数学规律？

### 1. 带宽延迟积（BDP）与单条 TCP 流的天花板

任何跑在 TCP 协议之上的代理流（包括 Shadowsocks、Trojan、VLESS over TCP/TLS），单条连接在同一时刻允许“未经确认就发送在途”的数据量，受限于发送端拥塞窗口（<code>cwnd</code>）和接收端通告窗口（<code>rwnd</code>）。在理想状态下，一条连接要跑满目标带宽 $B$，其窗口必须至少达到 <strong>带宽延迟积（Bandwidth-Delay Product）</strong>：

$$\text{BDP (Bytes)} = \frac{\text{Bandwidth (bps)} \times \text{RTT (s)}}{8}$$

我们来代入两组真实距离的数据对比一下：
- <strong>香港节点（RTT 约 <code>25 ms = 0.025 s</code>）</strong>：若想让单条 TCP 连接跑满 <code>500 Mbps</code>，所需 BDP 约为 $500 \times 10^6 \times 0.025 / 8 \approx 1.56\text{ MB}$。因为往返只要 25 毫秒，TCP 慢启动阶段每秒能迭代 40 个 RTT 周期，窗口很快就能撑开，几秒钟内就能把单流拉满。
- <strong>美国节点（RTT 约 <code>150 ms = 0.15 s</code>）</strong>：同样想跑满 <code>500 Mbps</code>，所需 BDP 瞬间膨胀 6 倍至 <strong><code>9.38 MB</code></strong>！而且每秒只能完成不到 7 个 RTT 反馈周期。如果在长达 150ms 的跨太平洋链路上哪怕发生一次微小丢包、触发拥塞窗口减半，单条连接的窗口就会永远卡在较低水位，实际测速自然就停留在十几到二三十 Mbps（如 10/19 文字表中 16 品牌美国集体落在 <code>12–30 Mbps</code>，无忧链接 7/18 晚高峰美国 LAX 均值为 <code>12.13–18.13 MB/s</code>，微风 7/19 美国 10 节点均值为 <code>9.90–21.03 MB/s</code>）。

### 2. 32 线程如何“靠人海战术强行撑开 BDP”？

当 <code>MiaoKo / MAI-TEST-BOT</code> 开启 <strong>32 线程并发测速</strong> 时，测速端向目标节点同时建立 32 条独立的 TCP 传输流并同步拉取大文件分片：
- 就算每条跨洋连接因为 150ms 延迟只跑出 <code>10 MB/s</code>，32 条连接叠加在一起的总吞吐也能瞬间冲上 <code>320 MB/s</code>（这正是光速云珠海联通 9Gbps 32线程下美国多节点跑出 <code>313–370 MB/s</code> 的物理原理）；
- 更关键的是，<strong>32 线程具有极强的“单流抖动掩蔽效应”</strong>：如果第 7 号线程遇到了突发丢包、窗口被砍半停顿 300ms，另外 31 条线程依然在满速传输数据，最终拉平均下来，在截图的“平均速度”栏里依然呈现为一整片赏心悦目的高速绿条。

### 3. 对家用真实体验的工程警示：你的日常应用其实只用 1 到 6 线程

在真实家庭日常使用中，几乎不存在“32 线程同时从同一个代理节点拉取同一份文件”的场景：
- <strong>YouTube / Netflix / Disney+ 在线播放</strong>：播放器通常只维持 <strong>1 至 2 条并发 HTTP/QUIC 流</strong>预加载视频切片。因此，看 4K HDR 60fps（码率约 25–45 Mbps，即 3–6 MB/s）或 8K 视频（约 80–120 Mbps，即 10–15 MB/s），考验的是<strong>单流或双流在 10 秒窗口内的持续平稳度</strong>。像 <code>美国 02（1.60 KB/s）</code>、<code>SIN-02（17.59 KB/s）</code>、<code>日本05（8.00 KB/s）</code>、<code>台湾02（0.00 B/s）</code> 或广西移动下 <code>德国01（43.08 KB/s）</code> 这种单点故障，在 32 线程下就已经原形毕露，切过去连 480p 都播不动。
- <strong>浏览网页与软件/系统更新</strong>：现代浏览器对同一域名并发连接数通常限制在 <strong>6 条左右</strong>（HTTP/2 多路复用甚至只有 <strong>1 条 TCP 连接</strong>）。这也解释了为什么机场塔认为光速云那三张 <strong>2Gbps 6 线程（<code>SC-2.3.1</code>）</strong>截图对家用参考价值极高——它恰恰剥离了 32 线程机房暴力压测的光环，露出了河北联通 <code>18.90–35.93 MB/s</code> 与长沙电信 <code>35.35–42.57 MB/s</code> 的真实单用户水位。

---

## 三、协议加解密开销与家庭千兆宽带的五大实际瓶颈

不少家庭千兆（1000 Mbps）用户买回支持单节点 <code>2Gbps–2.5Gbps</code> 的专线机场后，在书房电脑上测速却只能跑出 <code>180–250 Mbps</code>，于是怀疑机场虚标限速。在把问题归咎于机场之前，必须先排查家用千兆链路上最常见的五个本地硬件与协议瓶颈：

1. <strong>光猫未改桥接导致的“双重 NAT + 弱鸡 CPU”内耗</strong>
   运营商免费配发的光猫普遍只搭载单核或双核低频处理器，当光猫开启路由拨号（NAT）并承担家用十几个终端转发时，遭遇多线程代理连接的高并发小包（PPS）冲击，光猫自身的转发队列会迅速溢满丢包。将光猫改由专业主路由拨号（Bridge 桥接模式）是跑满千兆的基础前提。
2. <strong>硬路由的代理加解密算力天花板（ARM 芯片 vs x86 软路由）</strong>
   代理软件并非只做简单路由转发，每一帧流量都必须经过对称流加密与 TLS 解包。在常见千元以下家用硬路由（如联发科或高通中低端四核 ARM Cortex-A53 芯片）上开启 OpenClash / Nikki：
   - 跑轻量无冗余加解密的 <code>VLESS</code>（如光速云、微风、速界、光年梯、快狸主力协议）或 <code>Trojan</code>（唯兔云），受限于用户态 TUN 模式内存拷贝，通常在 <code>200–450 Mbps</code> 就会打满路由器单核 CPU；
   - 若运行 <code>Shadowsocks (AES-256-GCM / ChaCha20)</code> 且路由器芯片未开启 ARMv8 AES 硬件加密指令集，加密极限甚至会跌至 <code>80–150 Mbps</code>。而在配备桌面级 M 系列芯片或 x86 i5/N100 软路由的终端上，同节点可以轻松跑出 <code>700–940 Mbps</code>。
3. <strong>无线 Wi-Fi 半双工损耗与 2.4GHz 干扰</strong>
   Wi-Fi 本质上是共享半双工信道。80MHz 频宽的 Wi-Fi 5（802.11ac）在隔一堵承重墙后，实际稳定 TCP 吞吐往往只剩 <code>250–350 Mbps</code>；必须使用支持 160MHz 频宽的 Wi-Fi 6/7 近距离连接或直接插千兆/2.5G 有线网线，才能看清线路真实带宽。
4. <strong>客户端内核模式差异（System Proxy vs TUN 虚拟网卡）</strong>
   浏览器走常规 HTTP/SOCKS5 系统代理时，系统内核与代理内核之间的数据包拷贝次数少，极限速度往往高于开启全局 TUN 虚拟网卡接管。做极限吞吐测速前，请核实代理客户端当前开启的是系统代理还是 TUN 模式，以及是否误开了大体积本地分流规则日志记录（Debug 日志会严重拖慢高并发吞吐）。
5. <strong>地区节点标称共享带宽的晚高峰动态分配</strong>
   站内 <code>brands.json</code> 显示，光速云标称 <code>单节点最高 2.5Gbps</code>，U1S1 标称 <code>2000Mbps(官方宣称)</code>，一翻云标称 <code>单节点 2Gbps(官方宣称)</code>，全球云标称 <code>2Gbps+ 带宽资源(官方)</code>，梯子云标称 <code>2Gbps+ 独立带宽(官方)</code>。请记住：这代表服务端节点接入端口的总容量上限，多人晚高峰并发分享时，单用户能持续分到 <code>150–400 Mbps</code> 已经足以胜任几乎所有家庭超清流媒体与云同步任务。

---

## 四、2026-10-19 五地区文字速率梯度与真实业务流量账单校准

除了三档机房测速后端与本地硬件损耗，站内 `performance.json` 记录的 <strong>2026-10-19 非晚高峰 16 品牌五地区参考值</strong>（合计 80 条具备有效数值的记录，不含数值全部缺失的隐形人），还揭示了跨地区常规单端下载的巨大落差：

| 地区方向 | 16 品牌参考延迟区间 | 16 品牌下载速率区间（Mbps） | 折合理论字节速率（MB/s） | 与 9Gbps 32线程机房图对比差异原因 |
|---|---|---|---|---|
| <strong>香港</strong> | <code>21–27 ms</code> | <strong><code>429–548 Mbps</code></strong>（光速云 529 / 无忧 531 / 微风 546） | <code>53.6–68.5 MB/s</code> | 物理近距（&lt;1000km），单流/低并发下即可快速撑满窗口，仅小明 Cloud 略低为 429 Mbps |
| <strong>新加坡</strong> | <code>36–46 ms</code> | <strong><code>287–445 Mbps</code></strong>（光速云 387 / 飞猫 413 / Firefly 445） | <code>35.9–55.6 MB/s</code> | 南海海缆直达且距国内近，速率维持在香港的七至八成水平 |
| <strong>日本</strong> | <code>53–67 ms</code> | <strong><code>105–150 Mbps</code></strong>（光速云 135 / 暮光 150 / 小明 105） | <code>13.1–18.8 MB/s</code> | 延迟约在香港两倍左右，受限于部分节点路由策略与常规并发窗口，普遍落在百兆出头 |
| <strong>台湾</strong> | <code>31–41 ms</code> | <strong><code>100–135 Mbps</code></strong>（光速云 114 / 二猫 118 / Firefly 135） | <code>12.5–16.9 MB/s</code> | 台湾商业机房带宽成本高于香港枢纽，多数品牌对单终端/常规测速存在温和带宽调度水位 |
| <strong>美国</strong> | <code>123–180 ms</code> | <strong><code>12–30 Mbps</code></strong>（光速云 18 / U1S1 20 / Firefly 30） | <code>1.5–3.75 MB/s</code> | 跨太平洋超长 RTT 直接抑制单流 BDP 爬升；唯有 9Gbps 32线程并行压测才可叠出 313–370 MB/s |

### 家用千兆用户实测自检五步清单（排除伪瓶颈与流量暴走）

1. <strong>第一步：确认“测速软件自身流量消耗”</strong>
   不要在 69GB/月（如光速云 99 年付轻量版）或 247GB 一次性总流量包（如光速云 147 致敬斯诺克）上频繁运行 32 线程全节点测速脚本。一次 62–70 节点的高并发测速往往在两分钟内就会吞噬 <code>15–40 GB</code> 真实流量；普通用户只需在浏览器或播放器内做单节点真实应用测试即可。
2. <strong>第二步：对照真实应用码率选套餐，切勿为“用不上的峰值”多掏钱</strong>

| 典型应用场景 | 实际所需持续有效速率（Mbps / MB/s） | 对测试线程与节点的真实要求 | 机场塔实证参考对应方案 |
|---|---|---|---|
| <strong>网页浏览 / ChatGPT / Claude / 学术检索</strong> | <strong><code>5–20 Mbps</code></strong>（<code>0.6–2.5 MB/s</code>） | 吞吐要求极低，但要求<strong>低 HTTPS 首包延迟（&lt;300ms）与零断流丢包</strong> | 优先避开河北联通 1000ms+ 长尾与香港 OpenAI 仅 APP(HK) 区域，选新加坡/美日低丢包节点 |
| <strong>YouTube / Netflix 4K HDR 60fps 流媒体</strong> | <strong><code>35–60 Mbps</code></strong>（<code>4.5–7.5 MB/s</code>） | 需要<strong>单线程</strong>稳定缓冲区填充，避免晚高峰突然跌至 KB 级 | 在 <code>2Gbps 6线程</code> 或 <code>10/19</code> 记录中港/新/台/日均大幅超越此阈值；注意避开 <code>送中(CN)</code> 节点 |
| <strong>8K 视频 / 多终端家庭共享 / 蓝光原盘拉取</strong> | <strong><code>120–300 Mbps</code></strong>（<code>15–37.5 MB/s</code>） | 考验专线出口晚高峰余量与本地路由转发算力 | 光速云长沙电信（35–42 MB/s）与广西移动（33–53 MB/s）实测完全覆盖；家庭需网线或 Wi-Fi 6 |
| <strong>大型游戏/镜像/云盘百 GB 级高频同步</strong> | <strong><code>300–800 Mbps</code></strong>（<code>37.5–100 MB/s</code>） | 需要<strong>大流量月付或高上限套餐</strong>及本地高性能软路由/桌面端 | 注意流量总额消耗：以 500 Mbps 满速下载仅 30 分钟就会消耗约 112 GB 流量，别买小流量包硬拉大文件 |

3. <strong>第三步：网线直连电脑端对比路由转发，锁定本地瓶颈所在</strong>
   如果电脑开启桌面端 Clash Verge Rev / Mihomo Party 插网线能跑到 <code>450 Mbps</code>，但手机连路由器只剩 <code>90 Mbps</code>，就说明机场链路本身并不慢，瓶颈卡在路由器 CPU 加解密算力或 Wi-Fi 无线信道干扰上。
4. <strong>第四步：核实“流量倍率（1x vs 多倍）”与真实可用配额</strong>
   查看速度与套餐账单时，务必核查该节点是否属于 <code>1x</code> 倍率（如光速云、星岛梦、无忧链接、唯兔云、灵猫网络资料标明 <code>1x</code>）。若遇到未标清倍率或特定冷门节点高倍扣费情况，实际可用下载体积会按倍率缩水。
5. <strong>第五步：用“晚高峰 21:00 连续 5 分钟单流下载”代替 3 秒瞬间峰值截图</strong>
   很多线路前 3 秒借助中转突发缓存可以冲到漂亮数字，随后立刻被限速或拥塞。在晚上九点找一个海外开源大文件镜像做 5 分钟持续单流拉取，若速率曲线能平稳画成一条水平直线而非锯齿过山车，才是真正靠得住的日常高可用线路。

---

## 延伸阅读与工具直达
- [返回性能观测中心](/observatory/)
- [网络延迟比较：TLS RTT 与 HTTPS Ping 协议栈解析](/observatory/latency/)
- [光速云三源性能档案（2Gbps 6线程 vs 9Gbps 32线程深度对照）](/observatory/guangsuyun/)
- [晚高峰（20:00–23:00 CST）性能专项研究](/observatory/peak-hours/)
- [打开流量消耗估算器（算清百兆/千兆下载的流量账）](/tools/#traffic-estimator)

<FaqAccordion :items="[
  { q: '为什么同一家光速云在珠海联通测出 424 MB/s，在长沙电信和河北联通却只有 18–42 MB/s？', a: '核心原因是测试后端带宽与并发线程完全不同。珠海联通截屏运行在 9Gbps 机房口与 32 线程 VLESS 环境下（物理极限约 1125 MB/s），香港节点跑出 375.35–424.21 MB/s；而长沙电信（35.35–42.57 MB/s）与河北联通（18.90–35.93 MB/s）运行在 2Gbps 6线程 Shadowsocks 环境下（物理极限 250 MB/s）。同时河北联通跨省 HTTPS 延迟高达 210–1347ms，在 6 线程下受带宽延迟积限制显著拉低了均速。' },
  { q: '测速图里的 MB/s 和运营商宣传的 1000M（Mbps）宽带怎么换算？', a: '二进制字节率与网络比特率存在 8 倍换算关系，即 1 MB/s = 8 Mbps。一条家用 1000 Mbps（千兆）宽带扣除以太网/IP/TCP 协议头开销后，实际极限下载速度大约在 115–120 MB/s 左右。因此 9Gbps 机房跑出的 400–550 MB/s（相当于 3.2–4.4 Gbps）已经远超单条家用千兆宽带的物理上限。' },
  { q: '为什么 32 线程并发测速总是比 6 线程或单线程好看得多？', a: '根据带宽延迟积公式 BDP = 带宽 × RTT，在高延迟长距离链路上，单条 TCP 连接会受限于拥塞窗口增长速率与微量丢包降窗；而 32 线程同时建立 32 条独立连接并行拉流，可以把单条连接的排队空隙填满，从而“掩盖”长途抖动。但用户日常看单个视频或下载单个文件往往只有 1 至 4 条连接，因此 6 线程图与单线程体验更贴近家庭真实使用。' },
  { q: '2026-10-19 非晚高峰文字表中，为什么香港能跑到 429–548 Mbps，美国却只有 12–30 Mbps？', a: '在单端或低并发常规测速下，16 品牌香港节点延迟仅 21–27ms，TCP 窗口可在几十毫秒内快速撑满达到 429–548 Mbps；而美国节点延迟在 123–180ms 之间（往返耗时是香港的 6 倍左右），一旦测试时长较短或链路上存在轻微拥塞，单流窗口来不及爬升或受限于常规单端策略，吞吐就会落在 12–30 Mbps。' },
  { q: '家里办了千兆宽带且用了专线机场，为什么电脑测速还是跑不到 200 Mbps？', a: '常见瓶颈通常出在本地最后一公里：第一，使用老旧百兆口路由器或穿墙后的 2.4GHz Wi-Fi；第二，光猫处于路由模式导致双重 NAT 与小内存缓冲溢出；第三，低端 ARM 硬路由同时承担 AES-GCM/VLESS 加密转发与上万条 Clash 规则匹配，导致 CPU 单核跑满 100%。排查时务必先用网线直连电脑终端实测对比。' },
  { q: '买机场时看到“单节点 2.5Gbps”或“不限速”宣传，是不是意味着我一个人就能独占 2.5Gbps？', a: '不是。“单节点最高 2.5Gbps”或“2Gbps 端口”通常指该中转/落地节点物理网卡的总共享出口容量，同一时刻有几十至数百名用户共用该端口。实际分配到单名用户的体验取决于晚高峰余量、自身宽带上限及协议加密效率，绝不等于单人独享。' }
]" />
