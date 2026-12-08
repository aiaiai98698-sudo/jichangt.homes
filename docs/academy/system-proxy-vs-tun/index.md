---
title: 系统代理与 TUN 模式有什么区别？为什么 CLI 必须开 TUN？｜机场塔网络学院
shortTitle: 系统代理与 TUN 模式有什么区别
description: 从 OSI 网络分层、系统注册表与环境变量机制出发，深入对比应用层 HTTP/SOCKS5 系统代理与操作系统 L3 虚拟网卡（TUN）的接管原理、UDP/游戏/CLI 兼容性及防回环路由避坑。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么我已经开了 Clash Verge Rev 的“系统代理”，浏览器能打开 Google，但终端里的 Codex CLI、Git、pip 或 curl 却一直超时？
    a: 因为“系统代理”只是客户端在操作系统里写下了一个推荐的本地监听地址（例如 127.0.0.1:7897），只对主动读取该系统设置的浏览器和部分桌面 GUI 应用生效。绝大多数终端命令行工具（Git、Docker、Node.js/npm、Python、Codex CLI 等）以及部分 Electron 桌面软件默认不读取操作系统的图形化代理配置，它们会尝试直连海外 IP 并直接超时。开启 TUN 模式后，客户端会接管操作系统底层虚拟网卡，无论软件是否支持代理设置，流量都会被拦截进入分流引擎。
  - q: 开启 TUN 模式后，国内微信、淘宝或者本地局域网 SSH 也会被迫走海外机场节点吗？
    a: 不会。只要你的客户端配置文件里保留了完整的国内直连（DIRECT）和局域网保留 IP（如 192.168.0.0/16、10.0.0.0/8）规则，即使在 L3 网卡层由 TUN 接管了整机流量，Mihomo 或 sing-box 内核依然会根据域名嗅探和 GeoIP 规则把国内流量与内网流量放行直连，只把海外请求送入代理节点。
  - q: Windows 下打开 Clash Verge Rev 或 FlClash 的 TUN 模式按钮为什么会是灰色的，或者提示权限不足？
    a: 因为创建虚拟网络接口并重写系统路由表属于高特权内核操作。在 Windows 上，普通用户权限无法直接挂载 Wintun/gVisor 虚拟网卡，必须先在客户端设置中点击安装“服务模式（Service Mode）”并授予 UAC 管理员权限，或者以管理员身份运行客户端；在 macOS 上则需要向系统授权网络扩展或运行核心提权脚本。
  - q: 既然 TUN 模式接管能力这么强，是不是平时应该永远关闭系统代理，只开 TUN 模式？
    a: 对于需要同时使用浏览器、AI 桌面端与命令行开发工具的开发者，开启 TUN 模式后确实可以单独胜任几乎全部场景，部分用户甚至会关闭系统代理以免双层转发带来轻微额外开销。不过，也有部分旧款浏览器插件或特定软件对 TUN 下的 Fake-IP 解析不够敏感，或者在公司内网环境不方便接管整机路由表；此时“仅保留系统代理”或“为终端单独配置 HTTP_PROXY / HTTPS_PROXY 环境变量”反而更灵活。
  - q: 开启 TUN 模式时，如果电脑上同时开着公司 VPN（如 WireGuard / Cisco AnyConnect）或国内游戏加速器，为什么会直接断网？
    a: 因为这些工具同样依赖虚拟网卡并会向操作系统写入默认路由规则。多个 TUN 网卡同时争夺默认路由表或互相拦截对方的加密封装流量，就会形成“路由死循环（Routing Loop）”或把内网流量错发进公网节点，造成全网瘫痪。同一台设备上切勿同时开启两个接管全局路由的 TUN/VPN 工具。
---

# 系统代理与 TUN 模式有什么区别？为什么 CLI 必须开 TUN？

> <strong>直接结论（Answer-First）</strong>：<strong>系统代理（System Proxy）</strong>工作在应用层，本质上是客户端向操作系统登记一个本地 HTTP/SOCKS5 监听端口，<strong>只对主动遵循系统设置的浏览器和少数 GUI 应用有效</strong>；而 <strong>TUN 模式</strong>工作在操作系统网络层（L3），通过创建一张虚拟网卡并接管系统路由表，<strong>强行把整台设备的所有 TCP 与 UDP 数据包（包括终端里的 Codex CLI、Git、Docker、npm 与游戏进程）拉入代理内核</strong>，再交由本地规则决定直连或走节点。

在日常技术支持中，“浏览器能正常打开 YouTube 和 ChatGPT 网页，一回到命令行跑 `git clone`、`curl`、`pip` 或 AI CLI 工具就报 `Connection timed out`”几乎是排名第一的高频疑问。要把这个现象一次讲透，必须看清两套模式在操作系统网络栈中的位置差异。

---

## 一、底层网络栈拆解：为什么浏览器认“系统代理”，命令行却无视它？

当你在 <strong>Clash Verge Rev</strong>、<strong>FlClash</strong>、<strong>v2rayN</strong> 或 <strong>Clash Nyanpasu</strong> 中打开代理时，软件首先会在本机后台启动一个本地端口监听（例如常见的 `127.0.0.1:7890` 或 `127.0.0.1:7897`）。接下来，流量如何流进这个端口，取决于你选择了哪一种接管方式。

### 1. 系统代理（System Proxy）：礼貌的“公告牌”机制
开启系统代理时，客户端只是调用操作系统 API 修改了一条配置登记：
- 在 Windows 上，它修改注册表 `Internet Settings` 中的 `ProxyEnable=1` 和 `ProxyServer=127.0.0.1:xxxx`；
- 在 macOS 上，它通过 `networksetup` 为当前 Wi-Fi 或有线网卡写入 HTTP/HTTPS/SOCKS 代理地址。

这里的关键在于：<strong>系统代理没有任何强制拦截能力</strong>，它只是一块“公告牌”。Chrome、Edge、Safari 等主流浏览器每次发请求前，都会乖乖去读一下这块公告牌，然后把请求转交给 `127.0.0.1` 的代理端口。但是，绝大多数<strong>终端命令行工具（Codex CLI、Claude Code、Git、Docker、curl、Python requests、Rust cargo、Go module）</strong>、底层系统服务以及许多桌面游戏，在设计上压根不去读取操作系统的图形化代理配置（或者只认特定的 `HTTP_PROXY` / `ALL_PROXY` Shell 环境变量，且各自解析规则不统一，有些还不支持 SOCKS5 UDP）。于是它们无视公告牌，直接拿着海外服务器 IP 从物理网卡往外发包，结果可想而知——在跨境阻断或高丢包面前直接卡死超时。

### 2. TUN 模式（虚拟网卡接管）：底层网卡的“强制安检门”
当你开启 <strong>TUN（Network TUNnel）模式</strong> 时，Mihomo 或 sing-box 内核会在操作系统内虚拟出一张名为 `Meta`、`utun` 或 `singbox_tun` 的 L3 网络接口，并向操作系统路由表插入更细粒度的路由前缀（例如 `0.0.0.0/1` 和 `128.0.0.0/1` 来覆盖默认 `0.0.0.0/0` 路由，同时排除代理服务器本身与局域网 IP 段）。

这样一来，无论上层是什么程序——不管是 Chrome、终端里的 `curl`、Node.js 脚本、后台守护进程还是需要走 UDP 的语音/游戏客户端——<strong>只要程序发出 IP 数据包，操作系统内核就会先把它送进 TUN 虚拟网卡</strong>。代理内核收到原始 IP 包后，结合 <strong>Fake-IP 或 Sniffer 域名嗅探</strong> 还原出用户真正想访问的目标域名，再交由 `GeoSite / Rule-Set` 引擎决定走 `DIRECT` 直连还是转发至机场节点。应用程序本身甚至完全不需要知道“代理”的存在。

---

## 二、七大核心维度对比：系统代理 vs TUN 模式

| 对比维度 | 系统代理模式（System Proxy） | TUN 虚拟网卡模式（L3 Tunnel） | 工程实操与选择建议 |
|---|---|---|---|
| <strong>OSI 工作层级</strong> | 应用层 / 会话层（HTTP / SOCKS5 本地端口） | 网络层（L3 虚拟网络接口 + 系统路由表改写） | 系统代理属于“软件自觉配合”；TUN 属于“内核级强制接管” |
| <strong>浏览器兼容性</strong> | <strong>极佳</strong>（Chrome / Edge / Safari 原生支持） | <strong>极佳</strong>（同样完美支持） | 仅日常网页浏览时，系统代理最轻量省心 |
| <strong>CLI / 终端开发工具</strong> | <strong>极差</strong>（默认无视，需手动导出环境变量） | <strong>原生完美兼容</strong>（Git / Docker / Codex CLI / npm 直接通） | 开发者或 AI 终端重度用户应优先开启 TUN |
| <strong>UDP 与 ICMP / 游戏流量</strong> | 仅部分支持 SOCKS5 UDP Associate 的程序可用 | <strong>全面支持 UDP</strong>（配合 gVisor / System 协议栈） | 联机游戏、QUIC/HTTP3、语音通话与 DNS 探测需靠 TUN |
| <strong>系统权限要求</strong> | <strong>普通用户权限即可</strong>，无需提权 | <strong>高权限要求</strong>（Windows 须安装服务模式，macOS 须授权） | 公司受限办公电脑若无管理员权限，只能用系统代理 + 环境变量 |
| <strong>DNS 防泄漏能力</strong> | 浏览器走代理时可远程解析，但后台程序仍可能直连泄露 | <strong>强接管</strong>（可统一劫持本机 `53` 端口 DNS 查询入内核） | 防止本地污染与流媒体地区错判，TUN 配合 Fake-IP 更彻底 |
| <strong>性能开销与冲突风险</strong> | 开销极微，极少与其他 VPN 冲突 | 存在轻量用户态/内核态封包开销，<strong>严禁与他款 VPN 并开</strong> | 与公司 VPN、游戏加速器并存时务必二选一关闭另一个 |

---

## 三、常见替代方案对比：为什么不用手动配终端环境变量？

不少 Linux 或 macOS 开发者会问：“我直接在 `.zshrc` 里写 `export https_proxy=http://127.0.0.1:7897` 不就能让 CLI 走代理了吗，为什么还非要折腾 TUN 模式？”从短期救急来看，环境变量确实有用，但在现代开发工作流中存在四个硬伤：

1. <strong>不同工具读取的环境变量标准分裂</strong>：有的工具只认小写的 `https_proxy`，有的只认大写的 `HTTPS_PROXY`，有的遇到 `socks5://` 协议头会报错，有的甚至压根无视所有环境变量（例如部分 Go/Rust 编译期下载器、特定 Docker 拉取守护进程或内嵌沙盒运行时）。
2. <strong>跨设备与子进程继承极易遗漏</strong>：从 IDE 图形界面点开的内嵌终端、系统后台 daemon（如 Docker Engine）或通过 `sudo` 提权运行的命令，往往不会继承你当前普通用户的 Shell `export` 变量。
3. <strong>国内镜像源同样被强行代理</strong>：一旦你在终端全局 `export` 了代理变量，哪怕访问阿里云、清华源或公司内网 Git 仓库，如果不额外精细维护一份庞大的 `NO_PROXY` 白名单，流量照样会绕进代理端口（如果恰巧没配置好内网规则就会全部报错或消耗宝贵机场流量）。
4. <strong>移动端的天然启示</strong>：其实在 iOS（Shadowrocket / Stash / sing-box）与 Android（CMFA / FlClash / v2rayNG）上，由于手机系统没有桌面式的“自愿系统代理”机制，所有移动端代理客户端<strong>天生就是以系统的 VPN 虚拟网卡接口（即等效于桌面端的 TUN 模式）在工作</strong>，这也是为什么手机端极少出现“A 应用能通、B 应用死活不走代理”的分裂现象。

---

## 四、开启 TUN 模式的四条关键配置与防断网避坑指南

虽然 TUN 模式解决了“最后一公里”的接管盲区，但因为触及操作系统底层网卡与路由表，若配置不当也极易引发断网、高 CPU 占用或端口冲突。请按以下四条核心原则操作：

### 1. 合理选择 TUN 协议栈：`system`、`gvisor` 与 `mixed`
在 Clash Verge Rev、FlClash 或 sing-box 的 TUN 高级设置中，常能看到 `stack` 选项：
- <strong><code>mixed</code>（混合栈，推荐默认）</strong>：TCP 走高性能的系统协议栈，UDP 走用户态 gVisor，兼顾大带宽下载性能与复杂环境兼容性；
- <strong><code>system</code>（系统栈）</strong>：纯靠操作系统内核协议栈转发，吞吐性能最高、CPU 占用最低，但在极少数 Windows 防火墙或特定网络适配器下可能出现兼容性报错；
- <strong><code>gvisor</code></strong>：纯用户态协议栈，环境隔离最稳、较少受宿主机防火墙奇葩规则干扰，但跑满千兆或更高带宽时 CPU 占用会明显高于 `system` 栈。

### 2. 必须启用 `auto-route` 与严格防止路由回环
TUN 模式最致命的故障叫<strong>路由死循环（Routing Loop）</strong>：如果代理内核发往海外机场中转服务器的加密外层数据包，在离开电脑时又被自己创建的 TUN 虚拟网卡重新抓回来塞进隧道，流量就会在本机无限套娃直至断网或 CPU 飙升 100%。
现代主流客户端默认通过 `auto-route` 自动排除机场节点 IP 段的路由，或通过 `auto-detect-interface` / Linux 下的 `routing-mark` 绑定真实物理出口网卡；如果手动编写 YAML 或 JSON 配置，切勿随意关闭自动路由排除或强行把未知物理接口写死。

### 3. 避开“三层套娃”工具冲突
使用 TUN 模式前，务必检查系统托盘和后台进程，确保以下软件<strong>处于完全退出状态</strong>（而不仅仅是断开连接）：
- 传统商业 VPN 客户端（WireGuard、OpenVPN、Nord/Express 等全局 VPN）或企业远程办公 VPN（Cisco AnyConnect、EasyConnect、Tailscale）；
- 网游加速器（UU、雷神等同样会挂载虚拟驱动与底层 LSP/WFP 拦截的软件）；
- 另一个旧版或同类型代理客户端（如电脑里同时开着 v2rayN 和 Clash Verge Rev 的 TUN）。

### 4. 客户端异常退出的善后（为何不能直接强杀进程？）
在仅开启“系统代理”的情况下，如果客户端意外崩溃或被任务管理器强杀，浏览器会找不到 `127.0.0.1` 的监听端口而提示“无法连接代理服务器”（详见 [代理客户端无法启动或 TUN 服务报错排查](/academy/client-startup-failed/)），只需关闭系统设置里的代理开关即可恢复；而在开启了 TUN 模式（尤其是 Windows 服务模式）时，如果非正常退出导致虚拟路由表残留在系统内核里，同样会造成直连网页异常，重启一次客户端并正常点击关闭 TUN 开关即可自动清理残留路由。

---

## 五、分场景选型与自检清单

1. <strong>仅日常网页查阅、刷视频与常规桌面办公 → 系统代理即可</strong>：无需管理员权限，省电省资源，遇到少数不走代理的客户端（如某些下载器）再单独在该软件设置里填入本地 HTTP/SOCKS 端口。
2. <strong>程序员开发（Git / Docker / Codex CLI / Python / Rust）或需要全机接管 → 开启 TUN 模式（推荐 `mixed` 栈）</strong>：同时保留完善的国内直连与局域网白名单规则，建议搭配支持原生 TUN 服务模式的 <strong>Clash Verge Rev</strong>、<strong>FlClash</strong>、<strong>v2rayN</strong> 或 <strong>sing-box</strong>。
3. <strong>开启 TUN 后依旧有个别 CLI 工具连接异常 → 先查环境变量残留与 DNS 劫持</strong>：在终端执行 `env | grep -i proxy` 检查是否曾经残留过指向错误旧端口的环境变量；并在客户端配置中确认已启用 `dns.enable: true` 与 TUN 的 `dns-hijack`（接管 `any:53`），避免终端直连发送明文 DNS 查询遭到污染（下一步可阅读 [DNS 如何影响代理连接与分流精度](/academy/dns-configuration/)）。
4. <strong>没有管理员权限的受限设备 → 使用系统代理 + 按需临时注入终端变量</strong>：只为当前终端会话导出正确的本地监听端口（记得同时补全 `NO_PROXY=localhost,127.0.0.1,.cn`），用完关闭终端即自动失效，不破坏系统全局设置。

---

## 六、关联知识与实用工具

- [Mihomo 与旧 Clash 客户端是什么关系？为什么别再用已停更版本？](/academy/mihomo-and-clash/)
- [DNS 如何影响代理连接、分流精度与流媒体送中？](/academy/dns-configuration/)
- [代理客户端无法启动或 TUN 服务报错排查指南](/academy/client-startup-failed/)
- [机场与传统 VPN 有什么区别？架构、分流与场景对比](/academy/airport-vs-vpn/)
- [查看客户端百科与官方下载渠道](/clients/)
- [返回网络学院 35 篇知识总览](/academy/) · [打开 10 大消费与网络研究工具](/tools/)

<FaqAccordion :items="[
  { q: '为什么我已经开了 Clash Verge Rev 的“系统代理”，浏览器能打开 Google，但终端里的 Codex CLI、Git、pip 或 curl 却一直超时？', a: '因为“系统代理”只是客户端在操作系统里写下了一个推荐的本地监听地址（例如 127.0.0.1:7897），只对主动读取该系统设置的浏览器和部分桌面 GUI 应用生效。绝大多数终端命令行工具（Git、Docker、Node.js/npm、Python、Codex CLI 等）以及部分 Electron 桌面软件默认不读取操作系统的图形化代理配置，它们会尝试直连海外 IP 并直接超时。开启 TUN 模式后，客户端会接管操作系统底层虚拟网卡，无论软件是否支持代理设置，流量都会被拦截进入分流引擎。' },
  { q: '开启 TUN 模式后，国内微信、淘宝或者本地局域网 SSH 也会被迫走海外机场节点吗？', a: '不会。只要你的客户端配置文件里保留了完整的国内直连（DIRECT）和局域网保留 IP（如 192.168.0.0/16、10.0.0.0/8）规则，即使在 L3 网卡层由 TUN 接管了整机流量，Mihomo 或 sing-box 内核依然会根据域名嗅探和 GeoIP 规则把国内流量与内网流量放行直连，只把海外请求送入代理节点。' },
  { q: 'Windows 下打开 Clash Verge Rev 或 FlClash 的 TUN 模式按钮为什么会是灰色的，或者提示权限不足？', a: '因为创建虚拟网络接口并重写系统路由表属于高特权内核操作。在 Windows 上，普通用户权限无法直接挂载 Wintun/gVisor 虚拟网卡，必须先在客户端设置中点击安装“服务模式（Service Mode）”并授予 UAC 管理员权限，或者以管理员身份运行客户端；在 macOS 上则需要向系统授权网络扩展或运行核心提权脚本。' },
  { q: '既然 TUN 模式接管能力这么强，是不是平时应该永远关闭系统代理，只开 TUN 模式？', a: '对于需要同时使用浏览器、AI 桌面端与命令行开发工具的开发者，开启 TUN 模式后确实可以单独胜任几乎全部场景，部分用户甚至会关闭系统代理以免双层转发带来轻微额外开销。不过，也有部分旧款浏览器插件或特定软件对 TUN 下的 Fake-IP 解析不够敏感，或者在公司内网环境不方便接管整机路由表；此时“仅保留系统代理”或“为终端单独配置 HTTP_PROXY / HTTPS_PROXY 环境变量”反而更灵活。' },
  { q: '开启 TUN 模式时，如果电脑上同时开着公司 VPN（如 WireGuard / Cisco AnyConnect）或国内游戏加速器，为什么会直接断网？', a: '因为这些工具同样依赖虚拟网卡并会向操作系统写入默认路由规则。多个 TUN 网卡同时争夺默认路由表或互相拦截对方的加密封装流量，就会形成“路由死循环（Routing Loop）”或把内网流量错发进公网节点，造成全网瘫痪。同一台设备上切勿同时开启两个接管全局路由的 TUN/VPN 工具。' }
]" />
