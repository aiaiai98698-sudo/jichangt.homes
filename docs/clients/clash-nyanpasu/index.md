---
title: Clash Nyanpasu 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Clash Nyanpasu
description: Clash Nyanpasu 完整技术档案：支持 windows, macos, linux 平台、mihomo, clash-rs 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Clash Nyanpasu 最核心的技术特点是什么？它和 Clash Verge Rev 有何不同？
    a: 两者都采用基于 Tauri 的跨平台桌面架构且活跃维护，支持标准 Clash YAML 与系统服务/TUN。Clash Nyanpasu 的最大差异化在于原生支持多内核切换（同时内置或可管理 mihomo 与 clash-rs 内核）以及独立的配置文件增强链条（Profile Merge 与脚本增强），适合喜欢对比测试不同底层内核表现的进阶用户。
  - q: 在 Clash Nyanpasu 中，mihomo 内核和 clash-rs 内核应该优先选哪个？
    a: 日常连接商业机场推荐默认使用 mihomo 内核。因为 mihomo 全面覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 协议，且对机场常用的 Rule-Set、Sniffer 嗅探和 Fake-IP 规则兼容最完整；clash-rs 是基于 Rust 编写的轻量内核，适合技术探索或特定兼容场景测试，切换到 clash-rs 前需核实机场节点协议是否都在其当前支持范围内。
  - q: 为什么在 Clash Nyanpasu 里修改了订阅配置内容，过几天节点一刷新就全被还原了？
    a: 因为远程订阅每次自动更新都会重新下载机场服务器下发的 YAML 原文并覆盖缓存。正确的修改姿势是使用 Nyanpasu 提供的配置文件增强（Merge / JavaScript 等覆写链），把你的自定义直连域名、AI 节点策略组或 DNS 修改挂接为增强脚本，这样每次订阅更新后系统会自动重新注入规则。
  - q: 哪些机场确认兼容 Clash Nyanpasu？有哪些品牌明确无法导入？
    a: 兼容标准 Clash YAML 的品牌均可使用，例如光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯与梯子云；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研客户端，不提供第三方订阅。
  - q: 搜索到的“Nyanpasu 中文镜像站”安装包靠谱吗？
    a: 不靠谱。Clash Nyanpasu 的唯一官方开源发布渠道为 GitHub 仓库 libnyanpasu/clash-nyanpasu，基于 GPL-3.0 协议免费开源。任何搜索引擎推广页、第三方镜像下载站或网盘分享的压缩包均存在篡改风险，请直接核对 GitHub 官方 Releases。
---

# Clash Nyanpasu 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：基于Tauri的跨平台Clash图形端，强调多内核切换与配置文件增强。官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在 Clash 桌面端衍生分支百花齐放的演进过程中，<strong>Clash Nyanpasu（简称 Nyanpasu）</strong> 走出了一条极客味浓厚的工程路径。它同样采用轻量化的 Tauri 框架打造桌面界面，但在底层调度和配置管理上做了更激进的模块化设计——不仅默认搭载主力 <strong>Mihomo</strong> 内核，还将用 Rust 重写的 <strong>clash-rs</strong> 纳入多内核管理体系，并提供了灵活的配置文件增强管线（Profile Enhancement）。结合机场塔（[jichangt.homes](https://jichangt.homes)）`data/clients.json` 与 `data/compatibility.json` 的真实档案，本文将系统拆解 Clash Nyanpasu 的技术架构、多内核切换边界、订阅与 TUN/DNS 实战配置及故障排查方案。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Clash Nyanpasu（Nyanpasu） |
| <strong>支持操作系统</strong> | windows, macos, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | mihomo, clash-rs |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/libnyanpasu/clash-nyanpasu" target="_blank" rel="nofollow noopener">https://github.com/libnyanpasu/clash-nyanpasu ↗</a> |

---

## 二、多内核架构剖析：`mihomo` 与 `clash-rs` 如何取舍？

与绝大多数单一绑定 Mihomo 的客户端不同，Clash Nyanpasu 在核心架构上把“代理内核”做成了可插拔、可热切换的独立组件，当前档案记录其支持 `mihomo` 与 `clash-rs` 两套核心引擎，且项目本身维持 <strong>活跃维护（active）</strong> 状态。

### 1. 日常主力首选 `mihomo` 内核

对于绝大多数购买商业机场服务的用户而言，在 Nyanpasu 的内核管理面板中保持选用 <strong>`mihomo`</strong> 是最稳妥的选择：
- <strong>协议支持完整</strong>：全面支持现代机场高频部署的 `VLESS`、`Hysteria 2`、`Trojan`、`Shadowsocks` 与 `VMess`，在应对类似光速云、一翻云等品牌下发的新型传输参数时不易发生字段解析失败。
- <strong>高级分流生态兼容度最高</strong>：机场官方下发的 `Clash YAML` 配置中常见的 `rule-providers`（外部规则集）、`geox`（GeoSite / GeoIP 数据库）、`sniffer` 域名嗅探与复杂策略组逻辑，均以 Mihomo 语法作为事实标准。

### 2. Rust 路线内核 `clash-rs` 的定位与使用边界

<strong>`clash-rs`</strong> 是由开源社区采用 Rust 语言重写的 Clash 协议兼容内核，强调内存安全与轻量化并发表现。在 Clash Nyanpasu 中切换至 `clash-rs` 适合以下场景：
- 希望在资源受限的设备上观察不同核心实现的内存与 CPU 占用差异；
- 节点仅使用基础标准协议且配置文件结构简单，进行纯技术对比测试。

<strong>切勿盲目切换的边界提醒</strong>：当您的机场订阅中包含最新的拓展传输字段、特殊 `Hysteria 2` 端口跳跃参数或复杂的 Mihomo 专属语法时，切换到实验性质更强的内核可能会出现配置校验报错或节点被跳过。一旦遇到“换内核后全部节点不可用”，请第一时间切回 `mihomo` 并核对核心运行日志。

### 3. 三大桌面平台安装包核对

在官方 GitHub Releases 页面下载时，务必核对操作系统与处理器架构：
- <strong>Windows</strong>：主流处理器选择 `x64`（提供安装程序或便携版），ARM 架构设备选择 `arm64`。
- <strong>macOS</strong>：M 系列芯片 Mac 选 `aarch64` / `arm64`，Intel Mac 选 `x64`。
- <strong>Linux</strong>：按发行版挑选 `.deb`、`.rpm` 或 `.AppImage`，同时提供 `x64` 与 `arm64` 构建产物。

---

## 三、订阅导入、配置文件增强与 TUN / DNS 实践

Clash Nyanpasu 继承了标准的 Clash YAML 工作流，并在规则加工环节引入了清晰的“链式增强（Chain）”思想。

### 1. 订阅导入与链式配置文件增强

1. <strong>导入机场订阅</strong>：在支持第三方订阅的机场后台复制 Clash 订阅链接，打开 Nyanpasu 的“配置（Profiles）”界面，粘贴 URL 点击导入；若需要使用本地修改版配置，也可直接拖入 `.yaml` 文件。
2. <strong>理解“链（Chain）”与非破坏式覆写</strong>：不要直接编辑从机场拉取下来的原始 YAML 缓存文件，因为自动更新订阅会立即冲掉你的修改。Nyanpasu 允许为单个订阅或全局配置挂载 <strong>Merge（YAML 合并）</strong> 与 <strong>Script（脚本增强）</strong> 节点，按顺序在原始订阅之上注入规则或修改 `dns` 段落。
3. <strong>实战应用举例</strong>：结合机场塔对在档品牌的实测观察（例如部分香港节点不支持特定 AI 服务，或者部分区域节点存在 YouTube 送中情况），利用增强配置将 `geosite:openai`、`geosite:google-gemini` 与 `geosite:youtube` 定向绑定至已核实解锁的新加坡或美国节点组，可实现“订阅怎么更新，分流策略都不丢”。

### 2. 系统代理与 TUN 虚拟网卡模式切换

与 [Clash Verge Rev](/clients/clash-verge-rev/) 类似，Clash Nyanpasu 同时提供应用层“系统代理”与网络层“TUN 模式”（完整原理参考 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)）：

- <strong>日常网页浏览 → 系统代理</strong>：无需特殊系统权限，开启后浏览器与常规桌面应用自动走本地代理端口；关闭软件前记得确保已关闭开关或让程序正常退出，以还原系统代理设置。
- <strong>终端开发与全机接管 → TUN 模式 + 服务模式</strong>：如果需要在终端里稳定运行 `git`、`curl`、`docker`、`npm`、`pip` 或 <strong>Codex CLI / Claude Code</strong> 等工具，必须启用 <strong>TUN 虚拟网卡</strong>。在 Windows 上请先按引导安装并启动系统服务（Service Mode），再开启 TUN；在 macOS 与 Linux 上按提示完成核心提权或网卡权限授予即可。
- <strong>严禁多 VPN 叠加</strong>：开启 TUN 模式时，务必完全退出 WireGuard、Cisco AnyConnect、EasyConnect、Tailscale 或国内网游加速器，防止多层虚拟网卡抢占默认路由引发断网。

### 3. DNS 解析与防泄漏调优

如果遇到“海外网站能Ping通但域名打不开”或“访问流媒体地区被判错”，请重点核查配置文件的 `dns` 模块：
- 确认 `dns.enable: true`，并在开启 TUN 时配合 `enhanced-mode: fake-ip`（或 `redir-host` + `sniffer` 嗅探）。
- 确保内网保留地址（`192.168.0.0/16`、`10.0.0.0/8`）及国内常见域名走本地直连 DNS，海外域名通过代理远端或加密 DNS 解析，防止本地 DNS 抢答污染影响节点分流精度（延伸阅读：[DNS 如何影响代理连接、分流精度与流媒体送中](/academy/dns-configuration/)）。

---

## 四、机场品牌兼容边界与常见故障排查

### 1. 兼容机场与闭环品牌对照

在下载部署 Clash Nyanpasu 前，请先对照机场塔 `data/compatibility.json` 的核实档案确认所用品牌是否开放 Clash YAML 订阅：

1. <strong>支持第三方订阅导入（品牌资料记载支持）</strong>：第 01 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。需留意：各品牌新协议的实际兼容性仍需以订阅下发格式为准。
2. <strong>仅限一次性订阅</strong>：第 13 <strong>快狸（kuaili）</strong> 明确注明 Clash 与 Shadowrocket 仅限一次性订阅，常规套餐须使用其自研客户端。
3. <strong>不支持第三方订阅（专属客户端闭环）</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong> 与 <strong>全球云</strong> 采用专属客户端登录即用，无法导出链接用于 Nyanpasu。
4. <strong>政策尚未明确</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云，以及二猫云、无忧链接、一翻云和历史归档的宇宙云、灵动云、浪网、边缘节点，当前资料未明确第三方订阅开放政策，不可默认归入 Clash 兼容。

### 2. 高频报错诊断路径

- <strong>切换内核后配置校验报错或无法启动</strong>：检查是否从 `mihomo` 误切到了暂不支持某些新语法的内核，或旧服务进程占用本地混合端口未释放；可在内核日志面板查看具体报错行，或切回稳定版 `mihomo` 重试（参见 [代理客户端无法启动或 TUN 服务报错排查](/academy/client-startup-failed/)）。
- <strong>挂载增强脚本（Chain）后节点全部消失</strong>：大概率是自定义 Merge YAML 缩进有误，或 JS 脚本返回对象结构破坏了 `proxies` / `proxy-groups` 字段。先禁用该增强节点并刷新订阅，即可快速定位是机场原配置问题还是本地脚本语法错误。
- <strong>订阅更新失败或节点测速全超时</strong>：核查是否开启了失效旧端口代理导致拉取订阅失败、本机系统时间误差是否过大，或当前网络是否屏蔽了机场订阅域名（参见 [订阅更新失败原因](/academy/subscription-failed/) 与 [节点超时系统排查](/academy/node-timeout/)）。

---

## 五、官方渠道验证与安全防骗

1. <strong>认准官方开源地址</strong>：Clash Nyanpasu 的唯一官方代码与发行版托管在 <a href="https://github.com/libnyanpasu/clash-nyanpasu" target="_blank" rel="nofollow noopener">https://github.com/libnyanpasu/clash-nyanpasu</a>（GPL-3.0 协议）。
2. <strong>严禁下载第三方打包版本</strong>：在百度、必应等搜索引擎搜索 Clash 相关名称时，切勿点击任何独立域名宣传的“官方中文下载站”“绿色破解版”或别人网盘分享的安装包；Linux 与 macOS 用户在通过非 GitHub 官方包管理器安装前，也应仔细核对包维护者与签名来源。

---

## 六、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: 'Clash Nyanpasu 最核心的技术特点是什么？它和 Clash Verge Rev 有何不同？', a: '两者都采用基于 Tauri 的跨平台桌面架构且活跃维护，支持标准 Clash YAML 与系统服务/TUN。Clash Nyanpasu 的最大差异化在于原生支持多内核切换（同时内置或可管理 mihomo 与 clash-rs 内核）以及独立的配置文件增强链条（Profile Merge 与脚本增强），适合喜欢对比测试不同底层内核表现的进阶用户。' },
  { q: '在 Clash Nyanpasu 中，mihomo 内核和 clash-rs 内核应该优先选哪个？', a: '日常连接商业机场推荐默认使用 mihomo 内核。因为 mihomo 全面覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 协议，且对机场常用的 Rule-Set、Sniffer 嗅探和 Fake-IP 规则兼容最完整；clash-rs 是基于 Rust 编写的轻量内核，适合技术探索或特定兼容场景测试，切换到 clash-rs 前需核实机场节点协议是否都在其当前支持范围内。' },
  { q: '为什么在 Clash Nyanpasu 里修改了订阅配置内容，过几天节点一刷新就全被还原了？', a: '因为远程订阅每次自动更新都会重新下载机场服务器下发的 YAML 原文并覆盖缓存。正确的修改姿势是使用 Nyanpasu 提供的配置文件增强（Merge / JavaScript 等覆写链），把你的自定义直连域名、AI 节点策略组或 DNS 修改挂接为增强脚本，这样每次订阅更新后系统会自动重新注入规则。' },
  { q: '哪些机场确认兼容 Clash Nyanpasu？有哪些品牌明确无法导入？', a: '兼容标准 Clash YAML 的品牌均可使用，例如光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯与梯子云；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研客户端，不提供第三方订阅。' },
  { q: '搜索到的“Nyanpasu 中文镜像站”安装包靠谱吗？', a: '不靠谱。Clash Nyanpasu 的唯一官方开源发布渠道为 GitHub 仓库 libnyanpasu/clash-nyanpasu，基于 GPL-3.0 协议免费开源。任何搜索引擎推广页、第三方镜像下载站或网盘分享的压缩包均存在篡改风险，请直接核对 GitHub 官方 Releases。' }
]" />
