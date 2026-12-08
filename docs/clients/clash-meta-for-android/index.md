---
title: Clash Meta for Android 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Clash Meta for Android
description: Clash Meta for Android 完整技术档案：支持 android 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Clash Meta for Android（CMFA）和早期的 Clash for Android（CFA）有什么区别？
    a: Clash for Android（CFA）调用已归档停更的原版 Clash 内核且自身早已停止更新，无法支持 VLESS、Hysteria 2 等现代协议。Clash Meta for Android（CMFA）由 MetaCubeX 官方团队维护，底层升级为活跃迭代的 Mihomo 内核，保留了原版操作习惯和标准 Clash YAML 订阅兼容性，是目前 Android 端最正统的替代品。
  - q: 下载 Clash Meta for Android 时，arm64-v8a、armeabi-v7a 和 universal 该选哪一个？
    a: 绝大多数近年发布的智能手机与平板均采用 64 位 ARM 处理器，应优先选择体积更小、性能更好的 arm64-v8a 安装包；仅十年前的老旧 32 位安卓手机或部分老款电视盒子需要选择 armeabi-v7a；如果确实无法确认设备 CPU 架构，可下载通吃各架构的 universal 通用包。
  - q: 手机锁屏一会后 Clash Meta for Android 就自动断开断网，是什么原因？
    a: 这通常是国产定制安卓系统（如 HyperOS/MIUI、ColorOS、HarmonyOS、OriginOS）的后台省电策略杀掉了 VPN 守护进程所致，而非机场节点故障。需在手机“应用设置 → 省电策略”中将其设为“无限制”，开启自启动权限，并在多任务后台卡片中下拉锁定。
  - q: 为什么开启 CMFA 后，国内银行、外卖或微信 App 变慢，甚至提示网络异常？
    a: 虽然配置文件中自带国内直连规则，但部分国内 App 会检测系统是否处于 VPN 通道内，或对 Fake-IP 回环地址敏感。建议在 CMFA“设置 → 网络 → 访问控制模式”中启用分应用代理（如仅允许特定海外 App 走代理，或把银行/国内常用 App 加入跳过列表）。
  - q: Google Play 或中文软件站搜到的 Clash 安卓端可以直接下载吗？
    a: 请务必提高警惕。Clash Meta for Android 的唯一官方开源发布地址为 GitHub 仓库 MetaCubeX/ClashMetaForAndroid（GPL-3.0 协议）。类似另一款安卓工具 NekoBox 就曾发生 Google Play 出现第三方控制同名假包的警示事件，因此安卓端切勿从搜索引擎竞价页或不明应用站下载 APK。
---

# Clash Meta for Android 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：MetaCubeX官方Android端Mihomo规则代理客户端，原样兼容标准Clash YAML订阅。官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在原版 Clash for Android（简称 CFA）停更并从 GitHub 归档下架后，由 Mihomo 内核研发团队 <strong>MetaCubeX</strong> 亲自维护的 <strong>Clash Meta for Android（简称 CMFA）</strong> 成为了 Android 移动端规则代理生态的正统继任者。它几乎原样沿用了安卓用户最熟悉的界面结构，同时把底层引擎升级为现代化的 <strong>Mihomo</strong> 内核，从而完整解锁了 `VLESS` 与 `Hysteria 2` 等新一代传输协议。为了帮助 Android 用户避开假冒 APK 陷阱并掌握分应用代理与保活调优，机场塔（[jichangt.homes](https://jichangt.homes)）结合 `data/clients.json` 与 `data/compatibility.json` 整理了以下深度技术百科。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Clash Meta for Android（CMFA） |
| <strong>支持操作系统</strong> | android |
| <strong>支持 CPU 架构</strong> | arm64-v8a, armeabi-v7a, universal |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/MetaCubeX/ClashMetaForAndroid" target="_blank" rel="nofollow noopener">https://github.com/MetaCubeX/ClashMetaForAndroid ↗</a> |

---

## 二、Android 架构定位与版本选型细节

在移动端代理软件中，CMFA 属于“内核团队官方出品”的代表，当前处于 <strong>活跃维护（active）</strong> 状态，采用 GPL-3.0 协议免费开源。相较于同样运行在 Android 上的 [FlClash](/clients/flclash/) 或 [Clash Mi](/clients/clash-mi/)，CMFA 保留了更贴近传统 Clash for Android 的原生 Android 视图逻辑（配置、覆写、日志、分应用列表一目了然），对于从老旧 CFA 迁移过来的用户几乎零学习成本；而相较于只支持 `V2Ray URI` / `Base64` 的 [v2rayNG](/clients/v2rayng/)，CMFA 的强项在于直接吃透机场下发的 <strong>Clash YAML</strong> 多策略组规则。

### 1. APK 架构包精准选择指南

访问 `github.com/MetaCubeX/ClashMetaForAndroid` 的 Releases 页面时，通常会看到多个后缀不同的 `.apk` 文件：

1. <strong>`arm64-v8a`（绝大多数现代手机首选）</strong>：适用于近年来发布的绝大部分骁龙、天玑、麒麟、Exynos 64 位芯片智能手机与安卓平板，安装包体积精简且原生指令集执行效率最佳。
2. <strong>`armeabi-v7a`（老旧 32 位硬件备用）</strong>：仅针对早期 32 位安卓手机或部分配置较低的旧款安卓电视盒子。
3. <strong>`universal`（全架构通用包）</strong>：同时打包了多种 CPU 指令集，体积较大，仅在不确定设备架构或给多台未知型号安卓设备批量分发时使用。

---

## 三、标准订阅导入与首次启动流程

在安装好正版 CMFA 后，按以下四步即可完成机场订阅接入与激活：

1. <strong>复制机场 Clash 订阅地址</strong>：登录支持第三方订阅的机场网站，点击“复制 Clash 订阅链接”（切勿误复制成仅用于 v2rayNG 的 Base64 链接）。如果手机浏览器可以直接唤起 `clash://` 协议，点击“一键导入”会自动跳转至 CMFA 的新建配置界面；否则手动复制 `https://...` URL 即可。
2. <strong>创建并拉取配置档案</strong>：打开 CMFA 主界面，点击“配置（Profile）” → 右上角 `+` 号 → 选择“从 URL 导入”。在“名称”栏填写可辨识的机场备注名，在“URL”栏粘贴订阅地址，建议在“自动更新（分钟）”中填入例如 `1440`（每 24 小时同步一次）或 `10080`（每周同步一次），最后点击右上角保存图标等待下载完成。
3. <strong>选中配置并启动 VPN 通道</strong>：在配置列表中点选刚刚保存好的档案（左侧出现圆点选中标识），返回首页点击顶部的“已停止（点击启动）”按钮。首次启用时 Android 系统会弹出“网络连接请求”确认框，点击“确定”授予系统 `VpnService` 虚拟通道权限。
4. <strong>节点测速与策略组切换</strong>：进入“代理（Proxy）”页面，点击右下角闪电测速按钮触发延迟探测。若发现某地节点虽然延迟数字很低但实际网页打不开或流媒体提示地区限制，请参考 [低延迟不代表高网速](/academy/low-latency-not-high-speed/)，手动切到对应地区的节点组。

---

## 四、Android 专属网络工程调优：`VpnService`、分应用代理与覆写

和桌面端需要纠结“系统代理”还是“TUN 虚拟网卡”不同，Android 操作系统本身没有桌面式的全局 HTTP 登记机制，因此 CMFA 从启动那一刻起就天然通过系统底层的 `VpnService` 创建虚拟网卡接口（逻辑上完全等价于桌面端的 TUN 模式，详见 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)）。

### 1. 善用“访问控制（分应用代理）”提升稳定性

进入 CMFA “设置 → 网络 → 访问控制模式（Access Control Mode）”，强烈建议不要长期放任“允许所有应用”，而是根据使用习惯选择下面两种策略之一：
- <strong>黑名单模式（绕过列表）</strong>：将手机银行、政务服务、本地网盘、外卖打车及国内主流社交影音软件勾选为绕过，让它们完全不经过本地虚拟网卡，既降低电量消耗又彻底规避国内金融类 App 对代理环境的安全提示。
- <strong>白名单模式（仅允许已选应用）</strong>：对于仅在特定浏览器（Chrome）、AI 客户端（ChatGPT / Claude / Gemini App）、Telegram 或 X/YouTube 中使用代理的用户，白名单模式最为干净省电，其他所有国内应用连虚拟通道都不会进。

### 2. DNS 与覆写（Override）精细化设置

在“设置 → 覆写（Override）”中，CMFA 支持在不改写机场远程文件的情况下，本地强制控制 Mihomo 核心的关键网络参数：
- <strong>启用核心 DNS 解析</strong>：在手机蜂窝移动网络（4G/5G）与家庭 Wi-Fi 频繁切换的场景下，运营商分配的默认 DNS 极易发生污染或缓存漂移。建议保持开启内置 DNS 劫持与 `Fake-IP` 模式，并保留完善的国内域名绕过规则，防止国内外流量分流错乱（延伸阅读：[DNS 配置与防泄漏指南](/academy/dns-configuration/)）。
- <strong>应对分地区流媒体与 AI 解锁需求</strong>：结合机场塔对光速云等品牌节点的实测记录，同一家机场不同地区节点的平台解锁能力并不完全一致（如香港部分节点可能无法访问 Gemini，或部分区域节点在 YouTube 出现送中提示）。通过覆写自定义规则或手动将 AI 策略组指向验证可用的新加坡/美国节点，可以显著减少 App 报错。

### 3. 国产安卓 ROM 后台保活四步必做项

Android 端最常见的“用着好用着突然全网断连”，八成源于系统省电机制强杀后台：
1. 在系统“电池与性能”设置中，将 Clash Meta for Android 设为 <strong>无限制</strong>；
2. 在“应用管理 → 自启动”中允许后台启动与关联唤醒；
3. 打开手机近期任务列表，下拉或长按 CMFA 卡片点击“锁定”；
4. 在 CMFA 设置中保持“常驻通知栏图标”，并在系统设置 → 网络 → VPN 中确认没有误开系统自带的“始终开启的 VPN”（若系统断网时强制阻断连接，有时反而影响切换 Wi-Fi 后的自动重连）。

---

## 五、品牌兼容性边界与常见报错排查

### 1. 哪些机场支持 CMFA？哪些无法使用？

根据机场塔 `data/compatibility.json` 建档档案，导入订阅前必须核实机场的客户端开放策略：

1. <strong>品牌资料记载支持第三方 Clash 订阅（共 13 家）</strong>：第 01 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。具体新协议兼容性以订阅实际下发格式为准。
2. <strong>仅限一次性订阅</strong>：第 13 <strong>快狸（kuaili）</strong> 明确注明 Clash 与 Shadowrocket <strong>仅限一次性订阅</strong>，周期套餐用户需改用其自研客户端。
3. <strong>仅限专属客户端，无法导入 CMFA</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong> 与 <strong>全球云</strong> 采用自研客户端登录即用，不提供第三方订阅链接。
4. <strong>政策未明（不可默认兼容）</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云，以及二猫云、无忧链接、一翻云和 4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点）目前均未明确第三方订阅政策。

### 2. 高频报错速查清单

- <strong>导入订阅报解析错误或提示无效配置文件</strong>：核查机场链接是否为 Clash YAML 格式（部分机场默认复制的是 Base64 V2Ray 链接，需在后台切换为 Clash 专用链接或开启订阅转换）；检查订阅地址末尾是否多出空格或中文换行符（参考 [订阅更新失败原因排查](/academy/subscription-failed/)）。
- <strong>能启动连接但所有节点均测速超时</strong>：核查手机系统时间是否设为“自动确定日期和时间”（本地时间偏差超过几十秒会导致 TLS/VMess 握手失败）；排查是否同时开着另一款加速软件（Android 系统一次只允许一个活跃 `VpnService` 实例）；切换蜂窝流量与 Wi-Fi 对比，排除校园网或公司内网端口阻断（参考 [节点超时系统排查](/academy/node-timeout/)）。
- <strong>旧版 CFA 覆盖安装失败</strong>：如果手机里曾安装过停更的老版 Clash for Android，由于包名与签名完全不同，请先关闭旧版并卸载清理，再重新安装 Clash Meta for Android。

---

## 六、供应链安全与防假包警示

Android 生态是仿冒客户端与病毒木马注入的重灾区。在机场塔客户安全核查记录中，曾专门针对安卓生态中的 <strong>NekoBox for Android</strong> 发出警示——官方项目明确警告切勿使用 Google Play 上已被第三方控制的同名假冒包。这一教训同样适用于 Clash Meta for Android：

1. <strong>唯一官方源</strong>：仅从 <a href="https://github.com/MetaCubeX/ClashMetaForAndroid" target="_blank" rel="nofollow noopener">https://github.com/MetaCubeX/ClashMetaForAndroid</a> 的 GitHub Releases 页面获取安装包。
2. <strong>拒绝第三方应用市场与网盘 APK</strong>：不要在百度搜索下载站、所谓“安卓破解盒子”或非官方频道下载同名应用，避免安装携带广告弹窗、剪贴板劫持或恶意权限请求的假包。

---

## 七、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: 'Clash Meta for Android（CMFA）和早期的 Clash for Android（CFA）有什么区别？', a: 'Clash for Android（CFA）调用已归档停更的原版 Clash 内核且自身早已停止更新，无法支持 VLESS、Hysteria 2 等现代协议。Clash Meta for Android（CMFA）由 MetaCubeX 官方团队维护，底层升级为活跃迭代的 Mihomo 内核，保留了原版操作习惯和标准 Clash YAML 订阅兼容性，是目前 Android 端最正统的替代品。' },
  { q: '下载 Clash Meta for Android 时，arm64-v8a、armeabi-v7a 和 universal 该选哪一个？', a: '绝大多数近年发布的智能手机与平板均采用 64 位 ARM 处理器，应优先选择体积更小、性能更好的 arm64-v8a 安装包；仅十年前的老旧 32 位安卓手机或部分老款电视盒子需要选择 armeabi-v7a；如果确实无法确认设备 CPU 架构，可下载通吃各架构的 universal 通用包。' },
  { q: '手机锁屏一会后 Clash Meta for Android 就自动断开断网，是什么原因？', a: '这通常是国产定制安卓系统（如 HyperOS/MIUI、ColorOS、HarmonyOS、OriginOS）的后台省电策略杀掉了 VPN 守护进程所致，而非机场节点故障。需在手机“应用设置 → 省电策略”中将其设为“无限制”，开启自启动权限，并在多任务后台卡片中下拉锁定。' },
  { q: '为什么开启 CMFA 后，国内银行、外卖或微信 App 变慢，甚至提示网络异常？', a: '虽然配置文件中自带国内直连规则，但部分国内 App 会检测系统是否处于 VPN 通道内，或对 Fake-IP 回环地址敏感。建议在 CMFA“设置 → 网络 → 访问控制模式”中启用分应用代理（如仅允许特定海外 App 走代理，或把银行/国内常用 App 加入跳过列表）。' },
  { q: 'Google Play 或中文软件站搜到的 Clash 安卓端可以直接下载吗？', a: '请务必提高警惕。Clash Meta for Android 的唯一官方开源发布地址为 GitHub 仓库 MetaCubeX/ClashMetaForAndroid（GPL-3.0 协议）。类似另一款安卓工具 NekoBox 就曾发生 Google Play 出现第三方控制同名假包的警示事件，因此安卓端切勿从搜索引擎竞价页或不明应用站下载 APK。' }
]" />
