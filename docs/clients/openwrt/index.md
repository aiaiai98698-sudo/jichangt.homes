---
title: OpenWrt 软路由代理指南：OpenClash、Nikki 与 PassWall2｜机场塔
shortTitle: OPENWRT 客户端
description: OpenWrt 软路由透明代理工程指南：对比 OpenClash、Nikki、PassWall2 与 HomeProxy，详解 fw3/fw4、Fake-IP 防环路与并发性能匹配。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么在 OpenWrt 上安装 Nikki（原 MihomoTProxy）总是报错无法安装或规则注入失败？
    a: 根据机场塔客户端核实档案，Nikki 项目明确要求运行在 OpenWrt 24.10 及以上版本提供的 Firewall4（nftables）防火墙底座环境中，且仅支持 x86_64 与 aarch64 架构。若您的路由器是 OpenWrt 21.02 或基于旧版 iptables（fw3）的魔改固件，强行安装 Nikki 必定失败，此时应改用兼容旧底座的 OpenClash 或 PassWall2。
  - q: OpenClash、Nikki、PassWall2 和 HomeProxy 在软路由上应该怎么选？
    a: 四者均为活跃维护方案，但适用固件与配置格式不同：机场下发标准 Clash YAML 且路由器为通用 OpenWrt（含老固件）选 OpenClash；使用官方 OpenWrt 24.10+ 且偏好轻量纯 nftables 的 Clash 生态选 Nikki；使用 ImmortalWrt 现代分支且偏爱 sing-box 极致低内存占用选 HomeProxy；机场仅下发 URI 节点链接、重视节点分流与游戏 UDP 转发选 PassWall2。
  - q: 软路由透明代理的 Fake-IP 和 Redir-Host 两种 DNS 模式有什么区别？如何选？
    a: Redir-Host 会向远程代理发起真实 DNS 查询返回真实 IP 再由路由器拦截，对局域网 NAS、PT 下载和游戏机兼容性好，但易受并发查询延迟和 DNS 污染残留影响；Fake-IP 直接向内网设备返回 198.18.0.0/16 保留段虚构 IP，跳过本地解析等待、首包响应极快且能完美保留域名供规则分流，但须配置 fake-ip-filter 排除局域网主机、DDNS、NTP 对时与部分游戏联机域名。
  - q: 为什么一打开软路由透明代理，全家就彻底断网甚至路由器 CPU 飙升 100%？
    a: 最常见元凶是 DNS 环路或机场域名死循环：例如 dnsmasq 把上游指向了 OpenClash/Nikki，而代理内核自身的 default-nameserver 又指向了 dnsmasq，或者未把机场订阅域名与节点服务器域名加入直连/Bootstrap 白名单，导致解析节点域名的流量又试图通过节点自身出去，引发死锁风暴与 CPU 满载。
  - q: 家庭全屋几十台设备接入软路由共享一条机场订阅，会触发机场的“多设备/并发IP风控”吗？
    a: 在单出口透明代理下，局域网设备经过路由器 NAT 后对机场节点仅表现为路由器这 1 个 WAN 出口 IP，通常不会触发多 IP 异地风控；但需警惕两大隐患：第一，客厅设备或 NAS 跑 BT/PT 下载若误入代理通道，瞬间数千并发连接会直接打爆软路由内存并触发机场滥用封号；第二，若成员手机出门忘关客户端、回家又走软路由代理，或机场限制了严苛的单账号并发连接数，仍可能出现卡顿或警告。
  - q: 飞猫云、隐形人或快狸可以用在 OpenWrt 软路由上吗？
    a: 飞猫云、隐形人（以及 Firefly、灵猫网络、SOGO云、闪跃、全球云）严格仅支持桌面/手机专属客户端，不提供第三方订阅链接，完全无法部署在 OpenWrt 路由器上；快狸则限定 Clash 与 Shadowrocket 仅限一次性订阅；软路由用户必须选用光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云等明确开放标准订阅的品牌。
---

# OpenWrt / 软路由透明代理指南：OpenClash、Nikki、PassWall2 架构、DNS 防环与硬件匹配

> <strong>平台选型结论（Answer-First）</strong>：OpenWrt 软路由透明代理环境远比 PC 与手机复杂，刷入或安装任何插件前<strong>必须先核对四要素</strong>：OpenWrt 发行版号、路由器 CPU 架构（<code>x86_64</code> / <code>aarch64</code> / <code>mips</code>）、包管理器类型（<code>opkg</code> vs <code>apk</code>）以及防火墙底座（<code>iptables/fw3</code> vs <code>Firewall4/nftables</code>）。老固件与大而全 Clash 生态选 <strong>OpenClash</strong>；<code>OpenWrt 24.10+</code> 轻量 Clash 透明代理选 <strong>Nikki（原 MihomoTProxy）</strong>；URI 订阅与游戏 UDP 分流选 <strong>PassWall2</strong>；<code>ImmortalWrt</code> 现代 sing-box 架构选 <strong>HomeProxy</strong>；普通旁路由 Linux 主机则可直接运行 <strong>v2rayA</strong>。

将代理运行在路由器（主路由或旁路由）之上，意味着客厅里的 Apple TV、PS5/Switch 游戏机、智能电视盒子、扫地机器人以及访客手机无需逐一安装任何软件，即可通过局域网网关直接享受透明分流。然而，“全屋无感”的另一面是极高的排错门槛：一旦路由器上的透明代理规则（`TPROXY` / `REDIRECT` / `TUN`）或 `dnsmasq` 与代理内核之间的 DNS 转发链条配错半步，引发的不是单个 App 超时，而是全屋设备瞬间断网、NAS DDNS 失联、游戏机 NAT 类型恶化乃至路由器直接卡死。结合机场塔（[jichangt.homes](https://jichangt.homes)）客户端核实库与站内 33 家品牌档案，下文将为您构建一套从底层架构核对到实战防环的软路由透明代理工程规范。

---

## 一、部署前必查四要素与 OpenWrt 核实插件横评

在 PC 或手机上安装软件只需区分 Windows/macOS/Android，但在嵌入式路由器生态里，盲目下载一个 `.ipk` 强行安装大概率会直接报依赖错误甚至挤爆路由器的几兆闪存空间。

### 1. 安装前必须通过 SSH 核对的四项系统指标

登录路由器后台或使用 SSH 执行以下命令，确认四项基础环境参数后再去 GitHub Releases 挑选对应安装文件：

```bash
cat /etc/openwrt_release   # 1. 核对 DISTRIB_RELEASE 版本号（如 23.05 / 24.10）及发行分支
uname -m                   # 2. 核对 CPU 架构（x86_64 / aarch64 / mipsel / mips）
which apk opkg             # 3. 核对包管理器（OpenWrt 24.10 起向 apk 过渡，老版本及部分分支为 opkg）
which fw4 fw3 nft iptables # 4. 核对防火墙底座（Firewall4 对应 nftables，Firewall3 对应 iptables）
df -h /overlay             # 5. 额外检查可用闪存空间（确保安装内核+GeoIP/GeoSite后仍有充足余量）
```

### 2. 五款 OpenWrt / Linux 软路由核实插件全对比

依据 `data/clients.json` 建档信息，OpenWrt 生态（含可兼作旁路由服务的 v2rayA）共有 <strong>5 款</strong> 核实入库工具，其底层底座与平台约束差异巨大：

| 插件名称 | 底层内核 | 支持协议栈 | 配置格式 | 支持 CPU 架构 | 防火墙与版本约束 | 官方源与核心工程定位 |
|---|---|---|---|---|---|---|
| [OpenClash](/clients/openclash/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x86_64`, `aarch64`, `mipsle` | 兼容 `fw3 (iptables)` 与 `fw4 (nftables)` | `vernesong/OpenClash`：<strong>生态最广、功能最全</strong>，内置规则覆写、策略面板与精细绕过，但脚本逻辑重、依赖组件多 |
| [Nikki (原MihomoTProxy)](/clients/nikki/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x86_64`, `aarch64` | <strong>硬性要求 OpenWrt 24.10+ (`Firewall4 / nftables`)</strong> | `nikkinets/nikki`：<strong>现代极简 TPROXY/TUN 代表</strong>，界面干净、直接调用原生 nftables 与内核分离，不兼容老固件与 mips |
| [PassWall2](/clients/passwall2/) | `xray`, `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | URI, Subscription | `x86_64`, `aarch64`, `mips` | 兼容新旧固件，需配合对应内核包安装 | `xiaorouji/openwrt-passwall2`：<strong>多节点分流与游戏 UDP 强项</strong>，无需写 YAML 即可按节点分组分流，对纯 URI 订阅支持最佳 |
| [HomeProxy](/clients/homeproxy/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | sing-box JSON, Subscription | `x86_64`, `aarch64` | 专为 `ImmortalWrt` / 现代 `fw4` 打造 | `immortalwrt/homeproxy`：<strong>极致原生 sing-box 体验</strong>，与 ImmortalWrt LuCI 深度整合，内存开销低，规则集加载高效 |
| [v2rayA](/clients/v2raya/) | `xray`, `mihomo` | VLESS, VMess, Trojan, Shadowsocks | URI, Subscription | `x64`, `arm64`, `mips` | 独立 Web 控制面板（AGPL-3.0） | `v2rayA/v2rayA`：适合运行标准 Debian/Ubuntu/Armbian 的无桌面旁路由主机，不依赖 OpenWrt LuCI 框架 |

### 3. 四款 LuCI 插件的工程架构取舍

1. <strong>OpenClash vs Nikki（Clash 生态的两代路线）</strong>
   <strong>OpenClash</strong> 是中文软路由社区多年积累的集大成者，几乎兼容从 21.02 到最新快照的各路固件分支，内置了强大的外部覆写、策略组面板（Yacd/MetaCubeXD）、自定义规则与异常保护。然而，为了同时兼容 `iptables` 与 `nftables` 以及各类旧插件，OpenClash 拥有数千行 Shell 初始化脚本，启动初始化耗时较长，且若配置不当容易对 `dnsmasq` 产生侵入修改。
   <strong>Nikki（原 MihomoTProxy）</strong> 彻底抛弃了历史包袱，明确划定 <strong>仅服务于 OpenWrt 24.10 及以上 `Firewall4 (nftables)` 环境</strong>（以及仅支持 `x86_64` 与 `aarch64`），直接利用原生 nftables `TPROXY` / `TUN` 接管流量，启动瞬时完成且配置文件与原生 Mihomo 几乎一一对应。如果您的硬件是 N100/J4125 或 ARM64 现代软路由且已升级至 24.10+，Nikki 的干净与可预期性远胜旧式魔改脚本。
2. <strong>PassWall2 vs HomeProxy（Xray / sing-box 路由流派）</strong>
   与需要整套 Clash YAML 分流思维的软件不同，<strong>PassWall2</strong> 允许用户在 LuCI 界面直接导入 V2Ray/Base64 URI 或多条节点链接，然后为“默认规则、ChatGPT、Netflix、YouTube、游戏 UDP”分别指定不同分流组对应的具体节点，上手逻辑极度直观；而 <strong>HomeProxy</strong> 作为 ImmortalWrt 官方力推的现代插件，完全基于 `sing-box` 的原生 JSON 与现代 Rule-Set（`.srs` 二进制规则集）运作，编译体积小、CPU 负载低，极适合运行在内存资源有限的现代 ARM64 硬路由上。

---

## 二、Fake-IP vs Redir-Host 机制与 DNS 环路防控实战

软路由透明代理排障中，<strong>80% 的疑难杂症都不是节点本身不通，而是 DNS 解析链条与路由表形成了死循环（DNS Loop）或域名泄露</strong>。理解 `Fake-IP` 与 `Redir-Host` 的本质差别，是驾驭 OpenWrt 的核心基本功。

### 1. Fake-IP 与 Redir-Host 底层工作原理对照

| 对比维度 | Redir-Host（真实 IP 映射模式） | Fake-IP（虚构 IP 占位模式） |
|---|---|---|
| <strong>DNS 解析流程</strong> | 内网设备发起域名请求 -> 代理内核先查分流规则，若走代理则通过节点远端解析出真实海外 IP 再返回给设备；设备随后向该真实 IP 建连，内核再根据“IP 反查域名”还原规则 | 内网设备发起域名请求 -> 代理内核<strong>不等待远程解析结果</strong>，直接从保留网段（如 `198.18.0.0/16`）分配一个假 IP 毫秒级返回给设备；设备向该假 IP 建连时，内核直接从内存中取出对应的原始域名打包给远端节点去远程解析（`remote-dns`） |
| <strong>网页首包延迟</strong> | 略慢：必须等待本地完成一次 DNS 查询 RTT 后，TCP 握手才能开始 | <strong>极快</strong>：消除本地 DNS 等待时间，且彻底杜绝本地 DNS 缓存污染与 SNI 嗅探失误 |
| <strong>域名规则命中精度</strong> | 存在“同一 CDN IP 被多个不同域名共用”导致反查命中错规则的风险 | <strong>100% 精准保留域名上下文</strong>，不存在域名丢失问题 |
| <strong>局域网与特种业务兼容</strong> | <strong>兼容性极佳</strong>：设备拿到的是真实 IP，NAS 内网服务、BT/PT、部分游戏机 NAT 检测几乎无感冲突 | 若未配好 `fake-ip-filter` 跳过内网、DDNS、NTP 对时或部分游戏联机服务器，会导致返回假 IP 后直连失败或游戏报错 |

### 2. DNS 环路（Deadlock Loop）是如何产生的？如何防控？

在 OpenWrt 中，客户端电脑与手机默认向路由器的 `dnsmasq`（端口 `53`）发请求。当开启 OpenClash 或 Nikki 时，通常有两种接管方式：一是让 `dnsmasq` 把上游请求转发给 Mihomo 的 DNS 监听端口（如 `7874` / `1053`）；二是直接用 `nftables` / `iptables` 劫持内网所有发往 `53` 端口的 UDP/TCP 查询交给代理内核。

<strong>最致命的 DNS 环路场景</strong>往往发生在如下错误配置中：
1. 用户把 OpenWrt `网络 -> DHCP/DNS -> DNS 转发` 指向了 `127.0.0.1#7874`（代理内核）；
2. 同时在 Clash/Mihomo 配置的 `dns.default-nameserver` 或 `nameserver` 中又填回了路由器自己的地址 `127.0.0.1:53` 或局域网网关 `192.168.1.1`！
   结果就是一个请求在 `dnsmasq (53)` 与 `mihomo (7874)` 之间无限踢皮球，瞬间打满单核 CPU，全屋无网。
3. <strong>另一种隐性环路（节点域名自举死锁）</strong>：机场订阅下发的节点服务器本身往往是域名形式（如 `hk01.example-node.com`），而不是纯 IP。如果代理内核在建立节点连接前需要解析这个节点域名，却误把这次解析流量也送进了 `TPROXY` 透明代理劫持链，就变成了“鸡生蛋、蛋生鸡”——节点还没连上，就想通过节点去解析自己的 IP。

<strong>软路由 DNS 防环四项工程铁律</strong>：
- <strong>严格隔离 Bootstrap DNS（`default-nameserver`）</strong>：Mihomo 配置里的 `default-nameserver` 必须且只能填写<strong>纯国内直连 IP 地址</strong>（例如运营商本地下发 DNS、`223.5.5.5` 或 `119.29.29.29`），绝不能填写域名，也绝不能填回路由器自身 `53` 端口；
- <strong>必须配置路由标记（`routing-mark` / fwmark）或出站接口放行</strong>：OpenClash、Nikki 与 HomeProxy 均依靠内核进程发出的流量携带特定 `fwmark`（或运行在专属 `proxy` 用户组下）来告诉 `nftables`/`iptables`“这是代理内核自己往外发的流量，直接放行去物理 WAN 口，不要再次拦截回本地透明代理”；
- <strong>维护合理的 `fake-ip-filter` 白名单</strong>：开启 Fake-IP 时，务必保留社区默认白名单，涵盖 `*.lan`、`*.local`（局域网 mDNS/NAS）、`time.*.com` / `pool.ntp.org`（NTP 对时，防止路由器断电重启后系统时间停留在出厂日期导致 TLS/VMess 全部校验失败）、`*.msftconnecttest.com`（系统联网图标检测）以及常见游戏主机联机域名；
- <strong>谨慎对待 IPv6 透明代理泄露</strong>：如果国内宽带开启了原生 IPv6 分配，而您的机场节点或软路由插件未正确接管 IPv6 透明路由与 `AAAA` 解析，浏览器优先走直连 IPv6 就会直接绕过代理分流导致海外网站超时或 AI 地区检测异常。若无强烈 IPv6 访问需求，在排障期建议关闭代理内核的 IPv6 解析（`ipv6: false`）或开启 `filter-aaaa` 丢弃无用响应，优先保障 IPv4 分流稳定性。

---

## 三、家庭多终端共享并发 IP 风控与机场兼容性红线

很多用户把机场买回来第一件事就是往主路由 OpenWrt 一塞，以为“全屋几十台设备共用 1 个路由器就绝对稳”。从网络工程与机场运维风控双重视角来看，这里面既有巨大误区，也有品牌开放性红线。

### 1. 为什么在 OpenWrt 上必须避开纯专属客户端机场？

根据机场塔 `data/compatibility.json` 与 `data/brands.json` 全库 33 家品牌的核实记录，<strong>OpenWrt 软路由是只认开源标准订阅链接（Clash YAML / sing-box JSON / V2Ray URI）的封闭环境</strong>，无法安装任何 Windows `.exe` 或 Android `.apk` 专属端：
- <strong>明确可导入软路由的主流品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01，支持 Clash/通用订阅，且部分套餐标注不限设备，支持 IEPL 专线与企业级内网专线）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07，支持第三方订阅，建议用 OpenClash/Nikki 导入 Clash YAML）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、[小明 Cloud](/reviews/xiaoming-cloud/)（不在13家榜内，支持 Clash 订阅，须牢记其 `365天20元600G` 与 `40元2000G` 为全年总流量）、[可信云](/reviews/kexinyun/)。
- <strong>软路由用户绝对无法使用的品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云。这 7 家均严格不开放第三方订阅（`supportsThirdPartySub: false`）。即便像 Firefly、灵猫网络在宣传中标注“不限设备数量”，也仅仅针对它们自家的桌面/手机专属客户端，不可能写进 OpenClash 或 PassWall2。
- <strong>条件限制特例</strong>：[快狸](/reviews/kuaili/)（#13）仅一次性订阅支持 Clash，周期性套餐不可用；暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云等未明确开放第三方订阅政策的 brand，购买前切勿默认能导入软路由。

### 2. 家庭多终端并发与滥用风控拆解

虽然全屋设备经 OpenWrt NAT 后对外在落地节点侧呈现为路由器这 <strong>1 个公网来源 IP</strong>（通常比多人异地同时登录多设备更不容易触发跨城多 IP 封禁），但在多终端家庭环境中依然存在三类高发风控与稳定性隐患：
1. <strong>NAS / BT / PT 流量误入代理引发连接数雪崩与封号</strong>：
   如果家里 NAS、下载机或某台电脑运行 qBittorrent、迅雷、网盘高速 P2P 上传下载，一旦规则漏判导致成百上千个 UDP/TCP P2P 并发连接被送进机场节点，一方面软路由的 `conntrack` 连接追踪表与内存会暴涨卡死，另一方面极易触发机场后端关于 BT 滥用或单用户并发连接数超限的自动阻断机制。<strong>工程对策</strong>：在 OpenClash / Nikki 的控制面板中把 NAS/下载机 IP 设为绕过代理（仅放行特定元数据刮削域名或直连），并在本地规则明确拦截常规 BT/PT 协议端口进入代理出站。
2. <strong>手机外出用自带客户端 vs 回家连 Wi-Fi 双重叠加</strong>：
   当家人手机上装了小火箭或 FlClash 且开启状态回家连上已经跑着 OpenWrt 透明代理的 Wi-Fi 时，就会出现<strong>“套娃双层代理”</strong>——手机先加密发给本地软路由，软路由识别目标又是机场节点 IP（若未把节点服务器 IP 放行直连或遇到域名规则碰撞），极易出现双倍加密延迟、握手失败或同时占用多条并发会话。建议养成习惯：在软路由覆盖的家庭 Wi-Fi 下关闭手机/电脑本地代理软件（或利用部分支持 SSID 自动化切换的软件如 Surge/Stash/Quantumult X 配置“连接家庭 Wi-Fi 自动切换为直连模式”）。
3. <strong>结合实测记录拆分客厅流媒体与书房 AI 规则</strong>：
   全屋共享意味着电视看 Netflix/YouTube、书房跑 ChatGPT/Codex CLI 同时发生在同一台路由器上。参考机场塔收录的光速云 MiaoKo 实拍记录：62/70 节点中香港节点 OpenAI 多仅 `APP(HK)` 且 Gemini 失败、香港 TikTok 多失败；70 节点测试中新加坡与台湾 YouTube 多呈现 `送中(CN)`。如果在软路由上把全部流量粗暴设为“香港自动最低延迟”，必然导致书房 AI 报错或电视 YouTube 异常。通过 OpenClash / Nikki 的 `Rule-Provider` 在网关层直接按域名分流（香港跑日常浏览、新加坡/健康美国节点跑 AI 与解锁流媒体），全屋所有终端便能一次配置、共同受益。

---

## 四、软路由硬件性能匹配与带宽瓶颈对照

在软路由采购和排障中，经常有人问：“为什么我家千兆宽带加上机场专线，电脑单独跑能跑几百兆，放进软路由就卡在几十兆甚至面板打不开？”核心在于嵌入式 CPU 算力、加解密硬件指令集与闪存/内存容量限制。

### 1. 典型硬件平台与透明代理承载力对照表

| 硬件平台类型 | 代表芯片/设备 | 架构标识 | 内存与闪存特征 | 透明代理工程匹配建议 |
|---|---|---|---|---|
| <strong>入门低功耗 MIPS 硬路由</strong> | 老旧 MT7621 / 16MB–32MB Flash / 128MB–256MB RAM 设备 | `mipsel` / `mips` | 闪存极小、内存极紧、无硬件 AES 加速 | <strong>不建议跑 OpenClash / Mihomo</strong>（完整规则集与数据库极易 OOM 重启）；如非要运行，仅可考虑极致精简规则的 PassWall2 轻节点转发，不建议开启复杂 GeoSite 大库与并发测速 |
| <strong>主流 ARM64 轻软路由</strong> | RK3328 / RK3568 / MT7981 / MT7986 (R2S / R5S / 现代 Wi-Fi 6 硬路由) | `aarch64` | 通常 512MB–4GB RAM，带 ARMv8 AES 加密指令集 | <strong>高性价比甜点级</strong>：24.10+ 固件首推 <strong>Nikki</strong> 或 ImmortalWrt + <strong>HomeProxy</strong>（sing-box 内存省、吞吐表现优秀）；若闪存 >= 128MB 且内存 >= 1GB 也可流畅运行 OpenClash |
| <strong>x86_64 工控/N100 软路由</strong> | Intel J4125 / N5105 / N100 / N305 等多网口主机 | `x86_64` | 大内存（4GB–16GB）、大容量 SSD、完整 AES-NI 指令集 | <strong>全能顶配</strong>：OpenClash、Nikki、PassWall2、HomeProxy、v2rayA 任意选择，即使开启完整规则覆写、Fake-IP、高并发 `Hysteria 2` QUIC 与千兆加解密依然有充裕算力冗余 |

### 2. 硬件瓶颈与协议开销的隐蔽联系

1. <strong>QUIC 协议（Hysteria 2 / TUIC）的软路由 CPU 消耗</strong>：
   现代机场常用的 `Hysteria 2` 基于 UDP/QUIC，在跨网高丢包环境下表现突出，但 UDP 无法像常规 TCP 那样充分利用传统网卡的硬件 TSO/GRO 分段卸载特性，在高并发大带宽下载时对路由器 CPU 单核主频与中断处理压力显著高于 `VLESS + TCP` 或 `Shadowsocks`。老旧双核小路由在千兆环境下跑满 Hysteria 2 极易导致 CPU 占用飙高、网页丢包。
2. <strong>旁路由（单臂路由）模式还是主路由模式？</strong>
   - <strong>主路由模式</strong>（光猫桥接 -> OpenWrt 拨号兼做透明代理）：拓扑最简单、无异步路由（Asymmetric Routing）与 ICMP 重定向问题，故障隔离最清晰。
   - <strong>旁路由模式</strong>（硬路由主拨号 -> OpenWrt 仅作网关分流）：优势是不影响家里原主路由 Wi-Fi 稳定，软路由重启时只要手动把电脑/电视网关改回主路由就能恢复上网；但配置时务必注意关闭旁路由自身的 DHCP 冲突（或明确由旁路由接管 DHCP 网关与 DNS 下发），并关闭旁路由多余的防火墙 `SYN-flood` 防御或正确启用 LAN 口 IP 动态伪装（Masquerade）以防双向路径不对称导致 TCP 断流。

---

## 五、OpenWrt 透明代理部署五步核查 SOP

1. <strong>第一步：确认机场支持标准订阅与软路由架构</strong>
   前往 [品牌档案库](/brands/) 确认所用机场非“纯专属端”（光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云等均支持导入）；再通过 SSH 核实 OpenWrt 版本号、架构、`opkg/apk` 与 `fw3/fw4`。
2. <strong>第二步：精准匹配插件与底座</strong>
   `OpenWrt 24.10+ (fw4)` 且用 Clash YAML 优先选 <strong>Nikki</strong> 或 <strong>OpenClash</strong>；`ImmortalWrt` 且想省内存选 <strong>HomeProxy</strong>；纯 URI 与游戏 UDP 分流选 <strong>PassWall2</strong>。切勿把仅支持 24.10+ 的 Nikki 往老版本 iptables 固件里硬装。
3. <strong>第三步：配置无环 DNS 链条</strong>
   核查 `default-nameserver` 只保留纯国内直连 IP；启用 `Fake-IP` 模式并确认 `fake-ip-filter` 包含局域网、DDNS 与 NTP 域名；确认路由器系统时间已通过 NTP 同步正确。
4. <strong>第四步：建立分流规则与并发保护</strong>
   将 NAS/BT 下载主机加入直连绕过名单；根据机场实拍边界把 AI 服务与流媒体解锁域名分流至经核实可用的地区策略组，防止全屋共享同一个香港低延迟组导致 AI 报错。
5. <strong>第五步：断电重启恢复与备用直连验证</strong>
   配置完成后务必重启一次路由器，验证系统重启后规则、NTP 校时与透明代理服务能否自动拉起；同时确保手机等关键设备知道如何在应急时手动改回主路由直连网关或切换至不限时备用节点。

---

## 六、客户端兼容性即时查询

<ToolClientCompatibility />

---

## 七、OpenWrt 软路由代理高频 GEO 问答

<FaqAccordion :items="[
  { q: '为什么在 OpenWrt 上安装 Nikki（原 MihomoTProxy）总是报错无法安装或规则注入失败？', a: '根据机场塔客户端核实档案，Nikki 项目明确要求运行在 OpenWrt 24.10 及以上版本提供的 Firewall4（nftables）防火墙底座环境中，且仅支持 x86_64 与 aarch64 架构。若您的路由器是 OpenWrt 21.02 或基于旧版 iptables（fw3）的魔改固件，强行安装 Nikki 必定失败，此时应改用兼容旧底座的 OpenClash 或 PassWall2。' },
  { q: 'OpenClash、Nikki、PassWall2 和 HomeProxy 在软路由上应该怎么选？', a: '四者均为活跃维护方案，但适用固件与配置格式不同：机场下发标准 Clash YAML 且路由器为通用 OpenWrt（含老固件）选 OpenClash；使用官方 OpenWrt 24.10+ 且偏好轻量纯 nftables 的 Clash 生态选 Nikki；使用 ImmortalWrt 现代分支且偏爱 sing-box 极致低内存占用选 HomeProxy；机场仅下发 URI 节点链接、重视节点分流与游戏 UDP 转发选 PassWall2。' },
  { q: '软路由透明代理的 Fake-IP 和 Redir-Host 两种 DNS 模式有什么区别？如何选？', a: 'Redir-Host 会向远程代理发起真实 DNS 查询返回真实 IP 再由路由器拦截，对局域网 NAS、PT 下载和游戏机兼容性好，但易受并发查询延迟和 DNS 污染残留影响；Fake-IP 直接向内网设备返回 198.18.0.0/16 保留段虚构 IP，跳过本地解析等待、首包响应极快且能完美保留域名供规则分流，但须配置 fake-ip-filter 排除局域网主机、DDNS、NTP 对时与部分游戏联机域名。' },
  { q: '为什么一打开软路由透明代理，全家就彻底断网甚至路由器 CPU 飙升 100%？', a: '最常见元凶是 DNS 环路或机场域名死循环：例如 dnsmasq 把上游指向了 OpenClash/Nikki，而代理内核自身的 default-nameserver 又指向了 dnsmasq，或者未把机场订阅域名与节点服务器域名加入直连/Bootstrap 白名单，导致解析节点域名的流量又试图通过节点自身出去，引发死锁风暴与 CPU 满载。' },
  { q: '家庭全屋几十台设备接入软路由共享一条机场订阅，会触发机场的“多设备/并发IP风控”吗？', a: '在单出口透明代理下，局域网设备经过路由器 NAT 后对机场节点仅表现为路由器这 1 个 WAN 出口 IP，通常不会触发多 IP 异地风控；但需警惕两大隐患：第一，客厅设备或 NAS 跑 BT/PT 下载若误入代理通道，瞬间数千并发连接会直接打爆软路由内存并触发机场滥用封号；第二，若成员手机出门忘关客户端、回家又走软路由代理，或机场限制了严苛的单账号并发连接数，仍可能出现卡顿或警告。' },
  { q: '飞猫云、隐形人或快狸可以用在 OpenWrt 软路由上吗？', a: '飞猫云、隐形人（以及 Firefly、灵猫网络、SOGO云、闪跃、全球云）严格仅支持桌面/手机专属客户端，不提供第三方订阅链接，完全无法部署在 OpenWrt 路由器上；快狸则限定 Clash 与 Shadowrocket 仅限一次性订阅；软路由用户必须选用光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云等明确开放标准订阅的品牌。' }
]" />
