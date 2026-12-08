---
title: VLESS、Trojan、Shadowsocks 与 Hysteria 2 核心协议对比｜机场塔网络学院
shortTitle: VLESS、Trojan、Shadowsocks 与 Hysteria 2 核心协议对比
description: 从传输层协议结构、抗干扰与伪装原理、CPU 加密开销、高丢包弱网适应性以及站内 24 款客户端生态支持边界，全面对比四大主流代理协议及 VMess/AnyTLS 补充特征。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: VLESS、Trojan、Shadowsocks 和 Hysteria 2 之间，到底哪一种协议网速最快？
    a: 协议本身并不能凭空变出物理带宽。在 IEPL/IPLC 等高稳定低丢包内网专线场景下，Shadowsocks（AEAD）、Trojan 与 VLESS 跑出的极限吞吐差距往往微乎其微，决定速度上限的是入口带宽与节点负载；只有在存在明显公网丢包与长距离抖动的弱网环境下，基于 QUIC 的 Hysteria 2 才更有机会通过拥塞控制机制拉出明显的吞吐优势。
  - q: 为什么许多机场节点依然大量使用老牌 Shadowsocks，而新一代自建或专线多转向 VLESS？
    a: Shadowsocks 采用纯 AEAD 流加密，数据包头部极简、CPU 加解密开销极低，对老旧路由器芯片和各类自动化测速机器人（如站内 8/11 批次的 MAI-TEST-BOT 与 8/19 三网 2Gbps 测速端）兼容性最广，且配合内网专线隧道足够轻快；而 VLESS 去除了早期 VMess 冗余的内置双重加密和强系统时间同步要求，原生适配 Xray/sing-box 生态并可搭配 TLS 或 Reality 提升公网伪装能力，已成为站内光速云、微风、大佬云等众多品牌档案标注的主力协议。
  - q: 使用 Hysteria 2 协议一定比 TCP 类协议更好吗？在什么情况下反而会变慢？
    a: 不是。Hysteria 2 底层基于 UDP 传输（QUIC）。虽然它在跨网高丢包环境下表现强劲，但如果您的本地运营商省网、校园网或公司防火墙对大流量 UDP 数据包执行了严苛的 QoS 限速或直接阻断丢弃，Hysteria 2 反而会出现断流或速率跌成几百 KB/s，此时切回基于 TCP 的 VLESS 或 Trojan 会更稳妥。
  - q: 在 24 款主流客户端里，哪些协议在少数软件上存在兼容性盲区？
    a: 根据机场塔 data/clients.json 核查，绝大部分主流客户端（Clash Verge Rev、FlClash、v2rayN、v2rayNG、sing-box、Shadowrocket、Stash、OpenClash、PassWall2、Nikki 等）均已覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 五大协议。但仍有例外：Quantumult X 与 v2rayA 档案列表不含 Hysteria 2；Surge 5 / Surge Mac 档案列表含 Snell 与 Hysteria 2 但不含 VLESS；OneClick（watch_maintenance）仅覆盖 VMess、Shadowsocks 与 Trojan；而部分新兴 TLS 协议如 AnyTLS 目前主要在 Shadowrocket 档案中明确支持。
  - q: 如果遇到客户端导入订阅后节点报错或连接超时，如何快速判断是协议不兼容还是系统时间问题？
    a: 按三步排查：第一，用机场塔客户端兼容性查询确认目标客户端内核（mihomo / sing-box / xray / 自研）是否支持该机场下发的协议；第二，若节点仍包含老式 VMess 协议，务必将本机电脑或手机时间设为自动网络校时（VMess 对本地时钟偏差有严格限制，偏差过大直接握手失败）；第三，查看客户端核心版本是否过旧（如使用长期停更的旧版 Clash 分支将无法解析 VLESS-Reality 或 Hysteria 2）。
---

# VLESS、Trojan、Shadowsocks 与 Hysteria 2 核心协议对比

> <strong>直接结论（Answer-First）</strong>：四大协议没有绝对的“谁碾压谁”，各自解决不同的网络工程痛点：<strong>Shadowsocks</strong> 极致轻量、CPU 开销极低且兼容性最广；<strong>Trojan</strong> 通过标准 <code>TLS</code> 握手高度模拟常见 HTTPS 网页流量；<strong>VLESS</strong> 是 <code>Xray / sing-box</code> 生态下剥离冗余加密的现代无状态协议（常搭 TLS 或 <code>Reality</code>）；<strong>Hysteria 2</strong> 则基于 <code>QUIC (UDP)</code> 专为高丢包弱网优化。<strong>在实际专线场景下，决定体验的 80% 是线路质量与入口负载，协议更多决定了兼容性与特定复杂网络下的抗阻断/抗丢包韧性。</strong>

在浏览机场档案或配置客户端时，读者经常看到订阅链接里夹杂着 <code>SS</code>、<code>Trojan</code>、<code>VLESS</code>、<code>Hysteria 2</code>（简称 <code>Hy2</code>）甚至偶见 <code>VMess</code> 与 <code>AnyTLS</code> 等缩写。很多新手容易陷入“唯新协议论”，认为新出来的协议就必然比老协议快十倍。其实，代理协议本质上是客户端与服务端之间约定的“封包格式与暗号规则”。站在计算机网络协议栈和机场塔（[jichangt.homes](https://jichangt.homes)）站内 `data/protocols.json`、`data/clients.json` 与实测证据库的基础上，我们把这几类核心协议的底层差异一次讲清。

---

## 一、四大主流协议（含 VMess / AnyTLS）底层工程拆解

理解代理协议的核心，只需盯住三个问题：<strong>底层走 TCP 还是 UDP？加密做了几次？数据包外层长什么样？</strong>

### 1. Shadowsocks (SS)：经典 AEAD 极简流加密

- <strong>设计思路与传输机制</strong>：诞生最久、至今仍被广泛使用（在站内 <code>2026-08-11</code> 批次 16 张原图中，有 14 家均在 <code>MAI-TEST-BOT 2.0.0-dev</code> 上测 <code>Shadowsocks</code>；<code>2026-08-19</code> 光速云长沙电信、广西移动、河北联通 2Gbps 三网档案同样基于 SS）。现代商业版普遍采用 <code>AEAD</code>（如 `aes-128-gcm`、`chacha20-ietf-poly1305` 或 `2022-blake3` 系列）进行纯密文流传输。
- <strong>工程优缺点</strong>：头部极薄、协议解析简单、<strong>硬件 CPU 算力开销极低</strong>，即便是几百兆性能的老旧 OpenWrt 软路由或低端手机也能轻松跑满高吞吐。但它本身不像 HTTPS 那样自带标准 TLS 握手外壳，如果直接走公网裸连抗主动探测能力较弱，因此商业机场中 SS 绝大多数运行在<strong>国内中转入口 + IEPL/IPLC 加密内网隧道</strong>内部，兼顾了极速与省电。

### 2. Trojan：标准 HTTPS/TLS 外壳伪装

- <strong>设计思路与传输机制</strong>：站内唯兔云、全球云等品牌档案均有部署。Trojan 的核心理念是“与其费尽心思发明一种看似随机的神秘加密格式，不如直接把自己伪装成全球互联网占比最高的标准 <code>HTTPS (TLS)</code> 网页流量”。
- <strong>工程优缺点</strong>：连接建立时严格走标准 TLS 1.2/1.3 握手并校验服务端域名证书，如果遭到未授权探测，服务端还会表现得像一台正常的 Nginx 静态网站。客户端侧支持度几乎达到 100%，极少出现旧软件无法导入的报错；缺点是当内层再传输网页自身的 HTTPS 时会产生“TLS 套 TLS”的轻微握手延迟与二次加密开销（不过现代设备硬件 AES 指令集下体感差距很小）。

### 3. VLESS（+ TLS / Reality）：现代无冗余轻量协议

- <strong>设计思路与传输机制</strong>：作为早期 <code>VMess</code> 协议的轻量化继任者，<code>VLESS</code> 彻底砍掉了 VMess 上饱受诟病的两大包袱——<strong>自带的冗余二次加解密</strong>以及<strong>对本机系统时间差必须控制在 90 秒以内的强绑定</strong>。在站内 <code>data/brands.json</code> 中，光速云、微风网络、大佬云、速界、光年梯、快狸、小明 Cloud、二猫云、一翻云、SOGO云、可信云、闪电鼠、云界线、神行加速、环球梯、梯子云等多家品牌均明确披露支持或主推 <code>VLESS</code>；同时在站内 <code>8/11</code> 快狸与宇宙云、<code>7/18</code> 无忧链接、<code>7/19</code> 微风网络以及 <code>8/19</code> 光速云珠海联通 <code>9Gbps</code> 实测中，VLESS 都跑出了高达 <code>375–554 MB/s</code> 的单口测试上限。
- <strong>关于 <code>VLESS-Reality</code></strong>：当 VLESS 搭配新兴的 <code>Reality</code> 传输层时（如站内一翻云档案标注支持 <code>VLESS-Reality</code>），服务端甚至无需自己购买域名和申请 TLS 证书，就能直接向探测方动态呈现大厂真实网站的 TLS 指纹特征，显著增强直连公网的抗识别韧性。

### 4. Hysteria 2：基于 QUIC (UDP) 的高丢包弱网救星

- <strong>设计思路与传输机制</strong>：传统的 SS、Trojan、VLESS 绝大多数跑在 <code>TCP</code> 之上。正如我们在 [网络拥塞与波动解析](/academy/network-congestion/) 中所讲，TCP 天生对丢包极其敏感——一旦遇到跨国公网 3%–5% 丢包，TCP 发送窗口会立刻腰斩降速。<strong>Hysteria 2（如一翻云档案标注支持）</strong>则改用基于 <code>UDP</code> 的现代化 <code>QUIC</code> 协议栈，并引入更激进的拥塞控制与速率发包模型，伪装成标准 HTTP/3（QUIC）流量。
- <strong>工程优缺点</strong>：在跨太平洋、跨移动/联通等本身丢包率偏高的弱网或公网直连环境里，Hysteria 2 往往能强行拉出数倍于 TCP 的实际下载速度；<strong>但它并非万能</strong>：部分地区运营商骨干、高校校园网或企业办公内网会对高并发 UDP 流量施加严厉限速（UDP QoS 压制）甚至直接阻断，遇到这种环境 Hysteria 2 反而会剧烈掉线，此时需切回 TCP 类协议。

### 5. 补充观察：<code>VMess</code> 与新兴 <code>AnyTLS</code>

- <strong>VMess</strong>：早期 V2Ray 核心标配协议，目前逐步被更轻量的 VLESS 替代。使用 VMess 节点时，只要本机时间与标准 UTC 时间偏差超过几十秒就会莫名其妙全部断连，排障时务必先核对系统自动校时。
- <strong>AnyTLS</strong>：在站内 <code>2026-08-19</code> 光速云 70 节点 <code>MiaoKo</code> 解锁实拍图中已可见 <code>VLESS / AnyTLS</code> 标注，属于部分机场针对特定电信或复杂阻断环境部署的新兴 TLS 传输协议，目前在 `data/clients.json` 24 款客户端档案中，<code>Shadowrocket</code> 已明确列出对 <code>AnyTLS</code> 的支持。

---

## 二、核心参数横评对比表：五大维度一目了然

| 对比维度 | Shadowsocks (AEAD) | Trojan | VLESS（TLS / Reality） | Hysteria 2 |
|---|---|---|---|---|
| <strong>底层传输协议</strong> | TCP（支持转发 UDP） | TCP（伪装标准 HTTPS） | TCP（主要，支持 XTLS/Vision） | <strong>UDP（基于 QUIC / HTTP/3）</strong> |
| <strong>加密与 CPU 开销</strong> | <strong>极低</strong>（单层高效 AEAD 流加密） | 中等（依赖外层标准 TLS） | <strong>低至中等</strong>（协议自身零冗余加密，由外层 TLS/Reality 负责） | 中高（QUIC 用户态封包 + 加密开销高于 TCP） |
| <strong>抗公网特征干扰能力</strong> | 单跑公网较弱，<strong>高度依赖 IEPL/IPLC 专线或国内中转</strong> | <strong>强</strong>（模拟标准 TLS 网站握手） | <strong>极强</strong>（尤其配合 <code>Reality</code> 与指纹伪装） | 较强（模拟 HTTP/3 流量，但容易受本地 UDP QoS 影响） |
| <strong>高丢包弱网吞吐表现</strong> | 随 TCP 窗口遇丢包骤降 | 随 TCP 窗口遇丢包骤降 | 需依赖上层 BBR 或专线低丢包支撑 | <strong>极强</strong>（主动拥塞控制，专门对抗高丢包长距离链路） |
| <strong>系统时间同步敏感度</strong> | 不敏感 | 需基本正常（校验证书有效期） | 不敏感（区别于老式 VMess 的痛点） | 需基本正常（校验证书有效期） |
| <strong>最佳适用搭配场景</strong> | <strong>低功耗软路由、IEPL/IPLC 专线高速吞吐</strong> | 高兼容性全平台日常主力连接 | 现代 <code>mihomo / xray / sing-box</code> 全能生态首选 | 跨网直连或晚高峰公网丢包严重的手机/电脑备用加速 |

---

## 三、24 款客户端生态协议兼容性精准审计（源自 `data/clients.json`）

很多时候用户连不上节点，根本原因不是节点挂了，而是<strong>自己用的客户端太老或内核根本不支持机场新下发的协议</strong>。机场塔于 <code>2026-12-08</code> 对全站收录的 24 款客户端底层内核与协议支持清单进行了完整审计：

1. <strong>全五大协议（VLESS / VMess / Trojan / Shadowsocks / Hysteria 2）全覆盖阵营（共 20 款）</strong>：
   - <strong>桌面与跨平台开源主力</strong>：<code>Clash Verge Rev</code>（<code>mihomo</code>）、<code>v2rayN</code>（<code>xray / sing-box / mihomo</code>）、<code>FlClash</code>（<code>mihomo</code>）、<code>Clash Nyanpasu</code>（<code>mihomo / clash-rs</code>）、<code>Clash Mi</code>（<code>mihomo</code>）、<code>Mihomo Party</code>（<code>mihomo</code>，注：当前标为 <code>watch_maintenance</code> 需关注维护进度）、<code>sing-box 官方端 (SFA/SFI/SFM)</code>（额外支持 <code>TUIC</code>）、<code>Hiddify</code>（<code>sing-box</code>）、<code>Karing</code>（<code>sing-box</code>）。
   - <strong>移动端主力</strong>：Android 端的 <code>v2rayNG</code>（<code>xray</code>）、<code>Clash Meta for Android</code>（<code>mihomo</code>）、<code>NekoBox for Android</code>（<code>sing-box</code>，注：<code>limited_maintenance</code> 且<strong>严禁使用 Google Play 第三方假包</strong>）；iOS 端的 <code>Shadowrocket</code>（额外支持 <strong><code>AnyTLS</code></strong>）、<code>Stash</code>、<code>Streisand</code>（<code>xray / sing-box</code>）、<code>Potatso</code>（额外含 <code>SSR</code>）。
   - <strong>OpenWrt 软路由全系</strong>：<code>OpenClash</code>（<code>mihomo</code>）、<code>PassWall2</code>（<code>xray / sing-box</code>）、<code>Nikki (原MihomoTProxy)</code>（<code>mihomo</code>，硬性要求 <strong><code>OpenWrt 24.10+</code></strong>）、<code>HomeProxy</code>（<code>sing-box</code>）。
2. <strong>存在协议差异缺口的 4 款特殊客户端（务必避坑！）</strong>：
   - <strong><code>Quantumult X</code>（iOS / macOS）</strong>：档案明确支持 <code>VMess / VLESS / Trojan / Shadowsocks</code>，<strong>档案列表不包含 <code>Hysteria 2</code></strong>。若机场主推 Hy2 节点，在圈 X 上可能无法识别。
   - <strong><code>Surge 5 / Surge Mac</code>（iOS / macOS）</strong>：档案明确支持 <code>VMess / Trojan / Shadowsocks / Hysteria 2 / Snell</code>，<strong>档案列表不包含 <code>VLESS</code></strong>！因此若品牌仅下发 VLESS 单一协议且未在 Surge 订阅转换端做好兼容，Surge 用户将直接无法导入节点。
   - <strong><code>v2rayA</code>（Linux / 全平台）</strong>：档案列表包含 <code>VLESS / VMess / Trojan / Shadowsocks</code>，未列 <code>Hysteria 2</code>。
   - <strong><code>OneClick</code>（iOS）</strong>：处于 <code>watch_maintenance</code>，仅列 <code>VMess / Shadowsocks / Trojan</code>，不支持 VLESS 与 Hy2。

---

## 四、选型与排障实操指南：四步搞定协议与客户端匹配

1. <strong>第一步：确认品牌是否开放第三方订阅，再匹配协议内核</strong>
   选购前先用 [客户端兼容性查询](/tools/#client-compat) 核查目标品牌。注意飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家仅支持自研端（用户无需手动选协议，但无法迁移至软路由）；开放订阅的品牌则尽量选择自带 <code>mihomo</code> 或 <code>sing-box</code> 现代内核的活跃客户端（如桌面用 Clash Verge Rev / FlClash / v2rayN，苹果端用 Shadowrocket / Stash）。
2. <strong>第二步：不要迷信单一协议，IEPL/IPLC 专线下优选低开销协议</strong>
   如果您使用的是优质 IEPL/IPLC 专线且本地宽带不丢包，优先连接 <code>Shadowsocks</code>、<code>Trojan</code> 或 <code>VLESS</code>，手机续航更好、老旧路由器 CPU 占用率更低、网页响应也更顺滑。
3. <strong>第三步：遇到高丢包卡顿时，测试 <code>Hysteria 2</code>（并留意 UDP 限流）</strong>
   如果本地是部分高丢包跨网环境、看视频老是转圈重传，且机场节点列表正好提供 <code>Hysteria 2</code>，可以切过去试跑几天；若发现切了 Hy2 反而完全连不上或速度锁死在几百 KB/s，说明您所处网络限制了 UDP，立刻切回 TCP 类的 VLESS/Trojan 即可。
4. <strong>第四步：遇到旧客户端全红报错时，优先升级内核或排查时间同步</strong>
   若出现节点延迟显示 <code>-1 / Timeout</code>、或导入订阅后一半节点莫名消失，90% 是因为客户端停留在早已停止维护的旧版 Clash 内核（不认 VLESS/Hy2）或本地电脑时钟未同步（导致 VMess/TLS 握手被拒）。请先去官方 GitHub 更新至活跃开源客户端并开启系统自动对时。

---

## 五、常见问题解答（FAQ）

<FaqAccordion :items="[
  { q: 'VLESS、Trojan、Shadowsocks 和 Hysteria 2 之间，到底哪一种协议网速最快？', a: '协议本身并不能凭空变出物理带宽。在 IEPL/IPLC 等高稳定低丢包内网专线场景下，Shadowsocks（AEAD）、Trojan 与 VLESS 跑出的极限吞吐差距往往微乎其微，决定速度上限的是入口带宽与节点负载；只有在存在明显公网丢包与长距离抖动的弱网环境下，基于 QUIC 的 Hysteria 2 才更有机会通过拥塞控制机制拉出明显的吞吐优势。' },
  { q: '为什么许多机场节点依然大量使用老牌 Shadowsocks，而新一代自建或专线多转向 VLESS？', a: 'Shadowsocks 采用纯 AEAD 流加密，数据包头部极简、CPU 加解密开销极低，对老旧路由器芯片和各类自动化测速机器人（如站内 8/11 批次的 MAI-TEST-BOT 与 8/19 三网 2Gbps 测速端）兼容性最广，且配合内网专线隧道足够轻快；而 VLESS 去除了早期 VMess 冗余的内置双重加密和强系统时间同步要求，原生适配 Xray/sing-box 生态并可搭配 TLS 或 Reality 提升公网伪装能力，已成为站内光速云、微风、大佬云等众多品牌档案标注的主力协议。' },
  { q: '使用 Hysteria 2 协议一定比 TCP 类协议更好吗？在什么情况下反而会变慢？', a: '不是。Hysteria 2 底层基于 UDP 传输（QUIC）。虽然它在跨网高丢包环境下表现强劲，但如果您的本地运营商省网、校园网或公司防火墙对大流量 UDP 数据包执行了严苛的 QoS 限速或直接阻断丢弃，Hysteria 2 反而会出现断流或速率跌成几百 KB/s，此时切回基于 TCP 的 VLESS 或 Trojan 会更稳妥。' },
  { q: '在 24 款主流客户端里，哪些协议在少数软件上存在兼容性盲区？', a: '根据机场塔 data/clients.json 核查，绝大部分主流客户端（Clash Verge Rev、FlClash、v2rayN、v2rayNG、sing-box、Shadowrocket、Stash、OpenClash、PassWall2、Nikki 等）均已覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 五大协议。但仍有例外：Quantumult X 与 v2rayA 档案列表不含 Hysteria 2；Surge 5 / Surge Mac 档案列表含 Snell 与 Hysteria 2 但不含 VLESS；OneClick（watch_maintenance）仅覆盖 VMess、Shadowsocks 与 Trojan；而部分新兴 TLS 协议如 AnyTLS 目前主要在 Shadowrocket 档案中明确支持。' },
  { q: '如果遇到客户端导入订阅后节点报错或连接超时，如何快速判断是协议不兼容还是系统时间问题？', a: '按三步排查：第一，用机场塔客户端兼容性查询确认目标客户端内核（mihomo / sing-box / xray / 自研）是否支持该机场下发的协议；第二，若节点仍包含老式 VMess 协议，务必将本机电脑或手机时间设为自动网络校时（VMess 对本地时钟偏差有严格限制，偏差过大直接握手失败）；第三，查看客户端核心版本是否过旧（如使用长期停更的旧版 Clash 分支将无法解析 VLESS-Reality 或 Hysteria 2）。' }
]" />

---

## 六、关联知识与实用工具

- [打开客户端兼容性查询交叉匹配平台、协议与品牌](/tools/#client-compat)
- [Mihomo 内核与 Clash 生态演进：为什么老版本不再兼容新协议](/academy/mihomo-and-clash/)
- [查看全部 24 款客户端官方渠道与维护状态](/clients/)
- [节点超时（Timeout）与客户端启动失败排查指南](/academy/node-timeout/) · [返回网络学院 35 篇知识总览](/academy/)
