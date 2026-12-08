---
title: Clash Verge Rev 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Clash Verge Rev
description: Clash Verge Rev 完整技术档案：支持 windows, macos, linux 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Clash Verge Rev（CVR）和已经停更的原版 Clash for Windows、Clash Verge 是什么关系？
    a: 原版 Clash 内核与 Clash for Windows（CFW）已停止维护，早期衍生版 Clash Verge 也已不再作为活跃主线。Clash Verge Rev（CVR）是由社区持续接力维护的桌面图形客户端，基于 Tauri 架构运行，底层采用持续迭代的 Mihomo（原 Clash.Meta）内核，原生兼容标准 Clash YAML 订阅并支持 VLESS、Hysteria 2 等现代协议。
  - q: 在 Windows 上使用 Clash Verge Rev 开启 TUN 模式，为什么不建议直接右键以管理员身份运行主程序？
    a: 长期以管理员权限启动前端界面容易引发用户配置目录权限混乱、托盘拖拽导入失效以及开机自启被系统拦截。正确做法是在软件设置中安装并激活服务模式（Service Mode），由系统级后台服务托管虚拟网卡与路由表改写，而前端图形界面仍以普通用户权限运行。
  - q: 为什么有些机场订阅导入 Clash Verge Rev 后节点全部空白，或者后台干脆不提供订阅链接？
    a: 协议兼容不等于品牌开放第三方订阅。根据机场塔兼容性档案，光速云、大佬云、极连云、速界、光年梯、小明 Cloud 等品牌支持导入第三方订阅，但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研专属客户端登录；快狸的 Clash 订阅则明确仅限一次性订阅。
  - q: 如何用 Clash Verge Rev 的覆写功能避免 AI 工具报错或流媒体地区错判？
    a: 在订阅配置栏中右键目标配置文件，选择扩展脚本（Script）或合并配置（Merge），即可在每次拉取远程订阅后自动追加自定义规则。结合机场塔对光速云等节点的实测观察，可将 OpenAI、Gemini 或 YouTube 域名定向绑定至对应解锁地区的手动策略组，避免默认低延迟自动选点切到不支持的地区。
  - q: 搜索引擎里排名靠前的“Clash Verge 中文官网”安装包可以下载吗？
    a: 不可以。Clash Verge Rev 的唯一官方开源发布渠道为 GitHub 仓库 clash-verge-rev/clash-verge-rev，采用 GPL-3.0 协议免费开源。任何通过搜索引擎广告推广的所谓中文官网、网盘整合包或绿化版都存在篡改订阅、植入木马或窃取本地凭据的高风险。
---

# Clash Verge Rev 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：Mihomo内核主流桌面图形客户端，支持订阅管理、规则分流、覆写与TUN虚拟网卡模式。官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在原版 Clash 与 Clash for Windows 彻底停止更新并退出历史舞台后，<strong>Clash Verge Rev（简称 CVR）</strong> 已经成为 Windows、macOS 与 Linux 桌面端生态中最具代表性的活跃开源客户端。它既保留了用户熟悉的 Clash YAML 配置体系，又通过 Tauri 跨平台框架、系统服务模式（Service Mode）与非破坏式规则覆写引擎，补齐了旧版工具在安全维护、现代加密协议支持与命令行终端接管上的短板。为了帮助用户在复杂网络环境下安全装机并精准排障，机场塔（[jichangt.homes](https://jichangt.homes)）基于 `data/clients.json` 与 `data/compatibility.json` 整理了本份完整技术百科。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Clash Verge Rev（CVR） |
| <strong>支持操作系统</strong> | windows, macos, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 (Apple Silicon / Linux) |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="nofollow noopener">https://github.com/clash-verge-rev/clash-verge-rev ↗</a> |

---

## 二、架构特性与装机前核验要点

与依赖重型 Electron 框架的早期客户端不同，Clash Verge Rev 采用基于 Rust 后端与系统原生 WebView 的 <strong>Tauri</strong> 架构，在常驻后台运行时具有更低的内存基线开销。更重要的是，它的核心代理逻辑完全交由内置的 <strong>Mihomo（原 Clash.Meta）</strong> 内核承担，前端界面仅负责订阅调度、状态监控与策略交互。

### 1. 多平台安装包与 CPU 架构对应关系

在前往官方 GitHub Releases 页面下载安装包时，务必严格核对当前设备架构，避免下错二进制文件导致内核无法拉起或性能严重衰减：

1. <strong>Windows 平台</strong>：常规 Intel 与 AMD 台式机、笔记本选择 `x64-setup.exe`（安装包）或便携包；搭载骁龙 X 系列等 ARM 处理器的 Windows 设备选择 `arm64` 版本。安装前注意关闭冲突的旧版 Clash 进程，并放行系统自带 Defender 对新编译二进制文件的常规误报扫描。
2. <strong>macOS 平台</strong>：搭载 Apple M1 / M2 / M3 / M4 系列芯片的 Mac 务必下载 `aarch64`（即 arm64）安装包；传统 Intel 处理器 Mac 选择 `x64` 安装包。由于开源个人开发者发布版未必全部经过苹果公证签名，首次打开若遇到“无法验证开发者”或“已损坏”提示，应在核对仓库地址无误后前往系统“隐私与安全性”放行。
3. <strong>Linux 平台</strong>：官方 Releases 通常同时提供 `.deb`（Debian / Ubuntu）、`.rpm`（Fedora / RHEL）及 `.AppImage` 等格式，同样区分 `amd64/x64` 与 `arm64`。桌面环境使用 Systemd 管理服务模式或通过 `AppImage` 运行时，需确认当前发行版已安装 `libwebkit2gtk` 等基础系统依赖。

### 2. 核心维护状态与同类软件定位差异

根据站内截至 <strong>2026-12-08</strong> 的建档核查，Clash Verge Rev 处于 <strong>活跃维护（active）</strong> 状态，这与另一款桌面同类软件 [Mihomo Party](/clients/mihomo-party/) 形成鲜明对比——后者在站内库中被明确标注为 `watch_maintenance`（需单独核查维护状态）。因此，对于希望长期稳定使用且无需频繁迁移配置的桌面用户，Clash Verge Rev 通常是更稳妥的通用主力选择；若您需要同时兼容 V2Ray URI、sing-box JSON 并频繁在 Xray / sing-box / Mihomo 三大内核间对比调试，则可配合使用 [v2rayN](/clients/v2rayn/)。

---

## 三、标准订阅导入与首次启用流程

拿到支持第三方订阅的机场链接后，切勿直接将节点 URL 或 Base64 文本粘贴到浏览器地址栏或强行当成本地文件打开，建议按以下四步标准流完成初始化：

1. <strong>核对机场是否下发 Clash YAML 格式</strong>：登录机场后台仪表盘，复制带有明确 Clash 标识的订阅地址。部分机场会提供“一键导入 Clash”按钮，点击后浏览器会唤起 `clash://install-config?url=...` 协议直接传入 CVR；若一键导入被浏览器拦截，复制完整 `https://...` 订阅链接手工粘贴到 CVR 左侧“订阅（Profiles）”顶部的输入框并点击“导入”即可。
2. <strong>配置订阅更新间隔与 UA 标识</strong>：导入成功后点击配置卡片右侧菜单，打开“设置”，为远程订阅开启自动更新（例如按天或按周定时拉取，以同步机场新增或变更的入口节点）。极少数机场后端会根据 HTTP 请求头 `User-Agent` 判断客户端类型并下发不同字段，如遇拉取返回格式异常，可在订阅设置中检查 `User-Agent` 是否被识别为 `clash-verge` 或 `mihomo`。
3. <strong>切换内核与测试延迟</strong>：进入“设置 → Clash 内核”，确认当前运行的是稳定版 Mihomo 内核。随后进入“代理（Proxies）”页面，在策略组顶部运行延迟测试（通常采用并发 HTTP URL-Test，比单纯 ICMP Ping 更能反映真实可用性，但具体细节仍需结合目标网站实测判断，参考 [低延迟不代表高网速](/academy/low-latency-not-high-speed/)）。
4. <strong>按需开启“系统代理”或“TUN 模式”</strong>：仅在 Chrome、Edge、Safari 中浏览网页时，打开主界面“系统代理（System Proxy）”开关即可；一旦涉及终端里的 Git、Docker、Python `pip`、Node.js 或 <strong>Codex CLI / Claude Code</strong> 等开发者工具，则必须安装服务模式并开启 <strong>TUN 模式</strong>。

---

## 四、TUN 虚拟网卡、DNS 与规则覆写进阶配置

Clash Verge Rev 之所以深受开发者与资深用户青睐，核心原因在于它在不破坏机场远程订阅原文的前提下，提供了一套可重复叠加的 <strong>TUN 接管 + DNS 嗅探 + 覆写（Merge / Script）</strong> 工程能力。

### 1. Service Mode 与 TUN 虚拟网卡正确打开方式

在 Windows 上，普通用户权限无法调用 Wintun 驱动接管 L3 网络层流量。正确流程是：先打开 CVR“设置”，找到 <strong>服务模式（Service Mode）</strong> 点击“安装”（此时会弹出一次 UAC 管理员确认框）；安装成功且右侧状态图标变为绿色运行态后，再回到主面板打开 <strong>TUN 模式</strong>。在 TUN 高级设置中：

- <strong>协议栈（Stack）选择</strong>：推荐默认使用 `mixed`（TCP 走高性能系统栈，UDP 走用户态 gVisor），兼顾吞吐性能与复杂协议兼容性；仅在遇到特定防火墙拦截或网卡死锁时切换 `gvisor`，或在追求纯系统内核吞吐时尝试 `system`。
- <strong>开启 `auto-route` 与 `auto-detect-interface`</strong>：确保虚拟网卡能自动排除局域网网段与机场中转入口 IP，防止发生路由死循环（Routing Loop）。关于两者底层原理的完整对照，可延伸阅读 [系统代理与 TUN 模式有什么区别](/academy/system-proxy-vs-tun/)。

### 2. DNS 防泄漏与防污染基本配置

当订阅自带的 DNS 配置较为简陋，或本地运营商存在明显 DNS 抢答污染时，很容易出现“节点明明已连上，但海外域名被解析到错误 IP 或流媒体判定错区”。在 CVR 中启用 Mihomo DNS 时建议关注以下关键项：

- <strong>模式选择（`enhanced-mode`）</strong>：桌面开启 TUN 时通常配合 `fake-ip` 模式，响应速度快、能有效减少本地多次 DNS 查询泄露；若本地存在特定内网域名或游戏客户端不适应虚假 `198.18.0.0/16` 回环段，可在 `fake-ip-filter` 中将其加入直连过滤白名单，或改用 `redir-host` 配合 Sniffer 域名嗅探。
- <strong>分组解析（`nameserver` 与 `fallback` / `nameserver-policy`）</strong>：国内域名交给本地高速 DoH / 运营商 DNS 解析以保持国内 CDN 就近接入，海外域名或未命中白名单的域名交由代理隧道远端解析或可信加密 DNS（详情参阅 [DNS 如何影响代理连接、分流精度与流媒体送中](/academy/dns-configuration/)）。

### 3. 使用 Merge 与 Script 覆写解决实测分流痛点

很多用户每次手动改完订阅 YAML，第二天订阅一更新配置就被覆盖回原样。Clash Verge Rev 支持在“订阅”页右键配置文件添加 <strong>全局扩展覆写（Global Merge / Global Script）</strong> 或单订阅覆写：

- <strong>Merge（YAML 合并）</strong>：适合追加自定义 `rules`（例如把特定公司内网域名设为 `DIRECT`，或把 `geosite:openai`、`geosite:google-gemini` 指向名为“AI 专用组”的手动选择策略组）。
- <strong>Script（JavaScript 脚本）</strong>：适合对节点列表进行动态过滤与重组。例如结合机场塔对部分机场节点的实测记录（如部分香港地区节点不支持 Gemini 或部分区域 YouTube 存在送中现象），可以通过一段简短的 JS 覆写脚本，按节点名称正则自动筛选“新加坡 / 美国 / 日本”节点单独组成流媒体与 AI 策略组，做到“日常网页走低延迟自动组，AI 与流媒体走固定地区解锁组”，彻底告别每次更新订阅都要重新选节点的繁琐操作。

---

## 五、品牌兼容性核实与常见报错排查

### 1. 哪些机场支持 Clash Verge Rev？哪些明确不支持？

切勿先入为主地认为“所有机场都能直接导入 Clash Verge Rev”。依据机场塔 `data/compatibility.json` 当前建档记录，不同品牌对第三方 Clash 订阅的开放政策存在明显分化：

1. <strong>品牌资料记载支持第三方订阅导入（共 13 家在档品牌）</strong>：包括第 01 推荐品牌 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及非顶部商业库的 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。需注意，资料同时注明具体节点新协议兼容性仍以订阅实际下发格式为准。
2. <strong>明确仅限一次性订阅（不可长期通用）</strong>：第 13 品牌 <strong>快狸（kuaili）</strong> 在兼容性档案中明确标注 Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，常规周期套餐用户需使用其自研客户端。
3. <strong>明确采用专属客户端、不提供第三方订阅</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>，以及 <strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong>、<strong>全球云</strong> 共 7 家品牌明确采用自研客户端登录即用，无法导出 YAML 链接填入 CVR。
4. <strong>政策未明（不可默认归入兼容）</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云，以及二猫云、无忧链接、一翻云及历史归档的宇宙云、灵动云、浪网、边缘节点，目前资料均未明确第三方订阅开放政策，购买前须向客服或测试入口二次核实。

### 2. 高频报错速查清单

- <strong>订阅拉取报错（`failed to fetch` / TLS 握手失败 / 返回 HTML）</strong>：首先检查当前电脑是否已开启另一个代理或残留了失效的系统代理端口，导致 CVR 自己请求机场订阅域名时撞墙或被本地旧端口拦截；其次确认订阅链接中是否包含过期 Token，或机场官网域名是否已迁移（参考 [订阅更新失败原因排查](/academy/subscription-failed/)）。
- <strong>节点测速全部显示 `Timeout`</strong>：核对本机系统时间是否与网络标准时间偏差超过 60 秒（VMess 与部分 TLS 校验对时钟极为敏感）；排查是否误开了公司企业 VPN、UU/雷神网游加速器造成虚拟网卡冲突；确认节点使用的协议在订阅导入时未被旧版或非标准转换器丢弃字段（参考 [节点超时系统排查](/academy/node-timeout/)）。
- <strong>开启 TUN 按钮呈灰色或报错启动失败</strong>：检查 Service Mode 是否显示已安装并运行；排查 Windows Defender 或第三方杀毒软件是否隔离了内核进程或 `wintun.dll`；若在终端里执行 `netstat` 发现默认混合端口 `7897` 被其他软件占用，可在 CVR 设置中修改混合端口后重启内核（参考 [代理客户端无法启动或 TUN 服务报错排查](/academy/client-startup-failed/)）。
- <strong>软件意外崩溃或强杀后浏览器彻底断网</strong>：这是因为退出前未能自动清除系统代理设置（浏览器仍向已关闭的 `127.0.0.1:7897` 发请求）。只需重新打开 CVR 再正常关闭“系统代理”开关，或在系统网络设置中手动关闭代理即可恢复直连。

---

## 六、供应链安全与防骗红线

由于 Clash 原版停止更新后产生了大量信息差，当前中文搜索引擎竞价广告及部分网盘、视频号简介中充斥着大量高仿假站：

1. <strong>唯一认准 GitHub 仓库所有权</strong>：Clash Verge Rev 的合法开源仓库地址为 `https://github.com/clash-verge-rev/clash-verge-rev`。下载时请核对浏览器地址栏域名必须是 `github.com`，仓库所有者为 `clash-verge-rev`，切勿点击任何名称相似的镜像套壳域名或“中文官网”“加速下载站”。
2. <strong>拒绝来路不明的“机场定制绿化包”</strong>：任何第三方重新打包的 `.exe` 或 `.dmg` 客户端均无法验证其二进制一致性，曾发生过多起假冒客户端在后台静默劫持剪贴板加密货币地址、窃取浏览器 Cookie 或注入远程控制木马的安全事件。
3. <strong>保持客户端和 Mihomo 内核适度更新</strong>：定期关注官方 GitHub Releases 的安全修复说明，但升级前可先导出或备份本地覆写脚本与配置文件。

---

## 七、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: 'Clash Verge Rev（CVR）和已经停更的原版 Clash for Windows、Clash Verge 是什么关系？', a: '原版 Clash 内核与 Clash for Windows（CFW）已停止维护，早期衍生版 Clash Verge 也已不再作为活跃主线。Clash Verge Rev（CVR）是由社区持续接力维护的桌面图形客户端，基于 Tauri 架构运行，底层采用持续迭代的 Mihomo（原 Clash.Meta）内核，原生兼容标准 Clash YAML 订阅并支持 VLESS、Hysteria 2 等现代协议。' },
  { q: '在 Windows 上使用 Clash Verge Rev 开启 TUN 模式，为什么不建议直接右键以管理员身份运行主程序？', a: '长期以管理员权限启动前端界面容易引发用户配置目录权限混乱、托盘拖拽导入失效以及开机自启被系统拦截。正确做法是在软件设置中安装并激活服务模式（Service Mode），由系统级后台服务托管虚拟网卡与路由表改写，而前端图形界面仍以普通用户权限运行。' },
  { q: '为什么有些机场订阅导入 Clash Verge Rev 后节点全部空白，或者后台干脆不提供订阅链接？', a: '协议兼容不等于品牌开放第三方订阅。根据机场塔兼容性档案，光速云、大佬云、极连云、速界、光年梯、小明 Cloud 等品牌支持导入第三方订阅，但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研专属客户端登录；快狸的 Clash 订阅则明确仅限一次性订阅。' },
  { q: '如何用 Clash Verge Rev 的覆写功能避免 AI 工具报错或流媒体地区错判？', a: '在订阅配置栏中右键目标配置文件，选择扩展脚本（Script）或合并配置（Merge），即可在每次拉取远程订阅后自动追加自定义规则。结合机场塔对光速云等节点的实测观察，可将 OpenAI、Gemini 或 YouTube 域名定向绑定至对应解锁地区的手动策略组，避免默认低延迟自动选点切到不支持的地区。' },
  { q: '搜索引擎里排名靠前的“Clash Verge 中文官网”安装包可以下载吗？', a: '不可以。Clash Verge Rev 的唯一官方开源发布渠道为 GitHub 仓库 clash-verge-rev/clash-verge-rev，采用 GPL-3.0 协议免费开源。任何通过搜索引擎广告推广的所谓中文官网、网盘整合包或绿化版都存在篡改订阅、植入木马或窃取本地凭据的高风险。' }
]" />
