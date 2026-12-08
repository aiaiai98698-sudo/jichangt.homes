---
title: Linux 代理客户端指南：mihomo、sing-box 与 Docker 实战｜机场塔
shortTitle: LINUX 客户端
description: 面向 Ubuntu/Debian、Fedora/RHEL、Arch Linux 桌面与无头服务器的代理客户端工程指南：涵盖 10 款核实软件官方下载源与架构包格式、mihomo/sing-box CLI、systemd 权限托管、环境变量代理、TUN 网卡与 Docker 代理隔离。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Linux 桌面端下载 Clash Verge Rev、FlClash 或 v2rayN 时，DEB、RPM 与 AppImage 有什么区别？
    a: Ubuntu 与 Debian 系发行版优先选择 .deb 包以便通过 apt 管理依赖并集成桌面图标；Fedora/RHEL 系选择 .rpm 包；Arch Linux 可用 pacman/AUR 或统一下载 .AppImage 跨发行版便携包。同时必须运行 uname -m 核实 CPU 架构：x86_64 对应下载 x64/amd64 包，aarch64 对应下载 arm64 包（常见于树莓派、ARM 云服务器或 Apple Silicon Linux 虚拟机）。
  - q: 没有图形界面的 Linux 无头服务器（Headless Server）怎么配置代理？
    a: 无桌面环境无法直接运行基于 Electron/Tauri/Flutter 的 GUI 软件，最稳妥的两种工程路线是：第一，部署提供 Web 控制面板的 v2rayA（AGPL-3.0，支持 x64/arm64/mips，配合 SSH 端口转发安全管理订阅）；第二，直接运行原生 mihomo（MetaCubeX/mihomo）或 sing-box（SagerNet/sing-box）CLI 二进制文件并交由 systemd 托管后台运行。
  - q: 为什么在 Linux 桌面端打开了系统代理，终端里的 curl、git、apt 或 Codex CLI 还是超时？
    a: 因为绝大多数 Linux 命令行工具、语言包管理器、AI CLI（如 Codex CLI / Claude Code）以及系统级服务默认不会自动读取 GNOME 或 KDE 桌面环境的图形系统代理配置。解决办法有两种：一是为当前终端会话导出 HTTP_PROXY、HTTPS_PROXY 与 NO_PROXY 环境变量；二是在 Clash Verge Rev、FlClash、mihomo 或 sing-box 中以最小必要网络能力（CAP_NET_ADMIN）启用 TUN 虚拟网卡，在操作系统 L3 网络层接管路由流量。
  - q: 使用 systemd 托管 mihomo 或 sing-box 时，一定要用完整 root 权限运行吗？
    a: 不建议直接以无限制 root 长期运行。在 systemd 单元文件中，可以通过新建专用低权限系统用户（或启用 DynamicUser）配合 AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE 与 CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE，仅向进程授予创建 TUN 虚拟网卡及绑定低端口所需的能力，兼顾透明路由功能与系统最小权限隔离。
  - q: 宿主机开启了 TUN 虚拟网卡代理后，Docker 容器断网或出现回环死锁怎么解决？
    a: 常见问题出在 TUN 的全局路由规则（如 auto-route 或 strict-route）错误拦截了 Docker 默认网桥（docker0 的 172.17.0.0/16 及自定义 br-* 网段）或容器内网回连数据包。工程处理上，一方面应在代理配置路由排除列表（route-exclude-address 或 bypass 网段）中显式放行 Docker 网桥与私有地址段；另一方面要严格区分“Docker Daemon 拉取镜像代理”（配置 /etc/systemd/system/docker.service.d/http-proxy.conf）与“容器运行时业务流量隔离”（使用独立网桥或仅按需向特定容器传入环境代理）。
  - q: 为什么飞猫云或隐形人等机场的账号无法导入 Linux 开源客户端？
    a: 因为“支持什么加密协议”和“是否开放第三方订阅链接”是两个独立的政策维度。根据机场塔 data/brands.json 与 data/compatibility.json，飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃与全球云共 7 家明确仅限自研专属客户端（supportsThirdPartySub 为 false），快狸（#13）仅一次性订阅兼容第三方；而 Linux 开源客户端与无头服务全部依赖标准 Clash YAML、sing-box JSON 或 URI 订阅，因此 Linux 用户购买前务必选择光速云、极连云、光年梯、速界或小明 Cloud 等开放订阅品牌。
---

# Linux 代理客户端完全指南：桌面发行版、无头服务器、TUN 与 Docker 隔离

> <strong>平台选型结论（Answer-First）</strong>：根据机场塔（`https://jichangt.homes`）`data/clients.json` 核验档案，Linux 生态共覆盖 <strong>10 款活跃及待观察的开源第三方代理客户端</strong>。对于 <strong>Ubuntu / Debian / Fedora / Arch 桌面端</strong>，优先选用持续维护的 <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong>、<strong>[FlClash](/clients/flclash/)</strong>、<strong>[v2rayN](/clients/v2rayn/)</strong>、<strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong> 或 <strong>[Karing](/clients/karing/)</strong>（下载前必须用 `uname -m` 核对 `x64` 与 `arm64` 架构及 `.deb` / `.rpm` / `.AppImage` 包格式；`Mihomo Party` 须单独核查当前维护状态）；对于 <strong>无图形界面的 Linux 服务器（Headless Server）或旁路由</strong>，最稳妥的工程方案是采用提供 Web 管理界面的 <strong>[v2rayA](/clients/v2raya/)</strong>，或直接部署原生 <strong>`mihomo` / [sing-box](/clients/sing-box/) CLI</strong> 配合 `systemd` 托管、`CAP_NET_ADMIN` 最小权限授权、可控环境变量代理与 Docker 网桥隔离策略。

---

## 一、Linux 平台 10 款核实客户端全量清单（基于 `data/clients.json`）

在把软件装进生产机或个人工作站之前，第一道防线是<strong>官方获取渠道的供应链安全</strong>。机场塔客户端百科严格对照 GitHub 官方开源仓库核查了全部 10 款支持 Linux 平台的工具（同时严正提醒：在开始配置任何客户端前，务必先确认您的机场品牌是否开放标准订阅链接——仅提供闭源专属端的品牌在 Linux 生态普遍受限）。

| 客户端名称 | 底层内核 | 支持协议栈 | 订阅/配置格式 | Linux 架构与获取渠道 | 适用场景与维护/安全提示 |
|---|---|---|---|---|---|
| <strong>[Clash Verge Rev](/clients/clash-verge-rev/)</strong> | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x64`, `arm64` · GitHub (`clash-verge-rev/clash-verge-rev`) | <strong>桌面端首选之一</strong>；GPL-3.0 开源，订阅覆写与 TUN 虚拟网卡体验成熟 |
| <strong>[v2rayN](/clients/v2rayn/)</strong> | `xray`, `sing-box`, `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | V2Ray URI, Clash YAML, sing-box JSON | `x64`, `arm64` · GitHub (`2dust/v2rayN`) | GPL-3.0 多内核切换全能型；适合习惯精细节点管理与多协议混用的开发者 |
| <strong>[FlClash](/clients/flclash/)</strong> | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x64`, `arm64` · GitHub (`concord-net/FlClash`) | 基于 Flutter 构建，GPL-3.0 开源，界面极简且 Linux 多格式打包规范 |
| <strong>[Clash Nyanpasu](/clients/clash-nyanpasu/)</strong> | `mihomo`, `clash-rs` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x64`, `arm64` · GitHub (`libnyanpasu/clash-nyanpasu`) | 基于 Tauri 的跨平台图形端（GPL-3.0），强调多内核切换与配置文件增强 |
| <strong>[Clash Mi](/clients/clash-mi/)</strong> | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x64`, `arm64` · GitHub (`KaringX/clashmi`) | 全平台统一的轻量 Mihomo 客户端（GPL-3.0），适合多设备配置统一 |
| <strong>[Mihomo Party](/clients/mihomo-party/)</strong> | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `x64`, `arm64` · GitHub (`mihomo-party-org/clash-party`) | <strong>维护观察提醒（`watch_maintenance`）</strong>：资料明确提示须单独核查当前维护状态，不宜未经核实列为首选 |
| <strong>[sing-box](/clients/sing-box/)</strong> | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2, TUIC | sing-box JSON | `x64`, `arm64` · GitHub (`SagerNet/sing-box`) | <strong>无头服务器 CLI 核心首选之一</strong>；GPL-3.0，原生 JSON 配置，性能与协议覆盖现代 |
| <strong>[Hiddify](/clients/hiddify/)</strong> | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | sing-box JSON, Clash YAML, URI | `x64`, `arm64` · GitHub (`hiddify/hiddify-app`) | 新手友好的 sing-box 跨平台端（GPL-3.0），支持自动选点与多格式导入 |
| <strong>[Karing](/clients/karing/)</strong> | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML, sing-box JSON, URI | `x64`, `arm64` · GitHub (`KaringX/karing`) | sing-box 系图形客户端（GPL-3.0），擅长多订阅聚合与规则管理 |
| <strong>[v2rayA](/clients/v2raya/)</strong> | `xray`, `mihomo` | VLESS, VMess, Trojan, SS | URI, Subscription | `x64`, `arm64`, `mips` · GitHub (`v2rayA/v2rayA`) | <strong>无桌面 Web 控制面板标杆</strong>；AGPL-3.0，极适合无头服务器、旁路由与透明代理 |

### 先核对您的机场订阅能否导入 Linux 开源客户端

在安装上述软件之前，下方内置兼容性查询工具以及 `data/brands.json` 的四分类边界必须先行确认：
- <strong>明确不支持第三方订阅（7 家，`supportsThirdPartySub: false`）</strong>：<strong>飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云</strong>。这些品牌要求使用闭源专属客户端登录，不提供标准 Clash YAML 或 URI 订阅，因此在无桌面 Linux 服务器、Arch/Debian 定制环境及软路由场景下基本无法部署。
- <strong>条件限制（1 家）</strong>：<strong>快狸（#13）</strong>明确规定 Clash 与 Shadowrocket 兼容仅限一次性订阅，常规月/年付不可直接默认导入。
- <strong>政策未明（`unknown`）</strong>：暮光加速（#02）、微风网络（#04）、星岛梦（#06）、U1S1（#10）、唯兔云（#11）、二猫云、无忧链接、一翻云。下单前必须向官方确认下发格式。
- <strong>明确开放第三方或双端支持（推荐 Linux 用户优先选择）</strong>：<strong>光速云（#01）</strong>、<strong>大佬云（#05）</strong>、<strong>极连云（#07）</strong>、<strong>速界（#08）</strong>、<strong>光年梯（#12）</strong>、<strong>小明 Cloud</strong>（纯第三方）、可信云等。请注意，如果机场主用 `Clash YAML` 订阅而您选用了原生 `sing-box CLI`，通常需要先把订阅或节点转换为 `sing-box JSON` 格式，或直接采用内置兼容性更强的 `mihomo` 内核或 `v2rayN` / `Hiddify` / `Karing`。

<ToolClientCompatibility />

---

## 二、Ubuntu / Debian / Arch 桌面端部署与包格式选型工程细节

Linux 桌面发行版碎片化程度远高于 Windows 与 macOS，安装代理客户端时最常踩的坑集中在 <strong>CPU 架构识别、安装包格式、FUSE 依赖以及 Wayland/X11 渲染兼容</strong> 四个环节。

### 1. 发行版包格式与 `uname -m` 架构核对对照表

在终端执行 `uname -m` 确认处理器指令集：若输出 `x86_64`，必须下载文件名含 `amd64` 或 `x64` 的版本；若输出 `aarch64`（例如树莓派 4/5、NVIDIA Jetson、ARM 迷你主机或 Mac M 系列芯片上的 Linux 虚拟机），则必须选择 `arm64` 或 `aarch64` 包。

| 发行版阵营 | 推荐包格式与安装方式 | 常见陷阱与排障命令 |
|---|---|---|
| <strong>Ubuntu / Debian / Linux Mint</strong> | 首选 `.deb` 安装包（如 `sudo apt install ./clash-verge_*.deb`） | 切勿直接 `dpkg -i` 后忽略报错，使用 `sudo apt install ./包名.deb` 可自动补齐 `libwebkit2gtk` 等桌面运行时依赖；Ubuntu 22.04/24.04 若运行 `.AppImage` 报错 `dlopen(): error loading libfuse.so.2`，需注意补充 `libfuse2` 或改用 `.deb` 包 |
| <strong>Fedora / RHEL / openSUSE</strong> | 首选 `.rpm` 安装包（`sudo dnf install ./包名.rpm`） | 若启用了 SELinux 强制模式，图形端内部拉起内核或提权启用 TUN 虚拟网卡时若被阻止，需检查 `ausearch -m avc -ts recent` 日志确认权限上下文 |
| <strong>Arch Linux / Manjaro / EndeavourOS</strong> | 可选社区维护包、官方二进制或 `.AppImage` | 若从非官方第三方 AUR 脚本编译构建，务必先审阅 `PKGBUILD` 中的 `source` 校验地址是否直指上表列出的 GitHub 官方仓库，防范供应链篡改 |

### 2. Wayland / NVIDIA 显卡与桌面托盘排障

在较新的 Ubuntu 24.04、Fedora Workstation 或 Arch Hyprland/GNOME Wayland 会话中，基于 Tauri（WebKitGTK）或 Electron 的桌面代理客户端偶发启动白屏或系统托盘图标不显示：
- <strong>WebKitGTK 在 NVIDIA + Wayland 下白屏/渲染闪烁</strong>：启动 Clash Verge Rev 或 Clash Nyanpasu 时若出现窗口黑屏/白屏，可在桌面启动器或终端临时注入 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 测试（或在 Wayland 下改用 Flutter 架构的 FlClash 观察兼容度）。
- <strong>GNOME 顶栏看不到托盘图标</strong>：标准 GNOME Shell 默认移除了传统 AppIndicator 托盘支持，需安装系统扩展 `gnome-shell-extension-appindicator` 并重启会话，否则关闭主窗口后软件仍在后台运行却无法点击切节点。
- <strong>非 Root 桌面用户开启 TUN 的授权机制</strong>：Linux 桌面图形客户端在切换“TUN 模式”时，通常通过内置服务（Service Mode）或 `pkexec` 向 `mihomo` / `sing-box` 二进制授予 `CAP_NET_ADMIN` 权限。若首次点击 TUN 开关失败，请进入软件设置页先安装其“系统服务（Service Mode）”，而不要用 `sudo` 直接启动整个桌面 GUI 进程（用 `sudo` 跑 Electron/WebKit 会导致环境变量污染与配置文件归属权混乱）。

---

## 三、无头服务器（Headless Server）部署：`mihomo` / `sing-box CLI`、`v2rayA` 与 `systemd` 托管

在没有显示器与桌面环境（GNOME/KDE）的 Ubuntu Server、Debian VPS、家庭 NAS 或 PVE 虚拟机上，绝不应为了代理而强行安装数百 MB 的桌面环境。工程上存在两条清晰、低占用的纯服务端路线：

### 路线 A：原生 `sing-box` CLI 或 `mihomo` CLI + `systemd` 托管（性能与可控性最优）

1. <strong>二进制核验与目录规划</strong>
   从官方仓库 `SagerNet/sing-box`（或 `MetaCubeX/mihomo`）下载对应架构的 Release 压缩包与 `.sha256` 校验文件。验证哈希无误后，将可执行文件放入 `/usr/local/bin/`（权限 `0755`），配置文件放入独立目录 `/etc/sing-box/config.json` 或 `/etc/mihomo/config.yaml`，并把权限收紧为 `0640`（避免面板密码或订阅密钥对所有本地用户可读）。
2. <strong>最小权限 `systemd` 服务单元范式（拒绝裸跑全权 root）</strong>
   编写 `/etc/systemd/system/sing-box.service`（`mihomo` 逻辑完全相仿）时，关键工程准则在于<strong>使用 Linux Capabilities 替代完整 root 特权</strong>：

```ini
[Unit]
Description=sing-box service
Documentation=https://sing-box.sagernet.org
After=network.target nss-online.target

[Service]
User=sing-box
Group=sing-box
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_NET_RAW
NoNewPrivileges=true
ExecStart=/usr/local/bin/sing-box run -c /etc/sing-box/config.json
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=10s
LimitNOFILE=infinity

[Install]
WantedBy=multi-user.target
```

   上述配置中：`User=sing-box` 确保即使代理核心遭遇解析漏洞也无法随意读写宿主机 `/etc/shadow` 或用户主目录；而 `CAP_NET_ADMIN` 与 `CAP_NET_BIND_SERVICE` 精准赋予了创建 `tun` 虚拟网卡、操纵路由表以及按需绑定低端口的最小能力；`LimitNOFILE=infinity`（或足够高的文件描述符上限）则可避免在多线程编译或并发拉取 Git 仓库时触及 `too many open files` 报错。执行 `sudo systemctl daemon-reload && sudo systemctl enable --now sing-box` 后，通过 `journalctl -u sing-box -f` 即可实时跟踪握手与分流日志。
3. <strong>无头服务器的面板控台管理</strong>
   如果使用的是 `mihomo`（或开启了 Clash API 的 `sing-box`），强烈建议在配置文件中将 `external-controller` <strong>严格绑定在本地环回地址 `127.0.0.1:9090`</strong> 并设置强密码 `secret`，切勿直接监听 `0.0.0.0:9090` 暴露在局域网或公网，防止未授权第三方篡改代理规则或耗尽您的机场套餐流量。远程运维时，在自己电脑终端执行 `ssh -L 9090:127.0.0.1:9090 user@server-ip`，随后在本地浏览器安全访问面板（如 Metacubexd / Yacd）切换节点与测速。

### 路线 B：`v2rayA` Web 控制面板（适合嫌手写 JSON/YAML 繁琐的无头主机）

如果您不想在 Linux 服务器上手动维护几十行的 `sing-box JSON` 或写定时 `cron` 脚本更新机场订阅，[v2rayA](/clients/v2raya/)（AGPL-3.0，支持 `x64`、`arm64`、`mips`，底层驱动 `xray` 与 `mihomo`）提供了开箱即用的 Web 管理界面：
- 安装并启动 `v2raya.service` 后，默认管理界面位于 `2017` 端口（同样建议仅限局域网受控网段或经 SSH 隧道访问，并第一时间设定管理员账号密码）；
- 在 Web UI 中直接粘贴开放第三方订阅机场（如光速云、极连云、光年梯、小明 Cloud）的订阅地址，即可可视化更新节点、测延迟、开启透明代理（支持 `redirect`、`tproxy` 与基于 `nftables` / `iptables` 的分流规则）。

---

## 四、环境变量代理 vs L3 `TUN` 虚拟网卡：CLI、系统更新与 DNS 劫持边界

在 Linux 下部署完客户端后，新手最常问的问题是：“为什么浏览器能打开外网了，终端里的 `apt`、`git`、`pip`、`curl` 或者 AI 命令行工具却依然卡死超时？”

这背后的本质是 <strong>应用层代理宣告（Application-Level Proxy）</strong> 与 <strong>操作系统网络层接管（L3 TUN Interface）</strong> 的机制差异：

### 1. 环境变量代理（`HTTP_PROXY` / `HTTPS_PROXY` / `ALL_PROXY`）的精准边界

当代理核心在本地开启了混合入站端口（如 `127.0.0.1:7890` 同时承载 HTTP 与 SOCKS5）时，必须手动将环境变量导出给终端会话：

```bash
export http_proxy="http://127.0.0.1:7890"
export https_proxy="http://127.0.0.1:7890"
export all_proxy="socks5h://127.0.0.1:7890"
export HTTP_PROXY="$http_proxy"
export HTTPS_PROXY="$https_proxy"
export ALL_PROXY="$all_proxy"
export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
export NO_PROXY="$no_proxy"
```

使用环境变量时必须注意三个工程细节：
1. <strong>大小写双写</strong>：部分老旧 C/Python 工具只读取小写的 `http_proxy`，而某些 Go/Rust CLI 或容器工具优先读取大写的 `HTTP_PROXY`，双写可避免莫名其妙的失灵；
2. <strong>`socks5h://` 中的 `h` 字母不可省</strong>：`socks5://` 会在本地先解析域名再把 IP 交给代理，一旦本地 DNS 被污染就会直接连错地址；`socks5h://` 则强制把域名连同请求一起交给远程代理端解析（Remote DNS Resolution）；
3. <strong>`no_proxy` 保护内网与本地环回</strong>：若忘记设置 `no_proxy`，本机的 `curl http://127.0.0.1:...`、内网 GitLab、局域网 NAS 或 Kubernetes API 请求也会被硬塞给海外代理服务器，导致内网全断或触发风控；
4. <strong>`sudo` 会清空环境变量</strong>：运行 `sudo apt update` 或 `sudo pip install` 时，默认的 `sudoers` 安全策略（`env_reset`）会剥离普通用户的 `http_proxy`，此时需要改用 `sudo -E apt update` 保留环境，或干脆在 `/etc/apt/apt.conf.d/proxy.conf` 单独配置 `Acquire::http::Proxy`。

### 2. L3 `TUN` 虚拟网卡模式与 Linux DNS 环路排查

如果您希望终端里的 <strong>Codex CLI、Claude Code、Git SSH、Go/Cargo 构建以及所有不认环境变量的二进制程序</strong> 全部无缝自动走分流规则，就必须在 `mihomo` 或 `sing-box` 中开启 <strong>`TUN` 虚拟网卡模式</strong>（如创建名为 `utun` 或 `singbox_tun` 的虚拟三层接口，并接管默认路由或策略路由表）。

Linux 启用 TUN 后最常遇到两类故障与排查手段：
- <strong>故障一：与 `systemd-resolved` 的 `53` 端口冲突</strong>
  在 Ubuntu/Debian 桌面与较新服务器中，系统自带的 `systemd-resolved` 服务默认占用 `127.0.0.53:53`。当 `mihomo` / `sing-box` 配置尝试直接绑定 `0.0.0.0:53` 或 `127.0.0.1:53` 启动内置 Fake-IP DNS 时，若未做端口分离或策略劫持，日志会直接报 `bind: address already in use`。规范做法是让代理核心的 DNS 监听非特权高端口（例如 `127.0.0.1:1053` 或仅由 TUN 虚拟网卡截获发往 `53` 端口的 UDP/TCP DNS 报文），而不去强抢 `systemd-resolved` 的本地监听口。
- <strong>故障二：IPv6 泄露或直连优先导致的假断网</strong>
  许多机场线路对 IPv6 落地支持不完整，而现代 Linux 发行版如果接入了支持 IPv6 的家庭/校园宽带，系统可能优先发起 IPv6 连接并绕过仅配置了 IPv4 路由的代理规则。排障时可以通过 `ip -6 route` 与 `curl -4` / `curl -6` 验证，在 `sing-box` 或 `mihomo` 中按需关闭或正确接管 TUN 栈的 `inet6_address`（以及 `ipv6: false` 开关），防止目标网站检测到直连 IPv6 出口和代理 IPv4 出口不一致而触发风控拦截。

---

## 五、Docker 与宿主机代理隔离架构（彻底解决容器断网与流量串流）

在跑开发测试、爬虫容器或部署 AI Agent 沙盒的 Linux 主机上，“宿主机开了代理，Docker 容器怎么配合”是最核心的网络架构课题。如果处理不当，极易出现以下三种灾难现场：① Docker 拉镜像依然直连 Docker Hub 超时；② 宿主机开了 TUN 后，容器内部互相访问或访问外网全部卡死；③ 不该走外网的国内业务容器被宿主机全局代理劫持。

### 1. 明确隔离层级：Daemon 拉镜像 vs 容器运行时网络

1. <strong>仅让 Docker Daemon 在 `docker pull` / `docker build` 拉取镜像时走代理（不影响业务容器运行时）</strong>
   为 `systemd` 管理的 Docker 守护进程创建独立配置片段 `/etc/systemd/system/docker.service.d/http-proxy.conf`：

```ini
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7890"
Environment="HTTPS_PROXY=http://127.0.0.1:7890"
Environment="NO_PROXY=localhost,127.0.0.1,docker.mirrors.internal,172.16.0.0/12,192.168.0.0/16"
```

   重载生效（`sudo systemctl daemon-reload && sudo systemctl restart docker`）后，只有宿主机上的 `dockerd` 在下载镜像层时会通过 `127.0.0.1:7890` 走代理，而已经运行起来的容器内部默认并不携带这个环境变量，实现了“构建拉包”与“容器运行”的第一层隔离。
2. <strong>让特定容器按需使用宿主机代理（隔离于其他直连容器）</strong>
   切记：在默认的 Docker `bridge` 网络模式容器内部，`127.0.0.1` 指的是<strong>容器自己的回环网卡</strong>，而不是宿主机！如果您在容器里写 `HTTPS_PROXY=http://127.0.0.1:7890`，容器必定报错 `Connection refused`。正确的隔离对接方式有两种：
   - <strong>方案 2A（推荐）：网桥网关定向暴露 + `--add-host`</strong>
     不建议为了省事把代理端口直接设成 `allow-lan: true` 并暴露在 `0.0.0.0` 公网网卡上（这在公网 VPS 上等于开放免费跳板）。安全做法是只允许来自 Docker 网桥网段（例如 `172.17.0.0/16`）的入站连接访问宿主机代理端口（借助 `ufw` 或 `nftables` 限定 `iifname "docker0" tcp dport 7890 accept`），并在启动单个需要代理的容器时注入：`--add-host=host.docker.internal:host-gateway -e HTTPS_PROXY=http://host.docker.internal:7890`。其余未注入该变量的容器依然完全直连，互不干扰。
   - <strong>方案 2B：独立代理容器命名空间隔离（`--network container:proxy-box`）</strong>
     在多项目混跑的服务器上，可以用一个单独的轻量 `sing-box` / `mihomo` 容器作为专属网络出口网关，仅把需要出境的业务容器通过 `--network container:proxy-box` 挂载进该命名空间，宿主机自身与其他数据库/Web 容器完全不安装任何全局代理规则，彻底杜绝系统级路由污染。
3. <strong>宿主机开启 L3 `TUN` 模式时，为什么必须排除 `docker0` 与 `br-*` 网段？</strong>
   当宿主机开启全局 TUN 时，所有进入宿主机内核协议栈的流量默认都会被策略路由引向 `tun0` 虚拟网卡。如果代理配置文件的 `strict-route` 过于激进，就会把发往 `172.17.0.0/16`（`docker0`）或 Docker Compose 创建的 `172.18.0.0/16–172.31.0.0/16` 容器网段的返回包误送入 TUN 隧道，或者造成容器内流量反复进出环回死锁。因此在 `sing-box` 的 `tun` 入站配置中，务必通过 `route_exclude_address`（或在 `mihomo` 的 `tun.route-exclude-address` 中）显式把 `172.16.0.0/12`、`192.168.0.0/16` 与 `10.0.0.0/8` 排除在 TUN 路由接管之外，确保容器网桥通信始终由宿主机原生内核直通处理。

---

## 六、Linux 代理选端与排障实战 SOP

无论您是在 Ubuntu 笔记本上日常开发，还是在无头 Debian 服务器上部署自动化服务，按以下五步标准化排查流程都能快速定位 95% 以上的 Linux 代理故障：

1. <strong>第一步：确认机场兼容边界与账号节点健康度</strong>
   购买或接入新机场前，确认其允许第三方订阅（如光速云、极连云、光年梯、速界、小明 Cloud 等）；若用到 AI 服务（如 Codex CLI / Claude Code / Gemini），还须注意类似站内光速云 MiaoKo 实测揭示的规律——香港节点 OpenAI 往往仅限 `APP(HK)` 且新台 YouTube 可能存在送中(`CN`)，因此应在配置规则中把 AI 请求域名定向分流至新加坡或美国健康节点。
2. <strong>第二步：校验客户端来源、架构与包格式</strong>
   严格从上表列出的 GitHub 官方仓库下载 Release，执行 `uname -m` 核对 `x64`/`arm64`，桌面用 `.deb`/`.rpm`/`.AppImage`，无头用 `v2rayA` 或 `sing-box`/`mihomo` CLI + `systemd` 最小权限托管。
3. <strong>第三步：分层连通性排查（由内而外）</strong>
   - 先用 `ss -tulpn | grep 7890`（或实际端口）确认代理监听端口已正常启动且无冲突；
   - 再用 `curl -v --proxy http://127.0.0.1:7890 https://cp.cloudflare.com/generate_204` 验证代理入站到远端节点是否返回 `204`（排除环境变量缺失与程序自身问题）；
   - 若直接 `curl` 失败而带 `--proxy` 成功，说明是终端环境变量未导出或 TUN 路由接管未生效；
   - 若带 `--proxy` 也超时，请执行 `journalctl -u sing-box -n 50` 或检查客户端日志，排查本地系统时间偏差（TLS/VLESS/Shadowsocks 对时间误差极其敏感，确保 `timedatectl status` 已开启 NTP 同步）以及本地机场节点是否偶发故障。
4. <strong>第四步：TUN 与 Docker 网桥复检</strong>
   使用 `ip route get 1.1.1.1` 与 `ip route get 172.17.0.2` 两条命令对比路径：前者应指向您的 `tun` 虚拟网卡，后者必须清晰指向 `dev docker0` 直连网桥。
5. <strong>第五步：双线订阅容灾备份</strong>
   在 `Clash Verge Rev`、`v2rayA` 或 `sing-box` 配置中，建议主力月付订阅外额外准备一档低成本开放订阅备用流量包（如光速云 ¥147/247GB 或二猫云等支持标准格式的备线）。当主力线路遇到单地区波动或运维升级时，可在 10 秒内通过配置切换或规则组热备恢复工作流。

<FaqAccordion :items="[
  { q: 'Linux 桌面端下载 Clash Verge Rev、FlClash 或 v2rayN 时，DEB、RPM 与 AppImage 有什么区别？', a: 'Ubuntu 与 Debian 系发行版优先选择 .deb 包以便通过 apt 管理依赖并集成桌面图标；Fedora/RHEL 系选择 .rpm 包；Arch Linux 可用 pacman/AUR 或统一下载 .AppImage 跨发行版便携包。同时必须运行 uname -m 核实 CPU 架构：x86_64 对应下载 x64/amd64 包，aarch64 对应下载 arm64 包（常见于树莓派、ARM 云服务器或 Apple Silicon Linux 虚拟机）。' },
  { q: '没有图形界面的 Linux 无头服务器（Headless Server）怎么配置代理？', a: '无桌面环境无法直接运行基于 Electron/Tauri/Flutter 的 GUI 软件，最稳妥的两种工程路线是：第一，部署提供 Web 控制面板的 v2rayA（AGPL-3.0，支持 x64/arm64/mips，配合 SSH 端口转发安全管理订阅）；第二，直接运行原生 mihomo（MetaCubeX/mihomo）或 sing-box（SagerNet/sing-box）CLI 二进制文件并交由 systemd 托管后台运行。' },
  { q: '为什么在 Linux 桌面端打开了系统代理，终端里的 curl、git、apt 或 Codex CLI 还是超时？', a: '因为绝大多数 Linux 命令行工具、语言包管理器、AI CLI（如 Codex CLI / Claude Code）以及系统级服务默认不会自动读取 GNOME 或 KDE 桌面环境的图形系统代理配置。解决办法有两种：一是为当前终端会话导出 HTTP_PROXY、HTTPS_PROXY 与 NO_PROXY 环境变量；二是在 Clash Verge Rev、FlClash、mihomo 或 sing-box 中以最小必要网络能力（CAP_NET_ADMIN）启用 TUN 虚拟网卡，在操作系统 L3 网络层接管路由流量。' },
  { q: '使用 systemd 托管 mihomo 或 sing-box 时，一定要用完整 root 权限运行吗？', a: '不建议直接以无限制 root 长期运行。在 systemd 单元文件中，可以通过新建专用低权限系统用户（或启用 DynamicUser）配合 AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE 与 CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE，仅向进程授予创建 TUN 虚拟网卡及绑定低端口所需的能力，兼顾透明路由功能与系统最小权限隔离。' },
  { q: '宿主机开启了 TUN 虚拟网卡代理后，Docker 容器断网或出现回环死锁怎么解决？', a: '常见问题出在 TUN 的全局路由规则（如 auto-route 或 strict-route）错误拦截了 Docker 默认网桥（docker0 的 172.17.0.0/16 及自定义 br-* 网段）或容器内网回连数据包。工程处理上，一方面应在代理配置路由排除列表（route-exclude-address 或 bypass 网段）中显式放行 Docker 网桥与私有地址段；另一方面要严格区分“Docker Daemon 拉取镜像代理”（配置 /etc/systemd/system/docker.service.d/http-proxy.conf）与“容器运行时业务流量隔离”（使用独立网桥或仅按需向特定容器传入环境代理）。' },
  { q: '为什么飞猫云或隐形人等机场的账号无法导入 Linux 开源客户端？', a: '因为“支持什么加密协议”和“是否开放第三方订阅链接”是两个独立的政策维度。根据机场塔 data/brands.json 与 data/compatibility.json，飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃与全球云共 7 家明确仅限自研专属客户端（supportsThirdPartySub 为 false），快狸（#13）仅一次性订阅兼容第三方；而 Linux 开源客户端与无头服务全部依赖标准 Clash YAML、sing-box JSON 或 URI 订阅，因此 Linux 用户购买前务必选择光速云、极连云、光年梯、速界或小明 Cloud 等开放订阅品牌。' }
]" />
