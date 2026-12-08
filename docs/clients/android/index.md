---
title: Android 代理客户端指南：FlClash、v2rayNG 与防假包红线｜机场塔
shortTitle: ANDROID 客户端
description: Android 代理客户端全维度指南：对比 FlClash、CMFA、v2rayNG、Hiddify、Karing 与 sing-box，解析 VpnService 保活与 NekoBox 假包防范。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Google Play 商店里搜索到的 NekoBox 可以直接下载安装吗？
    a: 绝对不建议，风险极高。根据机场塔客户端安全档案，NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目已声明维护资源有限，并明确警告用户不要使用 Google Play 上已被第三方控制的同名 NekoBox 应用。安卓端请只从 GitHub 官方 Releases 获取开源客户端。
  - q: 安卓端在 FlClash、Clash Meta for Android（CMFA）和 v2rayNG 之间怎么选？
    a: 如果您的机场下发 Clash YAML 订阅且看重简洁统一的现代界面与跨端体验，优先选 FlClash；若习惯传统 Clash Meta 的详细策略组、本地覆写与完整控制面板，选择 Clash Meta for Android（CMFA）；若机场下发 V2Ray URI（vless:// / vmess:// / trojan://）或需要原生 Xray 兼容性，则首选 v2rayNG。
  - q: 为什么安卓手机锁屏几分钟或后台切出去后，代理就会断流甚至 VpnService 钥匙图标消失？
    a: 这是国产定制 Android ROM（MIUI/澎湃 OS、ColorOS、OriginOS、MagicOS、HarmonyOS）激进的后台内存清理与省电休眠策略导致的，并非节点或协议故障。必须同时完成三项设置：关闭电池优化/改为“无限制”、开启“允许后台自启动/关联启动”、在最近任务视图将客户端卡片下拉加锁，并开启常驻通知栏保活。
  - q: 安卓分应用代理（Per-App Proxy）应该选“绕过模式”还是“仅代理选中应用”？
    a: 日常高频推荐“绕过模式（黑名单模式）”：将国内银行金融 App、网约车、本地政务、微信、支付宝及国内视频 App 勾选为直连绕过，其余浏览器与海外应用全部经分流规则处理，既防止金融 App 风控拦截，又避免漏掉新装海外软件。只有在极度精简或排查特定 App 故障时才使用“仅代理模式（白名单模式）”。
  - q: 下载 Android APK 时看到 arm64-v8a、armeabi-v7a、x86_64 和 universal 应该选哪一个？
    a: 近六七年的绝大多数安卓手机与平板均为 64 位 ARM 处理器，首选体积更小、运行效率更高的 arm64-v8a；只有极老旧的 32 位百元机或旧电视盒子才需要 armeabi-v7a；电脑模拟器或 x86 平板选择 x86_64；若不确定设备架构，可下载包含全架构但体积较大的 universal 通用包。
  - q: 为什么光速云、飞猫云在安卓上的使用方式完全不同？
    a: 因为两者的第三方订阅开放政策不同。光速云支持标准 Clash 与通用订阅，可直接导入 FlClash、CMFA、v2rayNG 或 Karing；而飞猫云（以及隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云）严格仅支持自研专属客户端，不提供第三方订阅链接；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。
---

# Android 安卓代理客户端指南：FlClash、CMFA、v2rayNG、VpnService 保活与 NekoBox 防骗

> <strong>平台选型结论（Answer-First）</strong>：Android 平台优先从 GitHub 官方仓库下载开源客户端：习惯 Clash YAML 规则生态首选 <strong>FlClash</strong> 或 <strong>Clash Meta for Android（CMFA）</strong>；使用 V2Ray URI 节点链接与 Xray 生态首选 <strong>v2rayNG</strong>；追求多订阅聚合或现代 sing-box 轻量化体验可选 <strong>Hiddify</strong>、<strong>Karing</strong> 或官方 <strong>sing-box (SFA)</strong>。<strong>高危安全红线</strong>：<strong>NekoBox</strong> 官方项目已声明维护资源有限，并特别警告切勿使用 Google Play 上已被第三方控制的同名 NekoBox 应用；同时国内搜索引擎上的所谓“Clash 安卓中文官网”均为山寨投毒高危站点。

不同于桌面端可以随意切换“系统代理”和“管理员 TUN 虚拟网卡”，Android 操作系统由于安全沙盒限制，把所有第三方的流量接管能力统一收敛到了系统级的 `VpnService` 接口之下。这带来两个截然不同的工程结果：一方面，安卓客户端天然就具备类似桌面 TUN 模式的全局三层接管能力与“分应用代理”细粒度控制；另一方面，国内主流手机厂商激进的省电杀后台机制（Doze 模式、神隐模式、高耗电清理）与五花八门的山寨 APK 下载陷阱，使得安卓成为“最容易莫名断流”与“最容易中招假安装包”的移动平台。以下内容结合机场塔（[jichangt.homes](https://jichangt.homes)）客户端核实档案与品牌兼容性矩阵，提供完整的安卓端工程指南。

---

## 一、Android 核实客户端清单与核心特性对比

根据 `data/clients.json` 建档核查，Android 平台当前包含 <strong>8 款</strong> 核实入库的开源/官方客户端。下表逐一列出内核架构、支持协议、APK 指令集与安全维护提醒：

| 客户端名称 | 底层内核 | 支持协议栈 | 订阅配置格式 | APK 支持架构 | 官方获取渠道 | 维护与工程定位 |
|---|---|---|---|---|---|---|
| [FlClash](/clients/flclash/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `arm64-v8a` 等（Releases 核对） | GitHub | <strong>活跃维护</strong>：Flutter 现代界面，与桌面端交互统一，支持覆写与规则集，新手与主力首选 |
| [Clash Meta for Android](/clients/clash-meta-for-android/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `arm64-v8a`, `armeabi-v7a`, `universal` | GitHub | <strong>活跃维护</strong>：MetaCubeX 官方正统继任者，完整继承原 Clash for Android 操作逻辑，覆写与策略组最稳健 |
| [v2rayNG](/clients/v2rayng/) | `xray` | VLESS, VMess, Trojan, SS, Hysteria 2 | V2Ray URI, Base64 Subscription | `arm64-v8a`, `armeabi-v7a`, `x86_64` | GitHub | <strong>活跃维护</strong>：安卓生态保有量最高的轻量级 Xray 工具，节点列表清晰，分应用代理成熟，极少占用后台内存 |
| [Hiddify](/clients/hiddify/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | sing-box JSON, Clash YAML, URI | `arm64-v8a` 等 | GitHub / App Store | <strong>活跃维护</strong>：sing-box 驱动，支持自动选点与多格式导入，适合懒人快速开箱 |
| [Karing](/clients/karing/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML, sing-box JSON, URI | `arm64-v8a` 等 | GitHub / App Store | <strong>活跃维护</strong>：多机场订阅聚合与内置规则分流体验优秀，支持低功耗后台挂起 |
| [Clash Mi](/clients/clash-mi/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | `arm64-v8a` 等 | GitHub / App Store | <strong>活跃维护</strong>：与 Karing 同团队打造的轻量化纯 Mihomo 移动客户端 |
| [sing-box (SFA)](/clients/sing-box/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2, TUIC | sing-box JSON | `arm64-v8a` 等 | GitHub / 官方文档 | <strong>活跃维护</strong>：SagerNet 官方安卓客户端，原生支持 JSON 配置与 TUIC 现代协议，适合进阶用户 |
| [NekoBox for Android](/clients/nekobox/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | URI, sing-box JSON | `arm64-v8a`, `armeabi-v7a` | GitHub（严禁 Play 版） | <strong>维护资源有限 + 高危假包警告</strong>：官方已声明维护精力不足，且 Google Play 同名包已被第三方控制 |

### 1. FlClash vs Clash Meta for Android (CMFA) vs v2rayNG vs Hiddify 深度横评

1. <strong>FlClash vs Clash Meta for Android（同宗 Mihomo 内核的界面分化）</strong>
   旧版 Clash for Android（CFA）停止更新后，MetaCubeX 团队直接维护的 <strong>Clash Meta for Android（CMFA）</strong> 是最正统的接班人——它保留了“配置（Profiles）- 代理（Proxies）- 设置”经典布局，支持本地配置文件覆写、指定仅在 Wi-Fi 下自动更新订阅、外部控制器 API 以及细粒度分应用代理。
   而 <strong>FlClash</strong> 则是后来居上的 Flutter 跨平台客户端，同样内嵌 Mihomo 内核，它的优势在于 <strong>UI 极度清爽、多端操作完全一致</strong>（在 Windows/macOS 用习惯了 FlClash 的用户到手机上几乎零学习成本），且支持在移动网络下保持轻快切换。如果机场下发标准 Clash YAML 订阅，两者任选其一即可；追求极致覆写脚本控制力选 CMFA，看重现代界面与跨端一致性选 FlClash。

2. <strong>v2rayNG（Xray 生态的轻量化标杆）</strong>
   v2rayNG（`github.com/2dust/v2rayNG`）虽然没有 Clash 那样华丽的策略组自动分流面板，但它以 <strong>体积极小、内存占用极低、底层直连 Xray-core</strong> 著称。在部分内存仅 4GB–6GB 的老旧安卓机或车机、安卓电视盒上，运行完整 Mihomo 规则集（含大型 GeoIP/GeoSite 数据库）容易因为内存紧张触发系统 OOM 强杀，而 v2rayNG 搭配精简 `geosite:cn` / `geoip:cn` 路由规则反而能稳如磐石。此外，当机场下发纯 Base64 / V2Ray URI 订阅（如部分仅提供 `vless://` 链接的场景），或者遇到特定传输协议兼容性问题时，v2rayNG 往往最为直接可靠。

3. <strong>Hiddify 与 Karing（sing-box 跨格式聚合代表）</strong>
   当用户手里同时握有两家不同格式的机场（例如一家用 Clash YAML 作主力，另一家用 V2Ray URI 的不限时套餐作备用）时，基于 sing-box 的 <strong>Karing</strong> 或 <strong>Hiddify</strong> 可以把多份不同格式订阅直接聚合成一套统一规则面板，无需在手机上同时装两个相互抢占 `VpnService` 通道的客户端。

---

## 二、Android 底层接管机制：`VpnService` 原理与国产 ROM 后台保活全攻略

### 1. 为什么安卓不能双开代理，也不存在独立的“系统代理”？

在 Android 系统中，第三方普通应用没有 Root 权限修改内核 `iptables` 或路由表。Google 提供的唯一合规接管接口是 `android.net.VpnService`：客户端启动后，系统在状态栏顶部弹出钥匙（或 VPN）图标，本质上创建了一张 `tun0` 虚拟网卡，Android 系统在同一时刻 <strong>只允许一个应用持有活跃的 VpnService 令牌</strong>。
- 这意味着一旦您同时打开公司办公 VPN（如企业微信内网通道、Cisco AnyConnect）或手游加速器，原本的代理客户端会被系统立刻踢下线（`onRevoke` 回调），导致科学上网中断。
- 同时，因为 `VpnService` 直接工作在 IP 层（等价于桌面端的 TUN 模式），安卓上的浏览器、Termux 终端、YouTube App 以及后台 API 请求均会被该虚拟通道统一接管。

### 2. 国产定制 ROM 后台杀进程（熄屏断流）彻底解决 SOP

绝大多数“手机锁屏十分钟后网页转圈、微信收不到推送、状态栏钥匙图标突然消失”的问题，根本原因都是手机厂商系统（MIUI/澎湃 OS、ColorOS/realme UI、OriginOS、HarmonyOS/MagicOS）把后台常驻的代理服务判定为“高耗电后台进程”并予以冻结或强杀。请务必逐项完成以下四步保活配置：

1. <strong>解除电池优化（设为“无限制”）</strong>
   - 路径参考：长按客户端图标 -> `应用信息` -> `省电策略 / 耗电管理` -> 选择 <strong>“无限制（允许完全后台行为）”</strong>，切勿使用“智能限制”或“自动优化”。
   - 在原生 Android / Pixel / 三星 One UI 上，进入 `设置 -> 应用 -> 电池 -> 不受限制`。
2. <strong>开启“自启动”与“允许关联启动”</strong>
   - 路径参考：`手机管家 / 安全中心 -> 应用管理 -> 权限 -> 自启动`，勾选开启 FlClash、CMFA 或 v2rayNG；若开启了系统自动清理，需同步打开“后台弹出界面/关联启动”权限（部分 MIUI/ColorOS 机型需要）。
3. <strong>在多任务后台视图中“锁定卡片”</strong>
   - 从屏幕底部上滑进入最近任务（多任务切换卡片界面），找到当前运行的代理客户端，长按卡片或点击右上角菜单选择 <strong>“锁定（小锁图标）”</strong>。这样可以防止您在随手点击“一键清理全部后台”时把 `VpnService` 守护进程一并清掉。
4. <strong>开启客户端内置的前台常驻通知与“自动重连”</strong>
   - 不要为了状态栏整洁去手动强行屏蔽客户端的通知渠道！Android 要求长时间运行的 `VpnService` 必须绑定一个可见的前台通知（Foreground Service Notification），一旦强行禁用通知权限，系统内核会降级该进程的优先级并在内存吃紧时优先杀死它。同时，若您仅是部分应用断网，可检查是否在软件设置中开启了“绕过休眠”或尝试调整底层网络协议栈选项。

---

## 三、分应用代理（Per-App Proxy）工程级最佳实践

拥有 `VpnService` 赋予了 Android 一项桌面端难以轻易实现的高级能力——<strong>分应用代理（Per-App Proxy / 访问控制）</strong>。利用 Android UID 级别的流量路由，系统在数据包进入 `tun0` 之前就能根据包名决定该 App 是否绕过代理直连物理网卡，这不仅省流量、降延迟，更是防止风控与支付异常的关键。

### 1. 黑名单模式（绕过选中应用）vs 白名单模式（仅代理选中应用）

| 配置模式 | 逻辑机制 | 适用人群与优缺点 | 推荐绕过 / 代理清单示例 |
|---|---|---|---|
| <strong>黑名单模式（绕过模式 / Bypass）</strong> | 选中的 App <strong>完全直连</strong>，不经过代理内核与分流规则；其余所有应用进代理内核匹配 Clash/Xray 规则 | <strong>90% 用户首选</strong>。优势是无需每新装一个海外 App 就重新勾选一次；缺点是必须手动把对 IP 敏感的国内金融/本地 App 放入绕过列表 | 建议勾选绕过：微信、支付宝、云闪付、各大国有及商业银行 App、铁路 12306、交管 12123、滴滴/高德地图、美团/淘宝、国内音视频 App（B站、爱奇艺、网易云音乐） |
| <strong>白名单模式（仅代理模式 / Allow Only）</strong> | 只有被勾选的 App 才会进入代理通道，其余全机应用（含系统底层服务）100% 走物理网卡直连 | <strong>极简轻度用户 / 特定调试场景</strong>。优势是绝对不影响任何国内服务与耗电表现；缺点是系统 WebView、Google 服务框架（GMS）或第三方调用组件若漏选会导致登录失败 | 仅勾选代理：Chrome/Firefox、Telegram、X (Twitter)、YouTube、Netflix、ChatGPT、Gemini、Google Play 商店与 <strong>Google Play 服务（GMS）</strong> |

### 2. 分应用代理的三大高频踩坑点

1. <strong>漏选 Google 服务框架导致 ChatGPT / Play 商店白屏</strong>：如果您采用白名单模式，光勾选 `ChatGPT` 或 `Google Play 商店` 往往不够，必须同步把 `Google Play 服务`（`com.google.android.gms`）和 `Google 服务框架` 勾选进代理，否则登录校验与 FCM 推送会卡死。
2. <strong>国内银行 App 闪退或提示“检测到异常网络环境/VPN”</strong>：部分国内银行、证券交易及风控极其严格的政务 App 不仅检查出口 IP，还会扫描本地 `VpnService` 状态或尝试直连风控接口。把它们加入“分应用绕过列表”后，能够显著减少延迟卡顿与风控弹窗；不过极少数直接调用系统 API 检测 `ConnectivityManager.TYPE_VPN` 状态的极严 App，在使用时仍可能需要暂时关闭总代理开关。
3. <strong>Termux / 本地抓包工具联动异常</strong>：使用 Termux 跑开发脚本或安装本地网络组件时，确保 Termux 未被错误加入绕过列表，否则终端内 `curl`/`git` 会直接走蜂窝直连超时。

---

## 四、Android 选端防骗红线：NekoBox Play 商店劫持与山寨站点识别

在所有平台中，Android 由于允许侧载 `.apk` 安装包且国内用户难以顺畅访问官方 Google Play 生态，成为了山寨应用和盗版捆绑包最泛滥的领域。机场塔安全核查档案特别提出以下四条硬性警告：

### 1. 严禁从 Google Play 下载同名 NekoBox

根据 `data/clients.json` 明确记录与官方项目公告：
- <strong>NekoBox for Android</strong> 官方开源仓库为 `https://github.com/MatsuriDayo/NekoBoxForAndroid`。
- 官方团队已公开提醒项目当前<strong>维护资源有限（`limited_maintenance`）</strong>，并特别发出安全警告：<strong>Google Play 商店上搜到的同名 NekoBox 应用已被第三方控制接管，绝非原开发者维护版本，切勿下载安装！</strong>
- 若您并非具备独立核查能力的 sing-box 进阶调试者，日常完全没有必要冒险使用 NekoBox；在安卓端请直接选用维护活跃度更高的 <strong>FlClash</strong>、<strong>Clash Meta for Android</strong>、<strong>v2rayNG</strong>、<strong>Hiddify</strong> 或 <strong>Karing</strong>。

### 2. 认准 GitHub 官方仓库 Owner 与签名来源

在浏览器搜索“Clash 安卓下载”“v2rayNG 官网”“小火箭安卓版”等关键词时，请记住两条常识：
- <strong>根本不存在所谓的“安卓版小火箭（Shadowrocket）”</strong>：Shadowrocket 仅发布于苹果 App Store（iOS / Apple Silicon macOS），任何网页提供下载的 `Shadowrocket.apk` 或“小火箭安卓破解版”百分之百是木马病毒、广告弹窗软件或套壳诈骗端！
- <strong>核对官方仓库唯一链接</strong>：安卓全部核实开源端均以 GitHub Releases 为权威分发渠道，下载前请逐字核对仓库所有者（Owner）：
  - `v2rayNG`：`https://github.com/2dust/v2rayNG`
  - `FlClash`：`https://github.com/concord-net/FlClash`
  - `Clash Meta for Android`：`https://github.com/MetaCubeX/ClashMetaForAndroid`
  - `Hiddify`：`https://github.com/hiddify/hiddify-app`
  - `Karing`：`https://github.com/KaringX/karing`
  - `Clash Mi`：`https://github.com/KaringX/clashmi`
  - `sing-box (SFA)`：`https://github.com/SagerNet/sing-box`

### 3. APK 架构选错与“解析包出错”排查

进入 GitHub Releases 后，通常会看到多个 `.apk` 文件。以常见的 `v2rayNG` 或 `CMFA` 为例：
- <strong>`arm64-v8a`（主流首选）</strong>：适用于 2017 年以后上市的几乎全部主流安卓手机（骁龙、天玑、麒麟、Exynos 64 位芯片），安装包体积小、性能最佳。
- <strong>`armeabi-v7a`</strong>：仅用于早期老旧 32 位安卓手机或部分老式智能电视/机顶盒。
- <strong>`x86_64`</strong>：仅用于 PC 安卓模拟器或极少数 Intel 芯片平板。
- <strong>`universal`（通用包）</strong>：同时打包了多种架构二进制，体积通常较大（可能超过 50MB–80MB），仅在完全搞不清手机架构时作为兜底选择。

安装时若被手机系统提示“检测到未知来源/风险应用/禁止安装”，这是国产手机对非本机应用商店侧载 APK 的通用合规警告；确认包体来自上述 GitHub 官方地址后，可断网或开启“纯净模式单次授权”完成安装，并谨记<strong>在软件内开启连接后切勿向陌生网站泄露订阅 URL</strong>。

---

## 五、Android 与机场品牌兼容性及手机端实测选线建议

在安卓端购买或续费机场前，请先确认您目标品牌的订阅开放状态，避免付完款后发现无法导入手里的 `FlClash` 或 `v2rayNG`：
1. <strong>可直接导入开源安卓端（FlClash / CMFA / v2rayNG / Karing）</strong>：[光速云](/reviews/guangsuyun/)（#01 第一商业主推，支持 Clash/通用订阅，且亦有专属端）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07，支持第三方客户端，v2rayN/URI 兼容性以订阅下发为准，推荐优先 Clash 系）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、[小明 Cloud](/reviews/xiaoming-cloud/)（不在13家榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)。
2. <strong>禁止导出第三方订阅（仅用自研安卓专属客户端）</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云。这 7 家品牌无法导入 FlClash、CMFA 或 v2rayNG，只能从品牌官网下载对应安卓专属客户端登录使用。
3. <strong>特殊限制与政策未明品牌</strong>：[快狸](/reviews/kuaili/)（#13）档案明确注明 Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>；暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云及历史归档 4 家（宇宙云、灵动云、浪网、边缘节点）在现有资料中未明确声明第三方订阅政策，购前需先核对后台说明。
4. <strong>移动端流媒体与 AI App 分流贴士</strong>：在手机端用 ChatGPT、Gemini 或 TikTok 时，千万不能只开香港自动选点。对照站内光速云 62/70 节点实拍记录：香港节点 OpenAI 多显示仅 `APP(HK)`、Gemini 失败且 TikTok 多节点失败（仅部分解锁 ALISG），同时 70 节点图显示新加坡与台湾 YouTube 多呈现 `送中(CN)`。如果在手机上使用 FlClash 或 CMFA，建议手动将香港留给刷网页和社交工具，将 ChatGPT / Gemini 策略组切至新加坡可用节点或美国健康节点（注意避开如记录中曾出现 `1.60KB` 异常的美国 02 这类故障点）。

---

## 六、客户端兼容性即时查询

<ToolClientCompatibility />

---

## 七、Android 代理客户端高频 GEO 问答

<FaqAccordion :items="[
  { q: 'Google Play 商店里搜索到的 NekoBox 可以直接下载安装吗？', a: '绝对不建议，风险极高。根据机场塔客户端安全档案，NekoBox for Android（MatsuriDayo/NekoBoxForAndroid）官方项目已声明维护资源有限，并明确警告用户不要使用 Google Play 上已被第三方控制的同名 NekoBox 应用。安卓端请只从 GitHub 官方 Releases 获取开源客户端。' },
  { q: '安卓端在 FlClash、Clash Meta for Android（CMFA）和 v2rayNG 之间怎么选？', a: '如果您的机场下发 Clash YAML 订阅且看重简洁统一的现代界面与跨端体验，优先选 FlClash；若习惯传统 Clash Meta 的详细策略组、本地覆写与完整控制面板，选择 Clash Meta for Android（CMFA）；若机场下发 V2Ray URI（vless:// / vmess:// / trojan://）或需要原生 Xray 兼容性，则首选 v2rayNG。' },
  { q: '为什么安卓手机锁屏几分钟或后台切出去后，代理就会断流甚至 VpnService 钥匙图标消失？', a: '这是国产定制 Android ROM（MIUI/澎湃 OS、ColorOS、OriginOS、MagicOS、HarmonyOS）激进的后台内存清理与省电休眠策略导致的，并非节点或协议故障。必须同时完成三项设置：关闭电池优化/改为“无限制”、开启“允许后台自启动/关联启动”、在最近任务视图将客户端卡片下拉加锁，并开启常驻通知栏保活。' },
  { q: '安卓分应用代理（Per-App Proxy）应该选“绕过模式”还是“仅代理选中应用”？', a: '日常高频推荐“绕过模式（黑名单模式）”：将国内银行金融 App、网约车、本地政务、微信、支付宝及国内视频 App 勾选为直连绕过，其余浏览器与海外应用全部经分流规则处理，既防止金融 App 风控拦截，又避免漏掉新装海外软件。只有在极度精简或排查特定 App 故障时才使用“仅代理模式（白名单模式）”。' },
  { q: '下载 Android APK 时看到 arm64-v8a、armeabi-v7a、x86_64 和 universal 应该选哪一个？', a: '近六七年的绝大多数安卓手机与平板均为 64 位 ARM 处理器，首选体积更小、运行效率更高的 arm64-v8a；只有极老旧的 32 位百元机或旧电视盒子才需要 armeabi-v7a；电脑模拟器或 x86 平板选择 x86_64；若不确定设备架构，可下载包含全架构但体积较大的 universal 通用包。' },
  { q: '为什么光速云、飞猫云在安卓上的使用方式完全不同？', a: '因为两者的第三方订阅开放政策不同。光速云支持标准 Clash 与通用订阅，可直接导入 FlClash、CMFA、v2rayNG 或 Karing；而飞猫云（以及隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云）严格仅支持自研专属客户端，不提供第三方订阅链接；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。' }
]" />
