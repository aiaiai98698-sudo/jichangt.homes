---
title: Windows 代理客户端选型：Clash Verge Rev、FlClash 与 v2rayN｜机场塔
shortTitle: WINDOWS 客户端
description: Windows 代理客户端工程选型指南：对比 Clash Verge Rev、Mihomo Party、FlClash、v2rayN 与机场专属端，详述 TUN 模式、Service Mode 与假站防骗。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Windows 上 Clash Verge Rev、FlClash、v2rayN 和 Mihomo Party 应该怎么选？
    a: 日常主力优先选活跃维护的 Clash Verge Rev（Mihomo 内核，生态规则与覆写脚本完善）或 FlClash（Flutter 界面简洁、全端体验一致）；若机场下发 V2Ray URI、需要多内核（Xray / sing-box / Mihomo）灵活切换，首选 v2rayN。至于 Mihomo Party（Clash Party），机场塔档案已标为需关注维护与安全状态，不建议未经核实便作为主力首选。
  - q: 为什么开了 Clash 或 v2rayN 的系统代理后，浏览器能上网，但终端 Codex CLI、Git、Docker 和游戏仍直连超时？
    a: 因为 Windows“系统代理”仅通过注册表向 WinINet/WinHTTP 兼容应用（如 Chrome、Edge）通告本地 HTTP/SOCKS 端口，命令行工具、WSL2、Docker 与 UWP 应用大多忽略该设置。要让全机流量统一走代理，必须在客户端内以管理员权限安装系统服务（Service Mode）并开启 TUN 虚拟网卡模式。
  - q: 为什么开启 TUN 模式后经常无法开启、报错权限不足，或重启电脑后无法联网？
    a: 常见原因有三类：第一，未安装或未启动 Service Mode 服务导致无权创建 Wintun 虚拟网卡；第二，第三方安全软件或系统内核隔离拦截了 wintun.dll 与代理内核进程；第三，软件异常闪退或强关前未还原系统代理注册表项，或与本地加速器、VPN 软件的虚拟网卡路由产生冲突。
  - q: 买了飞猫云、隐形人或快狸套餐后，为什么在 Clash Verge Rev 里不能正常导入使用？
    a: 协议支持不等于订阅开放。根据机场塔档案，飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅提供自研专属客户端，不输出第三方订阅链接；快狸的 Clash 第三方订阅则明确仅限一次性订阅。购买前应先核实品牌档案，不要先装好 Clash 再盲目下单。
  - q: 百度、必应搜索到的“Clash 中文官网”“Clash Verge 下载站”能直接安装吗？
    a: 绝对不能。原版 Clash for Windows 早已停止维护，中文搜索引擎前排长期充斥大量仿冒官网与 SEO 劫持站，安装包常捆绑远控木马、窃密程序或篡改节点配置。Windows 端全部开源客户端均应仅从 GitHub 官方仓库 Releases 页面下载并核对仓库所有者名称。
  - q: 怎么避免光速云等支持第三方订阅的机场在 Windows 上出现 ChatGPT/Gemini 地区报错或 YouTube 送中？
    a: 必须结合节点实测边界配置规则分流。以站内光速云 MiaoKo 62/70 节点实拍记录为例，香港节点多仅支持 APP(HK) 且 Gemini 失败，新加坡与台湾在 70 节点图测试中 YouTube 多显示送中(CN)。因此在 Clash Verge Rev 或 FlClash 中，应通过本地覆写规则将 OpenAI/Gemini 指向经实测解锁的新加坡或美国可用节点策略组，而非全程交给单一香港延迟最低自动组。
---

# Windows 机场代理客户端大全：Clash Verge Rev、Mihomo Party、FlClash、v2rayN 与 TUN 深度指南

> <strong>平台选型结论（Answer-First）</strong>：Windows 端作为桌面代理生态的主力平台，建议优先选用持续活跃维护的开源软件：<strong>Clash Verge Rev</strong>（Mihomo 内核主力）、<strong>FlClash</strong>（Flutter 轻量化 Mihomo 客户端）或 <strong>v2rayN</strong>（支持 Xray / sing-box / Mihomo 多内核切换），轻量多格式聚合亦可选 <strong>Hiddify</strong> 与 <strong>Karing</strong>。已停止维护的旧版 Clash for Windows 不宜再作为主力首选；<strong>Mihomo Party（Clash Party）</strong>在机场塔档案中被标注为需核查当前维护状态，不宜未经核实就盲目跟风安装。任何 Windows 客户端若要接管终端 CLI、WSL2 或 Docker 流量，均须安装服务模式并开启 <strong>TUN 虚拟网卡</strong>。

在 Windows 桌面网络工程实践中，许多用户把“连不上节点”“终端命令超时”或“流媒体报错”简单归咎于机场线路质量，但实际上相当高比例的故障源于客户端选型不当、系统代理与虚拟网卡机制误用、多软件端口抢占，甚至是不慎下载了搜索引擎投毒的假冒安装包。结合机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的 24 款客户端审计数据与 33 家机场品牌兼容档案，本指南将从核心软件横评、底层网络接管原理、冲突排查流程、品牌兼容边界与供应链安全防线五个维度，构建一套可直接落地的 Windows 客户端工程操作手册。

---

## 一、Windows 主流核实客户端清单与架构横评

根据 `data/clients.json` 核实档案，Windows 平台当前共有 <strong>9 款</strong> 经仓库验证的第三方通用客户端（另含面向服务端/Linux 兼容的 v2rayA 桌面支持）。但并非所有软件在维护健康度、协议覆盖与资源占用上处于同一梯队，选型前需先区分 <strong>图形外壳（GUI）</strong> 与 <strong>代理内核（Core）</strong> 的对应关系。

### 1. 核实入库客户端全维度对照表

| 客户端名称 | 底层内核 | 支持协议栈 | 订阅配置格式 | 开源协议 / 渠道 | 维护状态与工程定位 |
|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev/) | `mihomo` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML | GPL-3.0 / GitHub | <strong>活跃维护</strong>：Tauri 架构桌面主力，规则覆写（Override）、Script 增强与 Service Mode 最完善 |
| [FlClash](/clients/flclash/) | `mihomo` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML | GPL-3.0 / GitHub | <strong>活跃维护</strong>：基于 Flutter 构建，界面直观、启动轻快，适合追求 Windows/Android 跨端一致体验用户 |
| [v2rayN](/clients/v2rayn/) | `xray`, `sing-box`, `mihomo` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | V2Ray URI, Clash YAML, sing-box JSON | GPL-3.0 / GitHub | <strong>活跃维护</strong>：多内核与多协议通吃，适合习惯节点列表管理、单节点调试或混用非 YAML 机场的老牌工具 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | `mihomo`, `clash-rs` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML | GPL-3.0 / GitHub | <strong>活跃维护</strong>：基于 Tauri 构建，支持多内核实验切换与配置文件合并增强 |
| [Hiddify](/clients/hiddify/) | `sing-box` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | sing-box JSON, Clash YAML, URI | GPL-3.0 / GitHub | <strong>活跃维护</strong>：基于 sing-box 的新手向跨平台工具，自动选点逻辑简洁，支持多格式直接导入 |
| [Karing](/clients/karing/) | `sing-box` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML, sing-box JSON, URI | Free / GitHub | <strong>活跃维护</strong>：强项在于多机场订阅聚合与内置规则组，适合双机场容灾组合 |
| [Clash Mi](/clients/clash-mi/) | `mihomo` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML | GPL-3.0 / GitHub | <strong>活跃维护</strong>：与 Karing 同系出品的纯 Mihomo 跨端工具，配置结构更轻量 |
| [Mihomo Party](/clients/mihomo-party/) | `mihomo` | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 | Clash YAML | GPL-3.0 / GitHub | <strong>需关注维护</strong>：历史教程常见，但站内档案明确提醒须单独核查当前维护状态，暂不作无条件首选 |
| [v2rayA](/clients/v2raya/) | `xray`, `mihomo` | VLESS, VMess, Trojan, Shadowsocks | URI, Subscription | AGPL-3.0 / GitHub | <strong>活跃维护</strong>：Web 面板模式，Windows 也可运行但通常更适合无桌面 Linux 或家庭宿主机 |

### 2. 核心软件深度对比：CVR vs Mihomo Party vs FlClash vs v2rayN vs 专属端

1. <strong>Clash Verge Rev（CVR）—— 规则分流与 AI 开发主力</strong>
   在原版 Clash for Windows 停止更新后，Clash Verge Rev 承接了最完整的桌面端 Mihomo 生态。其最大工程优势在于 <strong>稳定的 Tauri 架构、独立系统服务（Service Mode）以及强大的 Merge / JavaScript 覆写能力</strong>。对于需要精细拆分流量的用户（例如让国内直连、香港低延迟日常上网、新加坡或美国节点专跑 OpenAI/Gemini），CVR 可以在订阅每次自动刷新后自动追加自定义规则，无需手工改写机场下发的 YAML 原文。此外，CVR 对 Windows `x64` 与 `arm64`（如骁龙 X Elite 笔记本）均提供官方发布包。

2. <strong>Mihomo Party（Clash Party）—— 历史常见但须审慎核验状态</strong>
   很多外部博客仍将 Mihomo Party 列为热门推荐，但在机场塔客户端安全核查体系中，<strong>Mihomo Party（`github.com/mihomo-party-org/clash-party`）已被标注为 `watch_maintenance`</strong>。资料明确提示：该项目的仓库归属与近期维护连续性存在需要单独核查的变动风险，不宜在未确认最新提交与数字签名之前直接作为主力首选。如果您目前仍在使用旧版本，建议逐步将订阅与本地覆写策略迁移至 <strong>Clash Verge Rev</strong> 或 <strong>FlClash</strong>，降低停更与供应链断档风险。

3. <strong>FlClash —— 轻量化界面与跨设备低心智成本</strong>
   FlClash 由 Flutter 驱动，底层同样嵌入 Mihomo 内核，支持 `VLESS`、`VMess`、`Trojan`、`Shadowsocks` 与 `Hysteria 2`。相较于功能菜单繁复的 CVR，FlClash 将常用开关（系统代理、TUN 虚拟网卡、出站模式、延迟测试）集中在一屏之内，对只想“导入 Clash YAML 订阅并稳定开 TUN”的普通办公用户非常友好；同时它在 Windows 与 Android 上保持高度一致的视觉交互，适合双平台轻度用户。

4. <strong>v2rayN —— 多内核实验室与 URI 原生兼容王者</strong>
   与纯粹围绕 Clash YAML 运转的软件不同，v2rayN（`github.com/2dust/v2rayN`）是一个支持在 <strong>Xray-core、sing-box 与 Mihomo</strong> 三套内核之间切换的多引擎控制台。如果您的机场仅下发 `vless://`、`trojan://` 节点链接或 Base64 订阅，或者遇到某些新上线传输特性（如早期 `VLESS-Reality` 参数）在 YAML 转换过程中被丢失，直接用 v2rayN 搭配 Xray 内核往往能够原汁原味跑通。同时 v2rayN 自带批量真连接测速、自定义路由规则编辑器以及 `Enable Tun`（需管理员启动内核）能力，是极客排查单节点故障的必备工具。

5. <strong>机场自研专属客户端 —— 零配置门槛背后的封闭代价</strong>
   站内建档的 33 家品牌中，诸如飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云采用“纯专属客户端”路线，而光速云、大佬云、极连云等则在开放第三方订阅的同时也提供自研端。专属端的优势在于账号密码登录即用、免去寻找 GitHub Release 与导入订阅的步骤；但其缺点同样突出：
   - <strong>无法与第三方工具联动调度</strong>：不能把主力机场与备用不限时机场（如微风网络不限时档、无忧链接 100G 永久不限时或二猫云不限时套餐）放进同一个策略组做故障转移；
   - <strong>TUN 与自定义规则受限</strong>：多数专属客户端仅提供“智能分流 / 全局”两项粗粒度模式，遇到某地节点在特定平台（如 Gemini、TikTok、YouTube）被封锁或送中时，用户无法用本地覆写精确分流特定域名；
   - <strong>更新审计不透明</strong>：专属端属于闭源打包可执行文件，用户无法像 GitHub 开源仓库那样审查内核版本与网络监听行为。

---

## 二、Windows 底层网络原理：系统代理 vs TUN 虚拟网卡深度解析

在 Windows 平台上，超过六成的“假连接”（即客户端图标已变绿、浏览器能打开网页，但终端、游戏、本地开发工具却全部报错超时）都源自对 <strong>系统代理（System Proxy）</strong> 与 <strong>TUN 虚拟网卡（Virtual NIC）</strong> 机制的混淆。关于两者底层差别的完整理论可延伸参阅 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)，下文重点拆解 Windows 系统的具体实现细节。

### 1. 系统代理（WinINet / 注册表代理）的工作边界

当您在 Clash Verge Rev 或 v2rayN 中打开“系统代理”开关时，软件实际上只是在本地开启了一个回环监听端口（例如 Clash 系常用的 `127.0.0.1:7897` 或 `7890`，v2rayN 常用的 `127.0.0.1:10808`），并修改 Windows 当前用户的注册表路径：

```text
HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings
  ├─ ProxyEnable = 1
  ├─ ProxyServer = 127.0.0.1:7897
  └─ ProxyOverride = localhost;127.*;10.*;172.16.*;192.168.*;<local>
```

这套机制存在三个天然缺陷：
- <strong>被动遵循而非强制接管</strong>：只有主动读取 WinINet 或 WinHTTP 代理设置的程序（如 Chrome、Edge、Microsoft Store 部分页面、部分桌面应用）才会把请求发给 `127.0.0.1:7897`。
- <strong>终端与命令行工具默认直连</strong>：Windows Terminal、PowerShell、Git Bash、Node.js（npm/pnpm）、Python `pip`、Go 模块拉取、Docker Desktop 拉镜像以及 AI 编程工具（如 <strong>Codex CLI</strong>、Claude Code 客户端或脚本调用 API）默认直接通过 Winsock 发起 TCP/UDP 连接，完全无视浏览器系统代理设置，结果直接撞墙超时。
- <strong>UWP 沙盒隔离（Loopback Exemption）</strong>：早期或部分 Windows UWP 应用出于安全沙盒限制，默认禁止访问本地回环地址 `127.0.0.1`，即便读取了系统代理也无法连接本地代理端口。

### 2. TUN 模式（Wintun 虚拟网卡）如何接管全机 L3 流量

开启 <strong>TUN 模式</strong> 后，代理内核会借助 WireGuard 团队开源的 <strong>Wintun</strong> 驱动在 Windows 网络适配器中生成一张虚拟三层（IP 层）网卡，并修改系统路由表（Metric 跃点数高于物理以太网/Wi-Fi 网卡），将全部非局域网出站 IP 数据包直接导入虚拟网卡交给 Mihomo / sing-box / Xray 处理。

```text
[应用程序] (Chrome / Codex CLI / WSL2 / 游戏客户端)
     │  正常发起 Socket 请求（无需应用感知代理端口）
     ▼
[Windows TCP/IP 协议栈 & 路由表]
     ├─ 局域网/直连绕过段 ──▶ 物理网卡 (Ethernet / Wi-Fi)
     └─ 默认路由 (高优先级 Metric) ──▶ [Wintun 虚拟网卡]
                                            │
                                            ▼
                                 [Mihomo / sing-box 内核]
                                   ├─ Fake-IP / Redir-Host DNS 嗅探还原域名
                                   ├─ 规则引擎匹配 (DIRECT / PROXY / REJECT)
                                   └─ 加密封装 (VLESS / SS / Trojan / Hysteria 2)
                                            │
                                            ▼
                                 [物理网卡直出机场入口 / IEPL专线]
```

在 Windows 上稳定运行 TUN 模式有两点工程铁律：
1. <strong>必须具备管理员级权限或安装 Service Mode</strong>：Windows 不允许普通用户态进程创建虚拟网卡和改写全局路由表。在 Clash Verge Rev 中，切勿每次右键“以管理员身份运行”主界面（这会导致拖拽文件、开机自启与用户配置目录权限混乱），正确做法是在软件设置中安装并激活 <strong>服务模式（Service Mode）</strong>——由拥有 `SYSTEM` 权限的后台服务托管内核与 Wintun，前端 GUI 仍以普通用户身份运行；而在 v2rayN 中使用 TUN 时，则需按软件提示启用“管理员权限运行/提权”。
2. <strong>开启 TUN 时建议关闭冗余系统代理（或确认栈模式为 `gvisor` / `system` 适配）</strong>：虽然两者可并存，但为了避免浏览器流量经过一次 HTTP 代理后再进虚拟网卡、或软件退出后残留系统代理导致断网，高阶用户往往只开 TUN 而关闭系统代理；若遇到游戏或 WSL2 兼容性异常，可在 CVR 的 TUN 设置中切换堆栈类型（`mixed` 兼顾 TCP 性能与 UDP 兼容性，通常比纯 `gvisor` 吞吐更高，遇到网卡死锁时再尝试 `gvisor`）。

### 3. 命令行环境变量补充方案（不开 TUN 时的临时救火）

如果受限于公司电脑无管理员权限、无法安装 Service Mode 与 Wintun 驱动，可以在 PowerShell 或 CMD 中临时注入代理环境变量，让支持环境变量的 CLI 工具走本地端口（以 CVR 默认 `7897` 为例）：

```powershell
# PowerShell 当前会话生效（若使用 v2rayN 请对照软件底部显示的实际 HTTP/SOCKS 端口）
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"
```

需要注意的是，环境变量方式依然对不支持 `HTTP_PROXY` 的底层 UDP 应用、部分 Windows 原生系统组件以及跨子网转发无效，有条件时仍以 Service Mode + TUN 为最终解法。

---

## 三、Windows 高频网络故障排查与端口冲突诊断 SOP

当 Windows 端出现“所有网站打不开”“局部网站能开但终端超时”或“关掉客户端后彻底断网”时，不要盲目重装系统，按以下四步工程顺序定位即可解决 95% 以上的问题。

### 1. 端口占用与多客户端互斥排查

同时安装了 Clash Verge Rev、v2rayN、机场专属客户端，或者电脑上运行着企业内网 VPN、Steam/网游加速器（UU、雷神等）时，极易发生两类冲突：
- <strong>本地混合端口抢占</strong>：两个代理软件同时尝试监听 `7890`、`7897` 或 `10808` 端口，后启动的一方内核静默启动失败。可在 PowerShell 中运行以下命令查看监听占用进程：
  ```powershell
  netstat -ano | findstr :7897
  # 查出最后一列 PID 后，通过 tasklist 查询对应进程名
  tasklist /FI "PID eq 替换为查出的PID"
  ```
- <strong>双虚拟网卡路由打架</strong>：如果企业 VPN（如 Cisco AnyConnect、GlobalProtect）或游戏加速器已经创建了一张虚拟网卡并写入了更高优先级的路由，再开启 Clash TUN 模式会导致数据包反复封装或丢包。此时应 <strong>关闭不用的客户端进程并严禁双开虚拟网卡</strong>；确有企业 VPN 与代理共存需求时，建议关闭代理 TUN，改用浏览器插件（如 SwitchyOmega）手动分流本地 HTTP/SOCKS 端口。

### 2. 强关客户端导致的“断网”恢复（代理残留清理）

很多新手习惯在开启“系统代理”的情况下直接点击任务管理器强杀进程或直接关机，重启后如果代理软件没有随系统自启，浏览器会报 `ERR_PROXY_CONNECTION_FAILED`，看似全网断线。排查方法非常直接：
1. 打开 Windows `设置` -> `网络和 Internet` -> `代理` -> `手动设置代理`；
2. 检查 `使用代理服务器` 是否仍处于开启状态且指向 `127.0.0.1`；
3. 手动将其关闭即可立刻恢复国内直连；或者重新启动一次代理客户端，然后通过软件右键菜单点击“退出（Exit）”而非直接强杀进程，让程序自动清理注册表项。

### 3. 安全软件误杀与 Windows Defender 防火墙拦截

由于代理内核（`mihomo.exe`、`xray.exe`、`sing-box.exe`）及 `wintun.dll` 具备修改路由与劫持流量的能力，部分国产安全卫士或 Windows 安全中心可能会误报隔离核心可执行文件，导致界面能打开但核心状态始终显示 `Stopped / Core Error`。
- <strong>核查动作</strong>：先通过 SHA-256 确认安装包确系来自 GitHub 官方 Releases（而非第三方网站），确认无误后，在 Windows 安全中心 -> `病毒和威胁防护` -> `保护历史记录` 中查看是否拦截了 `verge-mihomo.exe` 或 `xray.exe`，将其安装目录添加至排除项后重启内核服务。
- <strong>特别警示</strong>：如果安全软件对来路不明的下载包提示木马告警，<strong>绝不可盲目放行</strong>，应立即删除并对照本文第四节排查软件来源。

### 4. 客户端自身没问题，却“全节点超时”的三大诱因

当本地端口和 TUN 均正常，但节点延迟测速全显示 `-1 / Timeout` 时，请沿着下面三个方向排查（亦可参照 [节点超时系统排查](/academy/node-timeout/)）：
1. <strong>本地系统时间偏差</strong>：Windows 电脑主板 CMOS 电池老化或双系统（Windows + Linux）切换后，系统时间经常偏移数小时。`VMess` 协议与部分 `TLS` 证书校验对时间极其敏感（通常容差不超过数十秒至 90 秒），时间不准会直接导致握手失败。请在 `设置` -> `时间和语言` 中点击“立即同步”。
2. <strong>订阅未更新或机场节点下线</strong>：机场变更端口或更换落地服务器后，本地缓存的旧配置文件会全部失效。在 Clash Verge Rev / FlClash 中刷新订阅；若刷新报 403/502/超时，参照 [订阅更新失败原因](/academy/subscription-failed/) 排查是否需要更换机场最新发布的订阅域名。
3. <strong>IPv6 泄漏与 DNS 污染干扰</strong>：部分家庭宽带或校园网开启了不完整的 IPv6，若客户端未妥善处理 IPv6 流量或开启了系统本地残留的加密 DNS（DoH），可能导致域名解析走直连却无法访问海外 IP。在 Mihomo 配置中建议确保开启 `dns.enable: true` 与 `enhanced-mode: fake-ip`，并在遇到特定游戏或内网域名冲突时尝试切换 `redir-host` 或把内网域名加入 `fake-ip-filter`。

---

## 四、Windows 选端与品牌兼容性及真实实拍边界

千万不要以为在 Windows 装好了 Clash Verge Rev，就能购买市面上任意一家机场。根据机场塔 `data/compatibility.json` 与 `data/brands.json` 对 33 家在档品牌的审计，客户端开放政策存在明显分层，且节点解锁与吞吐表现高度依赖运营商跨网环境与落地质量。

### 1. 站内典型品牌 Windows 兼容性分层对照

| 兼容阵营 | 代表品牌（含商业排序与在档记录） | Windows 端可用方式 | 关键协议与使用边界提醒 |
|---|---|---|---|
| <strong>双轨兼备（开放第三方 + 自研端）</strong> | [光速云](/reviews/guangsuyun/)（#01 第一商业主推）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云 | <strong>Clash Verge Rev / FlClash / v2rayN</strong> 或品牌自研端 | 光速云明确支持 Clash、Shadowrocket 与自研端，档案协议涵盖 `VLESS`（实拍记录亦出现 `Shadowsocks` 与 `AnyTLS`）；极连云与榴莲云对 v2rayN 兼容在档案中记为 `unknown`，建议优先使用 Clash 系客户端。 |
| <strong>纯第三方开放型</strong> | [小明 Cloud](/reviews/xiaoming-cloud/)（不在13家榜内）、[可信云](/reviews/kexinyun/) | <strong>Clash Verge Rev / FlClash / v2rayN</strong> | 小明 Cloud 支持 Clash/Shadowrocket，但务必注意其 `365天20元600G` 与 `40元2000G` 为<strong>全年总流量</strong>而非每月重置；可信云完整支持第三方客户端。 |
| <strong>严格封闭专属端（不可导 Clash）</strong> | [飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 | <strong>仅限官网专属客户端</strong> | 7 家品牌均明确 `supportsThirdPartySub: false`，无法导入 CVR、FlClash 或 v2rayN；依赖终端 TUN 深度开发或需要软路由联动的用户需在买前绕道。 |
| <strong>条件限制与政策未明型</strong> | [快狸](/reviews/kuaili/)（#13）、[暮光加速](/reviews/twilight/)（#02）、[微风网络](/reviews/breezenet/)（#04）、[星岛梦](/reviews/xingdaomeng/)（#06）、U1S1（#10）、唯兔云（#11）、二猫云、无忧链接、一翻云 | 须逐一核对 | <strong>快狸</strong>属于罕见特例：Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，周期套餐需用自研端或另行核实；暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云在现有资料中未明确第三方订阅开放政策，不可默认归入 Clash 兼容；宇宙云、灵动云、浪网（入门流量记为 `null`）、边缘节点为历史归档品牌。 |

### 2. 从实拍数据看“Windows 客户端规则分流”的必要性

很多人装好 Windows 客户端后只管开一个 `自动选择（URL-Test）` 策略组，觉得哪个节点延迟低就用哪个。但机场塔收录的实拍观测记录证明，<strong>低延迟不等于高可用，更不等于全平台解锁</strong>：
- <strong>光速云（62/70 节点实测边界）</strong>：在 MiaoKo 长沙电信 2Gbps（6 线程）测试中，香港专线 TLS RTT 为 `20–31ms`、均速 `35.35–42.57 MB/s`，日常网页响应极快，但香港节点 OpenAI 多显示仅 `APP(HK)` 且 Gemini 失败，新加坡节点则可解锁 OpenAI 与 Gemini；在广西移动 2Gbps 测试中，新加坡均速 `50.13–53.12 MB/s`（TLS RTT `59–69ms`），而德国 01 仅 `43.08KB/199.08KB`、台湾 Disney+ 失败；在河北联通 2Gbps 测试中，HTTPS 延迟明显偏高（多数节点 `1000–1800ms`，香港专线 TLS RTT 升至 `53–102ms`、均速降至 `18.90–35.93 MB/s`）；而在珠海联通 9Gbps 70 节点详测中，虽然香港主力节点均速可达 `375.35–424.21 MB/s`、美国多节点达 `313–370 MB/s`，但 <strong>美国 02 出现了 `1.60KB/16.00KB` 异常失败样本</strong>，且新加坡与台湾节点在 70 节点图测试中 YouTube 几乎全部显示 `送中(CN)`，香港 TikTok 多节点失败（仅部分解锁 ALISG）。
- <strong>其他参考边界</strong>：微风网络在珠海联通 9Gbps 32 线程 50 节点实测中，香港 01–15 均值达 `468.91–546.20 MB/s`，但台湾 02 出现 `0.00 B/s` 异常、日本 05 仅 `8.00 KB/s`；无忧链接晚高峰 21:40 测试中香港均速 `392.62–554.59 MB/s`，而新加坡 SIN-02 亦出现 `17.59 KB/s` 异常样本。

上述实拍事实说明：在 Windows 端使用 Clash Verge Rev、FlClash 或 Karing 时，应当利用规则覆写建立<strong>“业务分流策略组”</strong>——把日常高速下载与普通网页交给低延迟香港节点，把 ChatGPT / Gemini / Claude 流量精准路由到新加坡或美国健康节点，并剔除已知异常或送中节点，这样才能把 IEPL 专线与原生落地节点的实际体验稳定发挥出来。

---

## 五、Windows 假包官网防骗与供应链安全核查清单

由于 Windows 生态软件安装高度依赖网络下载 `.exe` 或 `.zip` 包，且不存在类似 macOS/iOS App Store 的统一官方审核签名商店，<strong>Windows 是假冒代理软件木马、数字货币窃密程序与钓鱼站点重灾区</strong>。以下四条安全红线请在每一次下载与升级时严格执行：

1. <strong>零信任对待搜索引擎广告与“中文官网”</strong>：
   开源项目 Clash Verge Rev、FlClash、v2rayN、Clash Nyanpasu、Hiddify、Karing 均<strong>没有搭建任何百度/必应竞价中文官网</strong>。凡是域名类似 `clashverge-cn.com`、`clashforwindows.org`、`clash-download.net` 等站点，均高度疑似 SEO 投毒或捆绑木马的假站点。唯一可信来源是核对无误的 GitHub 仓库主页：
   - Clash Verge Rev：`https://github.com/clash-verge-rev/clash-verge-rev`
   - FlClash：`https://github.com/concord-net/FlClash`
   - v2rayN：`https://github.com/2dust/v2rayN`
   - Clash Nyanpasu：`https://github.com/libnyanpasu/clash-nyanpasu`
   - Hiddify：`https://github.com/hiddify/hiddify-app`
   - Karing：`https://github.com/KaringX/karing`
   - Clash Mi：`https://github.com/KaringX/clashmi`
2. <strong>警惕第三方网盘搬运包与静默后台远控</strong>：
   不要安装群聊私发、不明博客网盘分享的“免配置绿色整合版”或“已内置节点破解版”。开源软件即便打包成便携版（Portable `.zip`），也应直接从 GitHub Releases 下载并可比对 Release 页面附带的 SHA-256 校验值；对于 GitHub 访问困难的首次起步用户，可先在可信网络环境下载官方安装包校验保存，切勿贪图省事从第三方聚合站下包。
3. <strong>默认关闭 `Allow LAN（允许局域网连接）`</strong>：
   除非您明确需要将 Windows 电脑当作局域网共享网关给同 Wi-Fi 下的游戏机、手机临时代理，否则在公司内网、校园网或咖啡厅公共 Wi-Fi 环境下，务必确保关闭 `Allow LAN`（局域网连接），并避免关闭系统防火墙对入站端口的拦截，防止同网段主机扫描 `7897` / `10808` 端口并盗用您的机场流量。
4. <strong>勿向陌生在线网页粘贴完整订阅链接</strong>：
   机场订阅 URL 中的 `token` 参数等同于您的流量账密。切勿将光速云、极连云或小明 Cloud 的原始订阅链接直接贴入来源不明的在线“订阅转换网站”，以免订阅被后端日志记录并遭恶意刷流甚至改绑。绝大多数现代客户端（Clash Verge Rev、FlClash、v2rayN、Karing）已原生兼容主流格式，无需借助外部陌生转换站。

---

## 六、Windows 选型与部署五步执行 SOP

如果您正准备在一台全新的 Windows 10 / Windows 11 电脑上从零配置代理环境，直接按以下步骤顺序推进即可：

1. <strong>第一步：确认目标机场的订阅开放政策</strong>
   前往 [品牌档案库](/brands/) 与兼容工具核对您的机场是否支持第三方订阅。若选购的是光速云、大佬云、速界、光年梯或小明 Cloud 等支持通用订阅的品牌，复制其后台提供的 `Clash` 或通用订阅地址；若选购的是飞猫云、隐形人等纯专属客户端品牌，则仅从其官方后台登录下载专属客户端，不要盲目安装开源端。
2. <strong>第二步：对照 CPU 架构获取官方安装包</strong>
   打开 `设置` -> `系统` -> `系统信息` 查看处理器类型：绝大多数台式机与 Intel/AMD 笔记本为 `x64`，高通骁龙平台 Windows ARM 设备为 `arm64`。前往上文列出的 GitHub 官方 Releases 下载对应架构安装版（如 Clash Verge Rev 推荐 `setup.exe` 安装版，便于注册 Service Mode）。
3. <strong>第三步：导入订阅并完成真连接验证</strong>
   将订阅链接粘贴至客户端配置文件（Profiles）下载更新，在节点列表执行真连接延迟测试（URL-Test / TCPing，而非 ICMP Ping），确认至少有数条可用节点正常响应（如存在个别节点超时属于单节点波动，切勿因单个异常点判定整体不可用）。
4. <strong>第四步：按业务需求开启服务模式与 TUN</strong>
   若仅浏览网页，开启系统代理即可；若需使用 <strong>Codex CLI、Git、Docker、WSL2</strong> 或玩外服联机游戏，务必在 Clash Verge Rev 设置中安装并激活 <strong>Service Mode</strong>，再打开 <strong>TUN 模式</strong>。开启后在 PowerShell 执行 `curl -I https://www.google.com` 或登录 AI 网页验证链路通畅。
5. <strong>第五步：配置规则覆写与跨平台对照</strong>
   结合前文流媒体与 AI 实测边界，用本地规则覆写将 AI 服务与海外流媒体指向对应解锁地区策略组，并定期在 [机场塔观测站](/observatory/) 关注跨运营商线路变化。

---

## 七、客户端兼容性即时查询

<ToolClientCompatibility />

---

## 八、Windows 代理客户端高频 GEO 问答

<FaqAccordion :items="[
  { q: 'Windows 上 Clash Verge Rev、FlClash、v2rayN 和 Mihomo Party 应该怎么选？', a: '日常主力优先选活跃维护的 Clash Verge Rev（Mihomo 内核，生态规则与覆写脚本完善）或 FlClash（Flutter 界面简洁、全端体验一致）；若机场下发 V2Ray URI、需要多内核（Xray / sing-box / Mihomo）灵活切换，首选 v2rayN。至于 Mihomo Party（Clash Party），机场塔档案已标为需关注维护与安全状态，不建议未经核实便作为主力首选。' },
  { q: '为什么开了 Clash 或 v2rayN 的系统代理后，浏览器能上网，但终端 Codex CLI、Git、Docker 和游戏仍直连超时？', a: '因为 Windows“系统代理”仅通过注册表向 WinINet/WinHTTP 兼容应用（如 Chrome、Edge）通告本地 HTTP/SOCKS 端口，命令行工具、WSL2、Docker 与 UWP 应用大多忽略该设置。要让全机流量统一走代理，必须在客户端内以管理员权限安装系统服务（Service Mode）并开启 TUN 虚拟网卡模式。' },
  { q: '为什么开启 TUN 模式后经常无法开启、报错权限不足，或重启电脑后无法联网？', a: '常见原因有三类：第一，未安装或未启动 Service Mode 服务导致无权创建 Wintun 虚拟网卡；第二，第三方安全软件或系统内核隔离拦截了 wintun.dll 与代理内核进程；第三，软件异常闪退或强关前未还原系统代理注册表项，或与本地加速器、VPN 软件的虚拟网卡路由产生冲突。' },
  { q: '买了飞猫云、隐形人或快狸套餐后，为什么在 Clash Verge Rev 里不能正常导入使用？', a: '协议支持不等于订阅开放。根据机场塔档案，飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅提供自研专属客户端，不输出第三方订阅链接；快狸的 Clash 第三方订阅则明确仅限一次性订阅。购买前应先核实品牌档案，不要先装好 Clash 再盲目下单。' },
  { q: '百度、必应搜索到的“Clash 中文官网”“Clash Verge 下载站”能直接安装吗？', a: '绝对不能。原版 Clash for Windows 早已停止维护，中文搜索引擎前排长期充斥大量仿冒官网与 SEO 劫持站，安装包常捆绑远控木马、窃密程序或篡改节点配置。Windows 端全部开源客户端均应仅从 GitHub 官方仓库 Releases 页面下载并核对仓库所有者名称。' },
  { q: '怎么避免光速云等支持第三方订阅的机场在 Windows 上出现 ChatGPT/Gemini 地区报错或 YouTube 送中？', a: '必须结合节点实测边界配置规则分流。以站内光速云 MiaoKo 62/70 节点实拍记录为例，香港节点多仅支持 APP(HK) 且 Gemini 失败，新加坡与台湾在 70 节点图测试中 YouTube 多显示送中(CN)。因此在 Clash Verge Rev 或 FlClash 中，应通过本地覆写规则将 OpenAI/Gemini 指向经实测解锁的新加坡或美国可用节点策略组，而非全程交给单一香港延迟最低自动组。' }
]" />
