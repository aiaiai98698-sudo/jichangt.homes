---
title: Shadowrocket 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Shadowrocket
description: Shadowrocket 完整技术档案：支持 ios, macos 平台、proprietary 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, AnyTLS 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么在国区 App Store 搜不到 Shadowrocket（小火箭）？可以买共享账号或免费破解版吗？
    a: 由于中国大陆区 App Store 的合规下架规定，Shadowrocket 仅在美区、港区、日区等非大陆区 App Store 上架销售。强烈禁止在系统设置顶部的 iCloud 登录他人提供的共享 Apple ID（存在被远程抹除锁机勒索的极高风险），也绝不可下载网页散播的所谓破解版或企业签名 IPA；安全做法是注册并长期维护属于自己的非大陆区 Apple ID，通过正规礼品卡充值购买正版。
  - q: Shadowrocket 可以直接导入机场的 Clash YAML 订阅吗？
    a: Shadowrocket 在机场塔技术档案中对 Clash 格式标注为 Clash Partial（部分兼容）。它能够识别部分基础节点列表，但并不能完整照搬桌面 Clash 或 Mihomo 的全部复杂策略组与覆写脚本。最佳做法是在机场面板复制专门面向 Shadowrocket 或通用的订阅链接，再搭配小火箭自有的 Shadowrocket Conf 分流配置使用。
  - q: 为什么很多机场新出的协议（比如 AnyTLS 或 Hysteria 2），小火箭往往是最先支持的？
    a: Shadowrocket 采用闭源商业自研内核且长期维持高频活跃迭代（active），开发者对上游新兴传输协议跟进极快。在机场塔全站建档的 24 款客户端中，Shadowrocket 是目前少数明确登记支持 AnyTLS 协议的工具之一，同时完整覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2。
  - q: 在 Shadowrocket 主页点击“连通性测试”全是超时或延迟很高，但选上节点却能上网，这是怎么回事？
    a: 这通常是因为默认测试方法选择了 ICMP Ping 或目标机场服务器禁用了 ICMP 回显。建议进入小火箭“设置 -> 延迟测试方法”，将其切换为 CONNECT（TCP 握手测速）或 URL 测速，这样测出来的数值才能真实反映代理端口的握手连通情况与可用性。
  - q: 哪些在档机场明确支持或不支持导入 Shadowrocket？
    a: 档案记载光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导入第三方订阅；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只提供专属客户端，无法导入小火箭；快狸则明确标注 Shadowrocket 仅限一次性订阅可用。
---

# Shadowrocket 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：iOS/iPadOS 平台使用最广泛的规则代理客户端，支持订阅导入、流量统计与请求日志查看。官方获取渠道为 <strong>App Store (非大陆区)</strong>（许可证/价格属性：<code>Proprietary</code> / <code>paid_app_store</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：美区等非大陆区 App Store 显示为付费应用，切勿轻信所谓官网破解版下载站。

在苹果生态的移动代理工具体系中，民间俗称“小火箭”的 <strong>Shadowrocket</strong> 几乎成为了 iPhone 与 iPad 用户的默认行业标准。相比专为 Clash 生态打造的 Stash 和偏重脚本重写的 Quantumult X，Shadowrocket 凭借对新老协议极强的“杂食兼容度”、直观的单页连通性调试界面、内置数据包流量统计与请求日志查看功能，稳居苹果端受众面最广的“最大公约数”。此外，伴随着 Apple Silicon（M 系列芯片）Mac 的普及，Shadowrocket 也能够直接在 macOS 桌面上通过苹果官方兼容层运行。依据机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核查资料，本文全面拆解 Shadowrocket 的协议优势、订阅与分流实务、DNS 及内存边界控制、排错技巧与外区购置安全红线。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Shadowrocket（小火箭） |
| <strong>支持操作系统</strong> | ios, macos |
| <strong>支持 CPU 架构</strong> | arm64 (iOS / Apple Silicon) |
| <strong>底层网络内核</strong> | proprietary |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, AnyTLS |
| <strong>配置与订阅格式</strong> | URI, Shadowrocket Conf, Clash Partial |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://apps.apple.com/us/app/shadowrocket/id932747118" target="_blank" rel="nofollow noopener">https://apps.apple.com/us/app/shadowrocket/id932747118 ↗</a> |

这份规格表里隐藏着两项决定性技术特征：第一，在全站核实建档的 24 款客户端中，Shadowrocket 不仅全面涵盖了 <code>VLESS</code>、<code>VMess</code>、<code>Trojan</code>、<code>Shadowsocks</code> 与 <code>Hysteria 2</code>，还率先明确支持新兴的 <strong><code>AnyTLS</code></strong> 协议（在站内光速云实测记录中便曾观测到该协议生态的落地）；第二，它在格式支持上属于 <code>URI</code>、<code>Shadowrocket Conf</code> 与 <code>Clash Partial</code>（仅部分兼容 Clash 语法），这意味着在使用机场 Clash 链接前必须分清适用边界。

---

## 二、非大陆区 App Store 获取规范与防锁机防盗版红线

由于大陆区 App Store 无法检索并下载任何代理工具，获取正版 Shadowrocket 的唯一合规途径是通过<strong>非大陆区 Apple ID</strong>（常见为美区、港区、日区或新加坡区）在官方 App Store 付费购买下载（应用商店唯一编号为 <code>id932747118</code>）。在此过程中，消费者必须严守以下三条不可逾越的安全红线：

1. <strong>绝不在“系统设置”顶部的 iCloud 登录陌生共享账号</strong>：网上流传着大量“低价购买共享小火箭 ID”“免费借号下载小火箭”的引流陷阱。一旦您听信引导在“系统设置 -> Apple 账户 / iCloud”登录他人账号，对方即可远程激活“查找我的 iPhone”并开启丢失模式直接锁死整台手机，进而实施高额勒索。苹果账号的正确用法是：系统设置里的个人主力 iCloud 永远保持不退出，仅使用个人自备注册的专属外区 Apple ID 在 <strong>App Store 右上角头像</strong> 处登录下载。
2. <strong>通过正规渠道购买礼品卡，拒绝黑卡代充</strong>：美区等外区 App Store 无需当地实体银行卡即可购买付费应用，您可以通过合规官方授权合作通道购买对应面额的外区 Apple Gift Card，在 App Store 兑换余额后直接买断，软件永久归属您个人名下。切勿购买来源不明的折价礼品卡（俗称“黑卡”），以免触发苹果风控导致整个外区账号被永久封停。
3. <strong>坚决远离“小火箭中文官网”与免费破解版 IPA</strong>：Shadowrocket 没有设立任何对外直接分发免费安装包的所谓中文官网下载站。任何搜索引擎广告里宣称“免外区账号一键安装小火箭”“小火箭免费永久破解版”的页面，本质上都是在分发被注入恶意代码的重签名 IPA 或诱导安装危险的企业级描述文件，轻则随时掉签闪退，重则直接将您的机场订阅链接与明文流量上传至第三方服务器。如果暂时不想消费，美区 App Store 同样有官方开源免费的 [Karing](/clients/karing/)、[Hiddify](/clients/hiddify/) 或 [sing-box (SFI)](/clients/sing-box/) 可以零门槛合规起步，详可对照 [iOS 客户端全面选型指南](/clients/ios/)。

---

## 三、订阅导入、全局路由模式与延迟测速调校

拿到正版小火箭后，正确的初始配置习惯能避免九成以上的新手困惑：

1. <strong>高效导入订阅与开启自动更新</strong>：复制机场官网提供的 Shadowrocket 专用或通用订阅链接，打开小火箭后往往会自动弹窗提示“检测到剪贴板订阅”，也可点击首页右上角 <code>+</code> 号 -> 类型选择 <code>Subscribe（订阅）</code> -> 粘贴 URL 并保存。随后强烈建议进入“设置 -> 订阅”，打开 <strong>“打开时更新”</strong> 以及按需开启“自动后台更新”，确保机场节点变更端口或新增落地 IP 时本地列表能及时同步（许多机场还在订阅响应头附带剩余流量与到期日期显示，小火箭会直接渲染在订阅标题下方）。若遭遇拉取超时或解析空列表，可顺着 [订阅更新失败原因](/academy/subscription-failed/) 逐项排查。
2. <strong>正确理解全局路由的四种模式</strong>：首页底部的“全局路由”是决定流量走向的核心总开关，包含 <code>配置（Config）</code>、<code>代理（Proxy）</code>、<code>直连（Direct）</code> 与 <code>场景（Scene）</code>：
   - <strong>日常务必保持在“配置（Config）”模式</strong>：在此模式下，小火箭会严格按照本地或远程导入的 <code>Shadowrocket Conf</code> 规则（如大陆 IP 与国内常见域名直连、海外与未命中规则的站点走代理），既保证国内微信、支付宝、网银与国内视频满速直连，又节省宝贵的跨境流量。
   - <strong>谨慎使用“代理（Proxy）”全局模式</strong>：仅在排查某海外网页是否因分流规则遗漏而无法访问时临时切换测试，长期开启会导致全部国内流量也去国外绕一圈，不仅慢且剧增流量消耗。
3. <strong>将“连通性测试”调整为真实握手测速</strong>：新装小火箭默认测速方式若设为 <code>ICMP</code>，在部分对 Ping 包限流或禁 Ping 的中转机场上容易显示超时或虚假低延迟。进入“设置 -> 延迟测试方法”，将其修改为 <strong><code>CONNECT</code>（TCP 握手延迟）</strong> 或 <strong><code>URL</code>（HTTP/HTTPS 实际请求延迟）</strong>，点击“连通性测试”才能剔除真正挂掉的失效点，筛选出响应正常的优质节点。
4. <strong>分流配置与 AI / 流媒体选线实务</strong>：切记遵循机场塔实测经验——不要看见香港节点延迟低就一路锁定香港。以站内光速云 62/70 节点实测记录为例，香港节点虽延迟占优，但 OpenAI 多数仅支持 `APP(HK)` 且 Gemini 失败，香港 TikTok 亦多节点不可用；同时新加坡与台湾部分节点在 YouTube 测试中曾出现 `送中(CN)`。因此，在配置进阶规则分流（或手动切换节点组）时，使用网页版 ChatGPT、Gemini 或 TikTok 应优先挑选实测可解锁的新加坡或健康美国节点（注意人工跳过偶发极低速异常点，例如光速云美国 02 曾在单次测速记录中出现 `1.60KB` 异常）。

---

## 四、DNS 防泄露、日志排错与 Network Extension 内存红线

Shadowrocket 之所以备受进阶用户与排错专家推崇，很大程度上归功于其极其透明的内置工具链：
- <strong>利用“日志（Logs）”定位单条连接失败根因</strong>：点击底部导航栏“数据 -> 日志”并开启连接日志记录后，每一条 App 发出的请求域名、命中了哪条 `RULE`、走了 `DIRECT` 还是哪个代理节点、以及 TLS 握手是否返回错误都会实时展现。当您发现某个海外应用突然卡在白屏转圈时，只需开着日志打开该应用，一眼就能看清究竟是某个关联 API 域名被误分进了 `DIRECT`，还是特定节点的 `DNS` 解析卡死。
- <strong>配置加密 DNS 抵御运营商劫持</strong>：在小火箭的“通用 -> DNS”或所选 <code>Conf</code> 配置文件的 <code>[General]</code> 段落中，建议启用合规的加密解析（如 DoH / DoT）配合本地直连分流，防止本地网络运营商对特定域名返回虚假本地 IP，详细原理解析见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
- <strong>尊重 iOS Network Extension 内存墙上限</strong>：苹果系统对后台 VPN 扩展进程（<code>NEPacketTunnelProvider</code>）设定了极其严苛的内存红线（通常仅为数十 MB 量级）。很多用户喜欢在网上四处找包含几十万条正则去广告列表的超级 <code>Conf</code> 配置文件并开启全局 HTTPS 解密（MITM），这在 iPhone 上极易导致扩展进程内存爆表而被系统 <code>Jetsam</code> 静默强杀，症状表现为“锁屏放口袋几分钟后突然断网，切回小火箭发现开关自动熄灭”。日常使用应选用精简稳定的分流规则配置，非必要不挂载过大的第三方广告屏蔽规则集，也不要随意开启全域名 MITM 解密。

---

## 五、常见报错排查与机场品牌兼容边界

1. <strong>导入后出现 `连接超时` 或部分节点报错</strong>：先核实手机系统时间是否为自动校准，再核查本地是否开启了企业 VPN、系统自带“专用代理”或其他冲突网络工具；如果全部节点同时断连，按照 [节点超时系统排查](/academy/node-timeout/) 与 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/) 定位本地网络及机场订阅状态。
2. <strong>使用 Clash 链接导入后缺失策略组或分流失效</strong>：由于 Shadowrocket 对 Clash 格式仅为 <code>Clash Partial</code> 兼容，不要强行用 Clash 专用复杂 YAML 当作唯一规则源；在机场后台复制专门的“Shadowrocket 订阅”或通用订阅，并在小火箭“配置”标签页下载一套可靠的精简分流规则（如内置或社区公开的精简白名单 Conf）即可完美解决。
3. <strong>在档机场兼容边界一览</strong>：
   - <strong>支持导入 Shadowrocket 的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01，明确记载支持 Shadowrocket、Clash 与自研端）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出订阅导入小火箭。
   - <strong>明确无法导入与特殊条件限制品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确采用专属客户端登录即用，不提供第三方订阅链接；[快狸](/reviews/kuaili/)（#13）档案明确注明 <strong>Shadowrocket 与 Clash 仅限一次性订阅可用</strong>，常规周期套餐不开放第三方导入；其余政策未明品牌（如暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云等）购前务必先咨询官方客服确认。下方兼容查询器可协助您交叉核对：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '为什么在国区 App Store 搜不到 Shadowrocket（小火箭）？可以买共享账号或免费破解版吗？', a: '由于中国大陆区 App Store 的合规下架规定，Shadowrocket 仅在美区、港区、日区等非大陆区 App Store 上架销售。强烈禁止在系统设置顶部的 iCloud 登录他人提供的共享 Apple ID（存在被远程抹除锁机勒索的极高风险），也绝不可下载网页散播的所谓破解版或企业签名 IPA；安全做法是注册并长期维护属于自己的非大陆区 Apple ID，通过正规礼品卡充值购买正版。' },
  { q: 'Shadowrocket 可以直接导入机场的 Clash YAML 订阅吗？', a: 'Shadowrocket 在机场塔技术档案中对 Clash 格式标注为 Clash Partial（部分兼容）。它能够识别部分基础节点列表，但并不能完整照搬桌面 Clash 或 Mihomo 的全部复杂策略组与覆写脚本。最佳做法是在机场面板复制专门面向 Shadowrocket 或通用的订阅链接，再搭配小火箭自有的 Shadowrocket Conf 分流配置使用。' },
  { q: '为什么很多机场新出的协议（比如 AnyTLS 或 Hysteria 2），小火箭往往是最先支持的？', a: 'Shadowrocket 采用闭源商业自研内核且长期维持高频活跃迭代（active），开发者对上游新兴传输协议跟进极快。在机场塔全站建档的 24 款客户端中，Shadowrocket 是目前少数明确登记支持 AnyTLS 协议的工具之一，同时完整覆盖 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2。' },
  { q: '在 Shadowrocket 主页点击“连通性测试”全是超时或延迟很高，但选上节点却能上网，这是怎么回事？', a: '这通常是因为默认测试方法选择了 ICMP Ping 或目标机场服务器禁用了 ICMP 回显。建议进入小火箭“设置 -> 延迟测试方法”，将其切换为 CONNECT（TCP 握手测速）或 URL 测速，这样测出来的数值才能真实反映代理端口的握手连通情况与可用性。' },
  { q: '哪些在档机场明确支持或不支持导入 Shadowrocket？', a: '档案记载光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导入第三方订阅；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只提供专属客户端，无法导入小火箭；快狸则明确标注 Shadowrocket 仅限一次性订阅可用。' }
]" />
