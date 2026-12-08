---
title: 2026第三方代理客户端百科全书：六大系统与24款软件官方渠道｜机场塔
shortTitle: 客户端百科
description: 覆盖 Windows、macOS、Android、iOS/iPadOS、Linux 与 OpenWrt 共 24 款代理客户端，深度对比开源通用端与机场专属端架构差异、Mihomo/sing-box/Xray内核演进、供应链安全警示与六大系统选端矩阵。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: CollectionPage
faqs:
  - q: 买了机场套餐后，为什么开源客户端支持 VLESS/Trojan 却还是不能导入？
    a: 因为“协议支持”与“订阅开放政策”是两件事。站内建档的飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云均标注为仅提供自研专属客户端（supportsThirdPartySub 为 false），不对外下发标准 Clash YAML 或 V2Ray 订阅链接；快狸则限定仅一次性订阅支持 Clash 与 Shadowrocket。购买前必须先在品牌档案确认是否开放第三方订阅。
  - q: Clash 原核停更之后，现在桌面端和安卓端应该选 Mihomo 还是 sing-box 客户端？
    a: 两者均为当前活跃维护的现代开源底座。如果您的机场下发标准 Clash YAML 订阅且习惯现成规则覆写生态，桌面端推荐 Clash Verge Rev、FlClash 或 Clash Nyanpasu，安卓推荐 Clash Meta for Android 或 FlClash；如果机场支持原生 JSON 或您偏好跨平台统一新协议（如 Hysteria 2、TUIC）与极简聚合管理，sing-box 官方端（SFA/SFI/SFM）、Hiddify 与 Karing 是更轻巧的选择。
  - q: 为什么 macOS 下载代理客户端时一定要区分 Intel (x64) 和 Apple Silicon (arm64)？
    a: M1/M2/M3/M4 系列 Mac 采用 arm64 架构，而旧款 Intel Mac 采用 x64 架构。若错误安装架构不匹配的包（或在 Apple Silicon 上长期通过 Rosetta 转译运行代理内核与 TUN 虚拟网卡），极易触发启动崩溃、CPU 占用异常升高或系统扩展权限加载失败，因此下载 Clash Verge Rev、FlClash、v2rayN 等官方包时必须核对文件后缀。
  - q: Google Play 商店里的 NekoBox 可以直接下载使用吗？
    a: 不建议且需高度警惕。NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目已明确提醒维护资源有限，并特别警告用户不要使用 Google Play 上已被第三方控制的同名 NekoBox 应用。安卓用户如无特定调试需求，优先从 GitHub 官方仓库获取 v2rayNG、FlClash、Clash Meta for Android 或 Hiddify。
  - q: Mihomo Party（Clash Party）为什么在总表中被标为“需关注维护/安全提示”？
    a: 根据机场塔客户端安全核查档案，Mihomo Party 虽在历史教程中较为常见，但其仓库与维护状态存在需持续观察的波动提醒，不宜未经核实就继续作为无条件首选客户端推荐；桌面 Mihomo 生态用户可优先考虑维护节奏更稳定的 Clash Verge Rev 或 FlClash。
  - q: iOS / iPadOS 上一定要花钱买 Shadowrocket（小火箭）或 Surge 5 吗？
    a: 并非绝对必须。Shadowrocket、Stash、Quantumult X 与 Surge 5 在美区等非大陆区 App Store 均为付费应用（Surge 5 含高阶订阅或应用内购买），但如果您仅需要日常接入现代 VLESS Reality、Hysteria 2 或 Clash 订阅，非大陆区 App Store 也有 sing-box (SFI)、Hiddify、Karing、Clash Mi 与 Streisand（免费起步）等合法合规的免费替代品；切勿轻信任何网站售卖或散播的“小火箭破解版”。
  - q: OpenWrt 软路由安装 Nikki（原 MihomoTProxy）为什么总报错无法运行？
    a: Nikki 项目明确依赖 OpenWrt 24.10 及以上版本提供的 Firewall4（nftables）透明代理架构。如果您使用的是 OpenWrt 21.02/22.03 或更早的 iptables 旧固件，强行安装 Nikki 会导致规则注入失败，此时应改用兼容范围更广的 OpenClash、PassWall2 或针对 ImmortalWrt/现代环境的 HomeProxy。
  - q: 为什么浏览器能正常访问海外网页，但终端里的 Codex CLI、Git 或 Docker 却全部超时？
    a: 因为终端命令行工具默认不读取桌面图形端设置的“系统代理（HTTP/SOCKS）”。解决办法是在 Clash Verge Rev、FlClash、v2rayN 或 sing-box 中以管理员/Root 权限开启“TUN 虚拟网卡模式”（在操作系统 L3 网络层接管全部流量），或者在终端手动 export HTTP_PROXY 与 HTTPS_PROXY 环境变量。
---

# 第三方代理客户端百科（六大系统 × 24 款核实档案）

> <strong>核心选端结论（Answer-First）</strong>：机场代理生态分为<strong>第三方通用客户端</strong>（如 Clash Verge Rev、v2rayN、Shadowrocket、FlClash、Hiddify）与<strong>机场自研专属客户端</strong>（如飞猫云、隐形人、灵猫网络）。客户端本身支持某协议不等于能导入某机场订阅（须先核实品牌是否开放订阅链接）。本中心全部软件仅指向核实后的 GitHub 官方发布页、官方文档或官方 App Store，绝不提供来路不明的安装包镜像。

---

## 一、六大操作系统入口

不同操作系统对网络协议栈接管权限、后台保活机制与软件分发渠道的限制截然不同。点击下方对应系统专题，查看面向该系统的安装流程、架构区分与排错提示：

- [Windows 电脑客户端指南](/clients/windows/)：Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing 对比与管理员权限 TUN 模式。
- [macOS 苹果电脑客户端指南](/clients/macos/)：强区分 <strong>Intel (x64)</strong> 与 <strong>Apple Silicon (arm64)</strong> 芯片安装包及系统扩展授权。
- [Android 安卓客户端指南](/clients/android/)：v2rayNG、FlClash、CMFA、Hiddify 及 <strong>NekoBox Play 商店防骗警告</strong>。
- [iOS / iPadOS 客户端指南](/clients/ios/)：Shadowrocket、Stash、Quantumult X、Surge 5 非大陆区付费属性与免费备选方案。
- [Linux 桌面与服务器指南](/clients/linux/)：DEB/RPM/AppImage 格式、无桌面 Web 管理端 v2rayA 与 sing-box 服务化部署。
- [OpenWrt / 软路由插件指南](/clients/openwrt/)：OpenClash、PassWall2、HomeProxy 与 <strong>Nikki（OpenWrt 24.10+ 依赖）</strong>。

---

## 二、客户端兼容性即时查询

在选择客户端之前，建议先通过下方内置的兼容性查询工具，交叉核对您的<strong>操作系统、目标机场品牌开放政策以及协议类型</strong>，避免出现“买完才发现不能导入”的返工成本：

<ToolClientCompatibility />

---

## 三、全部 24 款代理客户端总表

下表汇总了机场塔截至 2026 年 12 月 8 日核实入库的全部 <strong>24 款第三方代理客户端</strong>。每一款的官方获取渠道、支持协议栈及安全维护提示均经过仓库对照核查：

| 软件名称 | 支持系统 | 网络内核 | 支持协议 | 官方获取渠道 | 维护与安全提示 |
|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | windows, macos, linux | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [v2rayN](/clients/v2rayn/) | windows, macos, linux | xray, sing-box, mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [v2rayNG](/clients/v2rayng/) | android | xray | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [FlClash](/clients/flclash/) | windows, macos, android, linux | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | windows, macos, linux | mihomo, clash-rs | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [Clash Meta for Android](/clients/clash-meta-for-android/) | android | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [Mihomo Party](/clients/mihomo-party/) | windows, macos, linux | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 需关注维护/安全提示 |
| [Clash Mi](/clients/clash-mi/) | windows, macos, android, ios, linux | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub / App Store | 活跃维护 |
| [Shadowrocket](/clients/shadowrocket/) | ios, macos | proprietary | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, AnyTLS | App Store (非大陆区) | 需关注维护/安全提示 |
| [Stash](/clients/stash/) | ios, macos | proprietary | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | App Store (非大陆区) | 需关注维护/安全提示 |
| [Quantumult X](/clients/quantumult-x/) | ios, macos | proprietary | VMess, VLESS, Trojan, Shadowsocks | App Store (非大陆区) | 需关注维护/安全提示 |
| [Surge 5 / Surge Mac](/clients/surge/) | ios, macos | proprietary | VMess, Trojan, Shadowsocks, Hysteria 2, Snell | App Store / nssurge.com | 需关注维护/安全提示 |
| [sing-box (SFA / SFI / SFM)](/clients/sing-box/) | windows, macos, android, ios, linux | sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, TUIC | GitHub / 官方文档 / App Store | 活跃维护 |
| [Hiddify](/clients/hiddify/) | windows, macos, android, ios, linux | sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub / App Store | 活跃维护 |
| [Karing](/clients/karing/) | windows, macos, android, ios, linux | sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub / App Store | 活跃维护 |
| [NekoBox for Android](/clients/nekobox/) | android | sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub (警告勿用第三方Play版) | 需关注维护/安全提示 |
| [Streisand](/clients/streisand/) | ios | xray, sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | App Store (非大陆区) | 活跃维护 |
| [Potatso](/clients/potatso/) | ios | proprietary | Shadowsocks, ShadowsocksR, VLESS, VMess, Trojan, Hysteria 2 | App Store / potatso.com | 活跃维护 |
| [OneClick](/clients/oneclick/) | ios | proprietary | VMess, Shadowsocks, Trojan | App Store (核对开发者信息) | 需关注维护/安全提示 |
| [v2rayA](/clients/v2raya/) | linux, windows, macos, openwrt | xray, mihomo | VLESS, VMess, Trojan, Shadowsocks | GitHub | 活跃维护 |
| [OpenClash](/clients/openclash/) | openwrt | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [PassWall2](/clients/passwall2/) | openwrt | xray, sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 活跃维护 |
| [Nikki (原MihomoTProxy)](/clients/nikki/) | openwrt | mihomo | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub | 需关注维护/安全提示 |
| [HomeProxy](/clients/homeproxy/) | openwrt | sing-box | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | GitHub (ImmortalWrt / 社区分支) | 活跃维护 |

---

## 四、开源通用客户端 vs 机场自研专属端：架构、风控与自由度深度对比

在挑选机场和客户端之前，用户必须先厘清代理软件领域的分水岭：<strong>您是在使用“与节点服务完全解耦的第三方通用客户端”，还是在使用“由特定机场厂商封装下发的专属客户端”？</strong>这两种模式在底层权限、业务灵活性与长期风险敞口上有着根本差异。

### 1. 架构控制权与工程能力对照

| 评估维度 | 开源/第三方通用客户端（如 CVR / v2rayN / Shadowrocket / OpenClash） | 机场自研专属客户端（登录即用型） |
|---|---|---|
| <strong>配置与规则控制权</strong> | 用户完全掌控本地规则集、DNS 模式（Fake-IP / Redir-Host）、脚本覆写（Override）与策略组自动测速 | 由机场后端统一下发模板或封装内核，大多数只开放极简的“智能/全局”两档开关 |
| <strong>多机场聚合与双线容灾</strong> | <strong>支持</strong>：可在同一个软件内同时导入主力机场与不限时备用机场，或按平台分流（如香港走高速日常、新加坡走 AI） | <strong>不支持</strong>：一个专属端绑定一家账号体系，遇到线路波动只能整体切换或同时安装多个互抢系统代理的软件 |
| <strong>软路由与无桌面 Linux 部署</strong> | <strong>支持</strong>：可将标准 Clash YAML 或 URI 订阅导入 OpenWrt（OpenClash / Nikki / PassWall2 / HomeProxy）或服务器 v2rayA | <strong>不支持</strong>：绝大多数专属端仅发布 Windows / macOS / Android 桌面与手机版，无法部署在路由器固件上 |
| <strong>协议栈透明性与安全审计</strong> | 开源客户端源码可在 GitHub 公开审查，数字签名与发行校验值清晰；闭源商业端（Shadowrocket/Surge）亦经过苹果 App Store 沙盒审核 | 闭源封装，用户难以独立核查内置内核版本、是否额外植入遥测或本地监听端口行为 |
| <strong>新手学习门槛</strong> | 需自行完成下载、导入订阅、理解系统代理与 TUN 开关（约 10–15 分钟学习成本） | 极低：官网下载安装包、输入账号密码登录即可点击连接，适合纯零基础轻度浏览人群 |

### 2. 站内 33 家机场品牌的客户端开放政策分布

根据机场塔截至 2026-12-08 的全库审计（`data/brands.json`），33 家建档品牌在第三方客户端支持上明显分化为四个阵营，用户千万不要先下载好 Clash 再盲目买单：

- <strong>双轨兼备（既有自研端，也开放第三方订阅）</strong>：[光速云](/reviews/guangsuyun/)（明确支持 Clash、Shadowrocket 与自研端）、[大佬云](/reviews/dalaoyun/)、[极连云](/reviews/jilianyun/)、[速界](/reviews/speedworld/)、[光年梯](/reviews/guangnianti/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云。这类品牌既方便新手，也为高阶玩家保留了软路由与 TUN 分流自由度。
- <strong>纯第三方开放型（无自研端，直接提供标准订阅）</strong>：[小明 Cloud](/reviews/xiaoming-cloud/)（支持 Clash 与 Shadowrocket）与 [可信云](/reviews/kexinyun/)（支持第三方客户端）。
- <strong>严格封闭专属端（不提供第三方订阅链接）</strong>：[飞猫云](/reviews/flycat/)、[隐形人](/reviews/invisible/)、Firefly、灵猫网络、SOGO云、闪跃、全球云。这 7 家品牌在档案中均明确记录 `supportsThirdPartySub: false`，买完后无法导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由。
- <strong>特殊混合限制与未明状态</strong>：[快狸](/reviews/kuaili/) 属于极少见的混合限制特例——其 Clash 与 Shadowrocket 第三方订阅<strong>明确仅限一次性订阅</strong>，周期性套餐需依赖其自研客户端或先行核实；而暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云及历史归档 4 家在原始资料中未明确声明第三方订阅政策（`supportsThirdPartySub: null`），下单前建议先在服务面板或客服渠道核实。

---

## 五、代理内核演进图谱：Mihomo vs sing-box vs Xray-core vs 闭源商业内核

很多新手容易把“图形界面软件”和“底层代理内核”混为一谈。事实上，决定您的设备能否解析 `VLESS Reality`、`Hysteria 2`、`AnyTLS` 或复杂策略组规则的，并不是漂亮的外壳按钮，而是软件内部封装的 <strong>代理内核（Proxy Core）</strong>。理解当前四大内核的演进脉络，能帮您彻底看懂选端逻辑。

```
[ 2019–2023 原生 Clash 生态 ] ── 原核停更后分流 ──▶ [ Mihomo (原 Clash.Meta) ]
                                                        ├─ 继承 Clash YAML 配置语法
                                                        └─ 补齐 VLESS / Hysteria 2 / TUIC / 现代分流

[ V2Ray 早期生态 ] ── 性能与传输协议进化 ──────────▶ [ Xray-core ]
                                                        └─ 主导 VLESS / XTLS / Vision / Reality 协议标准

[ 现代统一通用代理平台 ] ── 从零重构跨平台架构 ──────▶ [ sing-box ]
                                                        └─ 原生 JSON 配置、低内存占用、官方 SFA/SFI/SFM 全平台覆写

[ 苹果生态独立实现 ] ── 自研闭源商业规则引擎 ────────▶ [ Proprietary 商业内核 ]
                                                        └─ Shadowrocket / Stash / Quantumult X / Surge 5
```

### 1. Mihomo（Clash.Meta）：规则分流与 Clash YAML 生态的主力接班人

原版 Clash 内核停止维护后，由开源社区 MetaCubeX 持续维护的 <strong>Mihomo（前称 Clash.Meta）</strong> 成为事实上的行业继承者。它完整保留了中文机场生态最熟悉的 `Clash YAML` 订阅格式，同时大幅拓展了原本旧版 Clash 不支持的 `VLESS`、`Hysteria 2`、`TUIC` 与更细粒度的 `GEOIP / GEOSITE / Rule-Provider` 规则能力。目前桌面端的 <strong>Clash Verge Rev</strong>、<strong>FlClash</strong>、<strong>Clash Nyanpasu</strong>、<strong>Clash Mi</strong>，安卓端的 <strong>Clash Meta for Android（CMFA）</strong>，以及 OpenWrt 上的 <strong>OpenClash</strong> 与 <strong>Nikki</strong>，均以 Mihomo 作为核心引擎（具体版本迭代历史可延伸阅读 [Mihomo 与旧 Clash 客户端关系](/academy/mihomo-and-clash/)）。

### 2. sing-box：面向现代协议与资源受限设备的统一底座

由 SagerNet 团队主导的 <strong>sing-box</strong> 不再背负历史 YAML 兼容包袱，采用结构化更严密的 <strong>原生 JSON 配置</strong>，在内存管理、并发性能与现代传输协议（包括 VLESS、Trojan、Hysteria 2、TUIC 与内置 DNS/TUN 集成）上表现尤为出色。除了官方跨平台客户端 <strong>SFA（Android）/ SFI（iOS）/ SFM（macOS）</strong> 外，深受新手欢迎的 <strong>Hiddify</strong>、<strong>Karing</strong>、安卓端 <strong>NekoBox</strong>、iOS 备选端 <strong>Streisand</strong> 以及 OpenWrt 新锐插件 <strong>HomeProxy</strong> 与 <strong>PassWall2</strong> 均引入了 sing-box 内核。对于追求一台电脑和手机跨平台配置一致、或软路由内存有限的用户，sing-box 体系具有极高工程价值。

### 3. Xray-core：VLESS 与 Reality 协议栈的源头核心

<strong>Xray-core</strong>（源于 XTLS 项目）是当前 `VLESS`、`XTLS-RPRX-Vision` 以及抗探测特性突出的 `VLESS-Reality`（如一翻云等品牌使用的协议）的源头标准制定者。虽然 Xray 原生不包含 Clash 那套复杂的策略组自动测速面板，但其在 Windows/macOS 的 <strong>v2rayN</strong>、安卓端的 <strong>v2rayNG</strong>、Linux Web 端 <strong>v2rayA</strong> 与软路由 <strong>PassWall2</strong> 中依然扮演关键角色。当部分机场下发纯 URI 节点链接（`vless://`、`vmess://`、`trojan://`）而非 Clash YAML 时，v2rayN / v2rayNG 往往具有最原汁原味的解析兼容性。

### 4. 闭源商业内核（Apple 生态专有实现）

在 iOS 与 macOS 平台，受限于苹果 App Store 严格的网络扩展（Network Extension）内存配额（早期 iOS 限制在 15MB–50MB 级别）与沙盒机制，独立开发者构建了高度优化的闭源商业内核：
- <strong>Shadowrocket（小火箭）</strong>：支持标准节点 URI、自带配置格式以及部分 Clash 规则映射，甚至已快速跟进如 <strong>AnyTLS</strong>（站内光速云部分节点实测记录出现过该协议）等新兴传输协议，是 iPhone 用户的最大公约数。
- <strong>Stash</strong>：专为希望在 iPhone/Mac 上原封不动沿用桌面 `Clash YAML` 策略组的用户设计。
- <strong>Quantumult X（圈X）与 Surge 5</strong>：面向高阶玩家，支持 HTTP/HTTPS 脚本重写、MITM 解密调试、请求实时抓包与精细 DNS 映射，但需注意 Surge 5 采用应用内订阅/授权体系且 `VLESS` 支持需核对最新模块版本，Quantumult X 亦不能直接生搬 Clash 全套 YAML 语法。

### 5. 三大订阅配置格式与本地覆写（Override）实务

对于支持第三方订阅的机场而言，后台下发的通常只有三类格式：`Clash YAML`（供 Mihomo 系及 Stash、Karing 使用）、`sing-box JSON`（供 SFI/SFA/SFM、Hiddify 使用）以及 `Base64 / V2Ray URI` 节点链接列表（供 v2rayN、v2rayNG、Shadowrocket、Streisand、PassWall2 使用）。工程实践中，<strong>机场默认下发的 YAML 规则往往偏向通用保守</strong>，既可能未针对 AI 平台做独立分流，也可能未把全部国内直连域名更新到最新列表。

因此，开源通用客户端的核心价值不仅在于“能连上”，更在于<strong>本地规则覆写（Override / Merge）与多订阅聚合</strong>能力。在 Clash Verge Rev、FlClash 与 Clash Nyanpasu 中，用户可以通过脚本覆写为特定域名（如 `openai.com`、`anthropic.com`、`gemini.google.com`）单独追加新加坡或美国专用策略组，而无需每次更新机场订阅时手动重改配置文件；在 Karing 或 Hiddify 等 sing-box 系客户端中，则可通过内置规则集与分流模板实现一键多机场合并调度，既保留了主力订阅的低延迟优势，又能在单个节点异常时实现无感故障切换。

---

## 六、六大操作系统工程选端矩阵与部署要点

不同操作系统的网络权限模型差异极大。以下矩阵按<strong>“主力首选 / 多协议或进阶备选 / 核心系统级避坑点”</strong>列出六大平台的实务部署准则：

| 操作系统 | 主力推荐客户端 | 进阶与特定场景备选 | 工程部署与架构避坑红线 |
|---|---|---|---|
| <strong>Windows</strong> | Clash Verge Rev / FlClash | v2rayN（多核切换）/ Hiddify / Karing | 启用 <strong>TUN 模式</strong> 必须安装并启动系统服务模式（Service Mode），否则只能通过系统代理接管浏览器，终端 Codex CLI、Docker、WSL2 仍会直连超时；部分安全软件可能误报内核可执行文件，需从 GitHub Releases 核验后放行。 |
| <strong>macOS</strong> | Clash Verge Rev / FlClash | Clash Nyanpasu / Stash / Surge Mac / SFM | <strong>强区分芯片架构</strong>：Apple Silicon（M1–M4）必须下载 `arm64` / `aarch64` 安装包，Intel 老机型必须选 `x64` / `x86_64`；打开首次启动拦截时需在“隐私与安全性”授权；如需接管终端 CLI，建议开启 TUN 模式或配合 Shell 环境变量。 |
| <strong>Android</strong> | v2rayNG / Clash Meta for Android / FlClash | Hiddify / Karing / SFA (sing-box) | 务必将客户端加入手机厂商省电白名单并开启“后台自启动/锁定”，防止熄屏断流；善用“分应用代理（绕过中国大陆/指定金融 App）”；<strong>严禁从 Google Play 下载第三方控制的同名 NekoBox</strong>。 |
| <strong>iOS / iPadOS</strong> | Shadowrocket / Stash（付费）或 Streisand / Karing（免费起步） | Quantumult X / Surge 5 / Hiddify / SFI | 大陆区 App Store 无法搜索下载上述工具，需使用合规非大陆区 Apple ID；切勿在搜索引擎或第三方网站购买/下载所谓“小火箭共享账号防锁死脚本”或“IPA 破解版”，以防设备被远程锁定或配置被窃。 |
| <strong>Linux</strong> | Clash Verge Rev / FlClash / v2rayA | sing-box 原生服务 / Clash Nyanpasu | 桌面版提供 `.deb`、`.rpm` 与 `.AppImage` 三类打包格式，注意区分发行版依赖；无桌面服务器或开发机强烈建议使用 <strong>v2rayA</strong>（Web UI 管理）或以 systemd 守护进程运行原生 `sing-box` / `mihomo` 核心。 |
| <strong>OpenWrt</strong> | OpenClash / PassWall2 | HomeProxy / Nikki（原 MihomoTProxy） | 刷写或安装插件前先核对路由器 CPU 架构（`x86_64`、`aarch64`、`mipsle` 等）与闪存剩余空间；<strong>Nikki 硬性要求 OpenWrt 24.10 及以上（Firewall4 / nftables）</strong>，老版本固件请坚持使用 OpenClash 或 PassWall2。 |

---

## 七、客户端供应链安全核查红线（四项必查）

代理客户端会接触到用户设备的全部 DNS 查询、明文 HTTP 请求头甚至全局 TUN 流量，一旦安装到被篡改的“李鬼软件包”，后果远比机场线路本身慢严重得多。机场塔在构建 24 款客户端档案时，专门针对当前中文圈高频踩坑点设立了四项安全核查红线：

1. <strong>警惕 Google Play 同名冒牌劫持（以 NekoBox 为代表）</strong>：
   开源社区不少开发者精力有限，未能同步维护应用商店渠道。根据官方项目维护说明，<strong>NekoBox for Android</strong> 官方项目已声明维护资源有限，并明确发出警告：<strong>Google Play 上架的同名 NekoBox 已被第三方接管控制，切勿使用</strong>。所有开源安卓客户端均应以 GitHub 官方仓库 Releases 页面作为唯一可信发布源（核对仓库 Owner 名称，例如 `2dust`、`MetaCubeX`、`SagerNet`、`concord-net`、`hiddify`、`KaringX`）。
2. <strong>关注桌面端维护状态与停更迁移风险（以 Mihomo Party 为代表）</strong>：
   在桌面端生态中，部分软件因作者个人原因或团队变更会出现维护停滞或安全响应滞后。站内档案已依据真实核查记录，对 <strong>Mihomo Party（Clash Party）</strong> 明确标注 `watch_maintenance`（需关注维护/安全提示），提醒读者不宜未经核实就将其标为无条件首选；桌面端建议优先选择社区审查高频、提交记录连续的 Clash Verge Rev、FlClash 或 v2rayN。
3. <strong>核查非大陆区 App Store 开发者主体与“免费破解”钓鱼站</strong>：
   中国大陆区长期存在大量以“Clash 官方中文网”“小火箭免费下载站”“Shadowrocket 官网”为名的 SEO 钓鱼站点，诱导用户下载捆绑木马的 Windows `.exe` 或登录陌生 Apple ID。请牢记：Shadowrocket、Stash、Quantumult X、Surge 5 与 Potatso 根本不存在所谓“免费官网中文破解版”；下载 <strong>OneClick</strong> 等名字较通用的 App Store 工具时，也必须逐字核对开发者主体并确认协议支持范围（OneClick 仅覆盖 VMess、Shadowsocks 与 Trojan 基础订阅，不支持 VLESS 与 Hysteria 2）。
4. <strong>防范订阅链接泄露与本地代理端口暴露</strong>：
   订阅 URL 本质上等同于您的机场账密凭证。切勿将包含个人 Token 的订阅链接直接粘贴到陌生的在线“订阅转换网站”或公开的代码仓库中；在局域网或公司内网使用 Clash / v2rayN 时，如无给其他设备提供代理的需求，务必保持关闭 `Allow LAN（允许局域网连接）`，防止同网段其他主机扫描并盗用您的代理流量。

---

## 八、客户端与协议搭配实战决策树

如果您仍然不确定自己的设备应该从哪一款开始上手，可以对照下方四条典型使用路径直接对号入座：

- <strong>路径 A：多平台全兼容、注重直观界面与规则切换（Windows / macOS / Android 通用）</strong>
  选型组合：确认机场支持通用订阅（如光速云、星岛梦、极连云、光年梯、小明 Cloud 等）→ 桌面端安装 <strong>Clash Verge Rev</strong> 或 <strong>FlClash</strong>，安卓端同步安装 <strong>FlClash</strong> 或 <strong>Clash Meta for Android</strong> → 全部沿用同一份 Clash YAML 订阅，策略组习惯零成本迁移。
- <strong>路径 B：追求轻量多协议与全端免费零门槛（含非大陆区 iOS 免费起步）</strong>
  选型组合：全平台选择基于 sing-box 的 <strong>Karing</strong> 或 <strong>Hiddify</strong>（iOS 亦可单独搭配 <strong>Streisand</strong> 或官方 <strong>SFI</strong>）→ 自动兼容 Clash YAML、sing-box JSON 与 URI 订阅 → 无需购买额外付费 App 即可完整跑通 VLESS Reality 与 Hysteria 2。
- <strong>路径 C：AI 编程开发、终端 CLI 与 Docker 高频工作流（macOS / Linux / Windows）</strong>
  选型组合：桌面端选 <strong>Clash Verge Rev</strong>（开启服务模式 + TUN）或 <strong>v2rayN</strong> / Linux 无桌面选 <strong>v2rayA</strong> → 在规则中将香港留作日常低延迟通道，将新加坡/美国策略组独立锁定给 `OpenAI`、`Anthropic` 与 `Gemini` → 配合 TUN 虚拟网卡彻底解决 `Codex CLI` 与包管理器超时问题（详见 [AI 办公网络专区](/ai/)）。
- <strong>路径 D：家庭客厅电视、游戏机与全屋多终端透明代理（OpenWrt 软路由）</strong>
  选型组合：先通过 SSH 或固件信息确认 OpenWrt 版本与内核架构 → OpenWrt 24.10+ 且偏好 Clash YAML 可选 <strong>Nikki</strong> 或 <strong>OpenClash</strong>；使用 ImmortalWrt 或偏好 sing-box 轻量化选 <strong>HomeProxy</strong> 或 <strong>PassWall2</strong> → 路由器接管电视机顶盒流量后，仍需在 [流媒体研究专区](/scenarios/) 定期检查节点是否出现 `送中(CN)` 或地区偏移。

---

## 九、第三方客户端高频 GEO 问答

<FaqAccordion :items="[
  { q: '买了机场套餐后，为什么开源客户端支持 VLESS/Trojan 却还是不能导入？', a: '因为“协议支持”与“订阅开放政策”是两件事。站内建档的飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云均标注为仅提供自研专属客户端（supportsThirdPartySub 为 false），不对外下发标准 Clash YAML 或 V2Ray 订阅链接；快狸则限定仅一次性订阅支持 Clash 与 Shadowrocket。购买前必须先在品牌档案确认是否开放第三方订阅。' },
  { q: 'Clash 原核停更之后，现在桌面端和安卓端应该选 Mihomo 还是 sing-box 客户端？', a: '两者均为当前活跃维护的现代开源底座。如果您的机场下发标准 Clash YAML 订阅且习惯现成规则覆写生态，桌面端推荐 Clash Verge Rev、FlClash 或 Clash Nyanpasu，安卓推荐 Clash Meta for Android 或 FlClash；如果机场支持原生 JSON 或您偏好跨平台统一新协议（如 Hysteria 2、TUIC）与极简聚合管理，sing-box 官方端（SFA/SFI/SFM）、Hiddify 与 Karing 是更轻巧的选择。' },
  { q: '为什么 macOS 下载代理客户端时一定要区分 Intel (x64) 和 Apple Silicon (arm64)？', a: 'M1/M2/M3/M4 系列 Mac 采用 arm64 架构，而旧款 Intel Mac 采用 x64 架构。若错误安装架构不匹配的包（或在 Apple Silicon 上长期通过 Rosetta 转译运行代理内核与 TUN 虚拟网卡），极易触发启动崩溃、CPU 占用异常升高或系统扩展权限加载失败，因此下载 Clash Verge Rev、FlClash、v2rayN 等官方包时必须核对文件后缀。' },
  { q: 'Google Play 商店里的 NekoBox 可以直接下载使用吗？', a: '不建议且需高度警惕。NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目已明确提醒维护资源有限，并特别警告用户不要使用 Google Play 上已被第三方控制的同名 NekoBox 应用。安卓用户如无特定调试需求，优先从 GitHub 官方仓库获取 v2rayNG、FlClash、Clash Meta for Android 或 Hiddify。' },
  { q: 'Mihomo Party（Clash Party）为什么在总表中被标为“需关注维护/安全提示”？', a: '根据机场塔客户端安全核查档案，Mihomo Party 虽在历史教程中较为常见，但其仓库与维护状态存在需持续观察的波动提醒，不宜未经核实就继续作为无条件首选客户端推荐；桌面 Mihomo 生态用户可优先考虑维护节奏更稳定的 Clash Verge Rev 或 FlClash。' },
  { q: 'iOS / iPadOS 上一定要花钱买 Shadowrocket（小火箭）或 Surge 5 吗？', a: '并非绝对必须。Shadowrocket、Stash、Quantumult X 与 Surge 5 在美区等非大陆区 App Store 均为付费应用（Surge 5 含高阶订阅或应用内购买），但如果您仅需要日常接入现代 VLESS Reality、Hysteria 2 或 Clash 订阅，非大陆区 App Store 也有 sing-box (SFI)、Hiddify、Karing、Clash Mi 与 Streisand（免费起步）等合法合规的免费替代品；切勿轻信任何网站售卖或散播的“小火箭破解版”。' },
  { q: 'OpenWrt 软路由安装 Nikki（原 MihomoTProxy）为什么总报错无法运行？', a: 'Nikki 项目明确依赖 OpenWrt 24.10 及以上版本提供的 Firewall4（nftables）透明代理架构。如果您使用的是 OpenWrt 21.02/22.03 或更早的 iptables 旧固件，强行安装 Nikki 会导致规则注入失败，此时应改用兼容范围更广的 OpenClash、PassWall2 或针对 ImmortalWrt/现代环境的 HomeProxy。' },
  { q: '为什么浏览器能正常访问海外网页，但终端里的 Codex CLI、Git 或 Docker 却全部超时？', a: '因为终端命令行工具默认不读取桌面图形端设置的“系统代理（HTTP/SOCKS）”。解决办法是在 Clash Verge Rev、FlClash、v2rayN 或 sing-box 中以管理员/Root 权限开启“TUN 虚拟网卡模式”（在操作系统 L3 网络层接管全部流量），或者在终端手动 export HTTP_PROXY 与 HTTPS_PROXY 环境变量。' }
]" />
