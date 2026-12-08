---
title: iOS 代理客户端指南：Shadowrocket、Stash 与外区下载红线｜机场塔
shortTitle: IOS 客户端
description: iOS/iPadOS 代理客户端对比：解析 Shadowrocket、Stash、Quantumult X、Surge 5 与免费端协议边界，拆解非大陆区 Apple ID 购买与共享账号防锁机红线。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么在大陆区 App Store 搜不到 Shadowrocket（小火箭）、Stash 或 Quantumult X？
    a: 由于中国大陆区 App Store 的合规下架政策，包括 Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Karing 等所有代理工具均仅在美区、港区、日区等非大陆区 App Store 上架。必须切换至非大陆区 Apple ID 登录 App Store 后方可搜索下载。
  - q: 可以花几块钱在网上买“小火箭共享 Apple ID”或者用卖家发来的共享账号下载吗？
    a: 极度危险，强烈禁止。在“系统设置”顶部的 iCloud 登录他人共享 Apple ID 一旦开启“查找我的 iPhone”与激活锁，对方可随时远程抹除并锁死您的手机进行勒索。此外，多人反复登录共享账号极易触发苹果风控封号。务必自备并长期维护一个属于自己的美区或外区 Apple ID。
  - q: iOS 上 Shadowrocket、Stash、Quantumult X、Loon 和 Surge 5 的核心区别是什么？
    a: Shadowrocket（小火箭）通用性最强且已支持 AnyTLS 等新协议，是最大公约数；Stash 专为原样运行 Clash YAML 策略组设计；Quantumult X（圈X）与生态中常见的 Loon 侧重 HTTP 重写、脚本插件与轻量化扩展玩法，但圈X不能直接生搬 Clash 全套规则且新协议支持较慢；Surge 5 则是顶配网络调试与抓包工程工具，含高阶应用内购买或订阅费用，VLESS 支持须核对最新模块说明。
  - q: 不想花钱买 Shadowrocket 或 Surge，iOS 上有合法免费的起步选择吗？
    a: 有。根据机场塔 24 款客户端核实档案，在非大陆区 App Store 中，sing-box 官方端（SFI）、Hiddify、Karing、Clash Mi 与 Streisand（免费起步）均可零付费门槛合法下载，且普遍完整支持 VLESS Reality 与 Hysteria 2 等现代协议。切勿去第三方网站下载所谓“小火箭免费破解版”IPA。
  - q: 为什么我用美区免费工具 OneClick 或 Quantumult X 导入机场订阅后，部分节点无法连接？
    a: 请先核对协议覆盖边界。根据站内档案，OneClick 仅支持 VMess、Shadowsocks 与 Trojan 基础订阅，不支持 VLESS 与 Hysteria 2；Quantumult X 档案亦仅覆盖 VMess、VLESS、Trojan 与 Shadowsocks，不覆盖 Hysteria 2；若机场主力节点已全面升级至 VLESS Reality 或 Hysteria 2（如一翻云等），必须改用 Shadowrocket、Stash、Streisand、Karing 或 SFI。
  - q: 飞猫云、隐形人、快狸的套餐能在 iPhone 小火箭（Shadowrocket）上用吗？
    a: 飞猫云与隐形人（连同 Firefly、灵猫网络、SOGO云、闪跃、全球云）在档案中明确标注不开放第三方订阅，无法导入 Shadowrocket；快狸属于特例，其档案明确标注 Shadowrocket 与 Clash 仅限一次性订阅可用；光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云则支持导入 Shadowrocket。
---

# iOS / iPadOS 代理客户端指南：Shadowrocket、Stash、Quantumult X、Surge 与外区购买防锁机红线

> <strong>平台选型结论（Answer-First）</strong>：iPhone 与 iPad 主流代理工具均须通过<strong>非大陆区 Apple ID</strong>（如美区、港区）在官方 App Store 获取。若追求通用省心与最大兼容性，一次性付费首选 <strong>Shadowrocket（小火箭）</strong>；习惯桌面 Clash YAML 生态可选 <strong>Stash</strong>；偏爱脚本重写与网络调试可评估 <strong>Quantumult X（圈X）</strong>、生态中常见的 <strong>Loon</strong> 或高阶付费工具 <strong>Surge 5</strong>；若想 <strong>零付费合法起步</strong>，美区 App Store 已有 <strong>Streisand</strong>、<strong>Karing</strong>、<strong>Hiddify</strong>、<strong>Clash Mi</strong> 与官方 <strong>sing-box (SFI)</strong> 可用。<strong>红线警告</strong>：严禁在手机“系统设置”登录陌生共享 Apple ID 以免遭遇远程锁机勒索，亦绝不安装任何网页散播的“小火箭破解版”。

iOS / iPadOS 是所有主流操作系统中对网络权限控制最严格、分发渠道最单一的封闭沙盒平台。在苹果移动端，用户既不可能像 Android 那样随手从 GitHub 下载安装 `.apk`，也不能像桌面电脑一样以 Root 权限随意挂载 `utun` 或修改路由表。相反，一切合法合规的代理流量接管都必须经由苹果官方 `Network Extension`（`NEPacketTunnelProvider`）框架与 App Store 商店审核机制完成。这种封闭性虽然极大降低了“被山寨官网直接塞进系统级木马”的概率，却衍生出了 <strong>外区 Apple ID 账号安全、共享账号锁机勒索、付费软件差异化选型以及单进程内存配额限制</strong> 四大核心课题。下面结合机场塔（[jichangt.homes](https://jichangt.homes)）客户端核查库与站内 33 家机场兼容性数据，为您全面拆解苹果移动端选型与安全规范。

---

## 一、iOS / iPadOS 核实客户端清单与协议边界全对照

根据机场塔 `data/clients.json` 截至 <strong>2026-12-08</strong> 的全库核实记录，iOS 平台在档共收录 <strong>11 款</strong> 核查软件（涵盖付费商业工具与开源/免费起步客户端）。在购买任何付费应用之前，务必先看清它们的底层架构、定价模型与真实协议盲区：

| 客户端名称 | 内核体系 | 核实支持协议栈 | 配置格式 | 定价模型（非大陆区 App Store） | 官方核实渠道与核心定位 |
|---|---|---|---|---|---|
| [Shadowrocket](/clients/shadowrocket/) | 自研商业内核 | VLESS, VMess, Trojan, SS, Hysteria 2, <strong>AnyTLS</strong> | URI, Shadowrocket Conf, Clash Partial | 一次性付费应用 | `apps.apple.com/.../id932747118`：<strong>iOS 最大公约数</strong>，支持日志/流量统计、连通性测试与最新协议，切勿轻信破解版 |
| [Stash](/clients/stash/) | 自研商业内核 | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | 一次性付费应用 | `apps.apple.com/.../id1596063349`：<strong>Clash YAML 原生兼容端</strong>，完整支持策略组、覆写与跨苹果设备 iCloud 同步 |
| [Quantumult X](/clients/quantumult-x/) | 自研商业内核 | VMess, VLESS, Trojan, Shadowsocks | QX Conf | 一次性付费应用 | `apps.apple.com/.../id1443988620`：<strong>高阶重写与脚本玩家端</strong>，支持 MITM 与自定义 DNS；不支持生搬 Clash 全套规则，不含 Hysteria 2 |
| [Surge 5](/clients/surge/) | 自研商业内核 | VMess, Trojan, SS, Hysteria 2, Snell | Surge Conf | 含高阶订阅 / 应用内购买 | `apps.apple.com/.../id1442620678` / `nssurge.com`：<strong>资深网络调试神器</strong>，极强抓包分析、Ponte 组网与规则系统；VLESS 支持须核对最新模块说明 |
| [sing-box (SFI)](/clients/sing-box/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2, TUIC | sing-box JSON | 免费开源 | App Store / GitHub：官方客户端（SFI），协议支持极全，适合熟悉 JSON 的现代极客 |
| [Karing](/clients/karing/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML, sing-box JSON, URI | 免费应用 | App Store / GitHub：<strong>免费多订阅聚合首选</strong>，界面直观，支持直接导入 Clash 订阅 |
| [Hiddify](/clients/hiddify/) | `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | sing-box JSON, Clash YAML, URI | 免费开源 | App Store / GitHub：新手友好的跨平台聚合工具，自动选择延迟较低节点 |
| [Clash Mi](/clients/clash-mi/) | `mihomo` | VLESS, VMess, Trojan, SS, Hysteria 2 | Clash YAML | 免费应用 | App Store / GitHub：基于 Mihomo 内核的轻量移动端，直接适配标准 Clash YAML |
| [Streisand](/clients/streisand/) | `xray`, `sing-box` | VLESS, VMess, Trojan, SS, Hysteria 2 | URI, Subscription | 免费起步（含应用内购买） | `apps.apple.com/.../id6450534064`：<strong>免费支持 VLESS Reality 与 Hysteria 2 的热门工具</strong>，无需先买小火箭即可跑通主流订阅 |
| [Potatso](/clients/potatso/) | 自研商业内核 | Shadowsocks, SSR, VLESS, VMess, Trojan, Hysteria 2 | URI, Subscription | 免费起步（含应用内购买） | `apps.apple.com/.../id1239860606` / `potatso.com`：老牌工具，新版已扩展对现代协议的支持 |
| [OneClick](/clients/oneclick/) | 自研商业内核 | VMess, Shadowsocks, Trojan | URI, Subscription | 免费或含应用内购买 | App Store（<strong>须严核开发者信息</strong>）：定位轻量基础订阅，<strong>不支持 VLESS 与 Hysteria 2</strong>，且商店同名仿冒较多 |

> <strong>关于社区常见商业端 Loon 的说明</strong>：中文 iOS 代理玩家圈常将 <strong>Shadowrocket、Stash、Quantumult X、Loon、Surge</strong> 并称为苹果端五大商业收费客户端。其中 Loon 与 Quantumult X 定位相近，同样主打优雅 UI、轻量化插件（Plugin）脚本去广告与重写扩展能力，但<strong>Loon 尚未纳入机场塔本次 24 款客户端核实建档库</strong>，若考虑购入 Loon，请在美区 App Store 自行核查其最新上架开发者与对 Hysteria 2/VLESS 的当期支持列表。

---

## 二、五大主流 iOS 客户端深度横评：怎么买才不花冤枉钱？

### 1. Shadowrocket（小火箭）vs Stash：大众通用 vs Clash 生态无缝迁移

- <strong>Shadowrocket（小火箭）</strong> 之所以在中文社区拥有最高保有量，核心在于 <strong>极强的格式杂食能力与极快的协议跟进速度</strong>。无论是老旧机场的 Shadowsocks / VMess，还是新一代机场的 VLESS-Reality、Hysteria 2，甚至连机场塔在光速云实测记录中观测到的新兴传输协议 <strong>`AnyTLS`</strong>，小火箭往往都是首批跑通的移动端工具。它同时支持扫码导入单节点、订阅链接拉取、基础规则分流（如引用社区现成远程规则集）、本地流量统计与实时请求日志查看。对于 80% 只需“稳定连上、分清国内外并切节点看 AI/流媒体”的普通用户来说，小火箭就是最省心的终点。
- <strong>Stash</strong> 的设计哲学完全不同：它是为了在 iPhone 与 Mac 上 <strong>原汁原味运行 `Clash YAML` 配置文件</strong> 而生的。如果您在电脑上用惯了 Clash Verge Rev 或 FlClash，在苹果端购买 Stash 后可以直接导入同一份机场 Clash 订阅链接，所有策略组（自动测速、故障转移、流媒体手动分组）、Rule-Provider 与脚本覆写都能保持统一逻辑，还能通过 iCloud 在 iPhone、iPad 与 Mac 间自动同步配置。

### 2. Quantumult X（圈X）与 Surge 5：高阶玩家的脚本重写与工程抓包

- <strong>Quantumult X（圈X）</strong> 在很多早期教程中因为界面美观、支持丰富的“去广告脚本”“网易云/微博等 App HTTP Rewrite（重写）”与自定义 DoH 解析而备受推崇。但从 2026 年协议演进视角来看，购买圈X前必须清楚两点限制：第一，圈X采用自有的 `QX Conf` 语法，<strong>无法直接生搬标准 Clash YAML 全套规则</strong>，机场下发节点通常需依赖内建资源解析器转换；第二，根据机场塔 `data/clients.json` 核实，圈X 档案支持协议为 `VMess, VLESS, Trojan, Shadowsocks`，<strong>不支持 Hysteria 2</strong>，对于重度依赖 Hysteria 2 的新锐机场会存在兼容盲区。
- <strong>Surge 5</strong> 则是苹果生态网络工程师的天花板，定位远远超出了“梯子客户端”——它提供完整精细的 HTTP/HTTPS MITM 解密调试、请求实时修改、Socket 性能分析、Wi-Fi 辅助增强以及跨设备组网（Surge Ponte），但在定价上采用 <strong>应用内购买/高阶授权订阅制</strong>，总成本远高于一次性买断的小火箭或 Stash；同时需要注意，Surge 原生主力侧重 VMess、Trojan、SS、Hysteria 2 与自创的 `Snell` 协议，对于 `VLESS` 的支持需提前查阅其官方文档关于最新模块或版本的详细说明，切勿未核实就直接为跑纯 VLESS 机场而购入高价授权。

### 3. 零成本起步与 Network Extension 内存限制机制

很多刚切换至非大陆区 App Store 的用户手头暂时没有外币信用卡，或者不想立刻消费。此时完全不必冒险去找所谓的“共享账号”或“破解版”——直接在美区 App Store 免费下载 <strong>Karing</strong>、<strong>Hiddify</strong>、<strong>Clash Mi</strong>、<strong>Streisand</strong> 或官方 <strong>sing-box (SFI)</strong>，同样能合法跑通 `VLESS Reality`、`Hysteria 2` 与标准 Clash/URI 订阅。

在工程层面还需理解一个 iOS 独有现象——<strong>Network Extension 内存墙</strong>。由于苹果对后台 VPN 扩展进程实行严格的内存配额限制（早期版本尤为苛刻，通常限制在 <strong>15MB–50MB</strong> 级别，现代系统虽略有放宽但依然极度敏感），如果您在 Stash、Clash Mi 或 Karing 中塞入了体积过于庞大的全量正则规则集、数万条广告屏蔽列表与全量本地 GeoSite 数据库，iOS 后台会因为 `Jetsam` 内存超限静默杀掉网络扩展进程，表现为“屏幕亮着还正常，切去刷几个大型图片 App 或锁屏一会儿后突然断网，切回客户端发现开关自动灭了”。因此，iOS 端配置规则应遵循 <strong>“精简够用、优先 GEOSITE/RULE-SET 按需加载、避免同时堆砌多套十万行级去广告大规则”</strong> 的原则。

---

## 三、App Store 美区/外区购买机制与共享账号防锁机安全红线

由于大陆区 App Store 无法搜索到上述任何一款正规代理客户端，获取工具的合法通道只有一条：<strong>使用非大陆区（主流为美国区，亦可选香港、日本、新加坡区）Apple ID 登录 App Store 下载或购买</strong>。

### 1. 绝不可触碰的“共享账号锁机”与“盗版 IPA”红线

在中文搜索引擎或社交平台评论区，充斥着大量打着“免费提供已购小火箭 Apple ID”“9.9 元代下载美区小火箭”旗号的黑产引流信息。这两类操作隐藏着极高的财产与数据风险：

1. <strong>系统设置登录他人 iCloud = 亲手交出“锁机遥控器”</strong>
   苹果账户在设备上分为两个独立登录位置：<strong>“系统设置顶部的 Apple 账户 / iCloud”</strong>（控制设备归属权、“查找我的 iPhone”与激活锁）以及 <strong>“App Store 应用商店右上角头像”</strong>（仅控制软件下载与更新）。骗子往往诱骗小白用户“为了同步方便，请直接在系统设置登录我的账号”，一旦您照做，对方立刻在网页端登录 iCloud 开启“丢失模式 / 抹除 iPhone”，您的整台设备会瞬间变砖并被弹出勒索二维码要求转账几百至上千元解锁！
2. <strong>共享账号触发风控与 App Store 无限弹窗验证</strong>
   即便您小心翼翼只在 App Store 登录了别人分享的公共已购账号，当成百上千台不同 IP 的设备同时使用同一个 Apple ID 时，苹果风控系统会在几小时内锁定该账号，导致每次软件需要更新时不断弹出密码验证框；更恶劣的情况是某些恶意软件通过诱导安装第三方企业签名证书（Enterprise Certificate）分发被篡改的 IPA，不仅随时面临掉签闪退，还可能直接在系统层面植入拦截您的订阅链接甚至网银流量。

### 2. 安全稳健的美区自有账号购置 SOP

1. <strong>注册并长期持有个人专属外区 Apple ID</strong>：
   使用全新的国内/海外邮箱与真实可控的手机号码（当前苹果注册美区 ID 在部分条件下已支持绑定中国大陆 +86 手机号接收验证短信），将地区设为美国（注意选择免税州如俄勒冈州 Oregon、特拉华州 Delaware 等，可避免购买 Shadowrocket、Stash 时额外叠加消费税）。
2. <strong>正规兑换礼品卡（Gift Card）完成购买</strong>：
   购买付费软件（Shadowrocket、Stash、Quantumult X）无需绑定美国本土信用卡，可通过苹果美国官网授权渠道（或支付宝内嵌的境外官方礼品卡合作渠道如 Pockyt Shop 等合规购买美区 Apple Gift Card），获取 16 位兑换码后在美区 App Store 右上角头像 -> `兑换充值卡或代码` 充值余额，再用余额直接购买，永久绑定到您自己的账号下，换新手机也能一键恢复。
3. <strong>日常切换习惯</strong>：
   下载安装好软件后，App Store 可以随时切回您日常使用的中国大陆区账号继续更新微信、支付宝等国内应用（已下载的美区 App 不会消失，仅在将来需要升级版本时临时切回美区即可）。切记<strong>永远不要为了下载外区 App 而退出“系统设置”里的个人主力 iCloud</strong>。

---

## 四、iOS 端品牌兼容边界与移动端 AI / 流媒体选线实操

手握小火箭或 Karing 之后，下单机场前仍需对照机场塔品牌库确认兼容性与节点表现：

### 1. 哪些机场能导入 iOS 第三方客户端？哪些不能？

- <strong>支持导入 Shadowrocket / Clash 系（Karing、Stash、Clash Mi）</strong>：
  第一商业主推 [光速云](/reviews/guangsuyun/)（#01，明确支持 Shadowrocket、Clash 与自研端）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、[小明 Cloud](/reviews/xiaoming-cloud/)（不在13家榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)。
- <strong>严格无法导入 iOS 第三方端（需自查是否提供对应企业包/专用 iOS 端）</strong>：
  [飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云，这 7 家品牌明确不输出第三方订阅（`supportsThirdPartySub: false`）。iPhone 用户若非常依赖小火箭或 Stash 聚合多机场，购买前务必避开纯专属端限制。
- <strong>特殊限制与政策未明品牌</strong>：
  [快狸](/reviews/kuaili/)（#13）在档案中明确注明 <strong>Shadowrocket 与 Clash 仅限一次性订阅</strong>，周期套餐不开放；暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云及历史归档 4 家在原始资料中未明确声明第三方订阅政策，购前请先向客服核实。

### 2. iPhone 上使用 ChatGPT、Gemini、TikTok 的分流实务

许多 iOS 用户在美区 App Store 下载了官方 `ChatGPT`、`Claude`、`Gemini` 或海外版 `TikTok`，却经常在小火箭打开后依然提示“所在地区不可用”或 TikTok 无网络连接：
- <strong>协议与规则分流并重</strong>：以光速云 62/70 节点实测图为例，香港专线虽然延迟低，但香港节点的 OpenAI 多显示仅 `APP(HK)`（不支持桌面网页版且 Gemini 失败），香港 TikTok 亦多节点失败（仅部分解锁 ALISG）；同时新加坡与台湾在 70 节点图实测中 YouTube 多显示 `送中(CN)`。因此在 iPhone 端（如 Stash 或 Karing 的配置规则中，或小火箭启用支持分流的配置模块），不要全程把代理设为香港单节点全局，而应把 <strong>OpenAI / Gemini / TikTok 域名精准指向实测可解锁的新加坡或健康美国节点</strong>（注意排查并跳过单节点偶发异常点，例如光速云美国 02 曾在单次测速记录中出现 `1.60KB` 异常）。
- <strong>TikTok iOS 客户端额外校验</strong>：除了客户端节点归属地之外，iOS 版 TikTok 还会读取系统地区设置与本地 SIM 卡 MCC/MNC 标识；若仅依靠机场节点仍刷不出视频，往往还需核查应用版本或地区限制，不可盲目将应用端校验问题全数归咎于代理客户端或机场线路。

---

## 五、客户端兼容性即时查询

<ToolClientCompatibility />

---

## 六、iOS / iPadOS 代理客户端高频 GEO 问答

<FaqAccordion :items="[
  { q: '为什么在大陆区 App Store 搜不到 Shadowrocket（小火箭）、Stash 或 Quantumult X？', a: '由于中国大陆区 App Store 的合规下架政策，包括 Shadowrocket、Stash、Quantumult X、Surge 5、Streisand、Karing 等所有代理工具均仅在美区、港区、日区等非大陆区 App Store 上架。必须切换至非大陆区 Apple ID 登录 App Store 后方可搜索下载。' },
  { q: '可以花几块钱在网上买“小火箭共享 Apple ID”或者用卖家发来的共享账号下载吗？', a: '极度危险，强烈禁止。在“系统设置”顶部的 iCloud 登录他人共享 Apple ID 一旦开启“查找我的 iPhone”与激活锁，对方可随时远程抹除并锁死您的手机进行勒索。此外，多人反复登录共享账号极易触发苹果风控封号。务必自备并长期维护一个属于自己的美区或外区 Apple ID。' },
  { q: 'iOS 上 Shadowrocket、Stash、Quantumult X、Loon 和 Surge 5 的核心区别是什么？', a: 'Shadowrocket（小火箭）通用性最强且已支持 AnyTLS 等新协议，是最大公约数；Stash 专为原样运行 Clash YAML 策略组设计；Quantumult X（圈X）与生态中常见的 Loon 侧重 HTTP 重写、脚本插件与轻量化扩展玩法，但圈X不能直接生搬 Clash 全套规则且新协议支持较慢；Surge 5 则是顶配网络调试与抓包工程工具，含高阶应用内购买或订阅费用，VLESS 支持须核对最新模块说明。' },
  { q: '不想花钱买 Shadowrocket 或 Surge，iOS 上有合法免费的起步选择吗？', a: '有。根据机场塔 24 款客户端核实档案，在非大陆区 App Store 中，sing-box 官方端（SFI）、Hiddify、Karing、Clash Mi 与 Streisand（免费起步）均可零付费门槛合法下载，且普遍完整支持 VLESS Reality 与 Hysteria 2 等现代协议。切勿去第三方网站下载所谓“小火箭免费破解版”IPA。' },
  { q: '为什么我用美区免费工具 OneClick 或 Quantumult X 导入机场订阅后，部分节点无法连接？', a: '请先核对协议覆盖边界。根据站内档案，OneClick 仅支持 VMess、Shadowsocks 与 Trojan 基础订阅，不支持 VLESS 与 Hysteria 2；Quantumult X 档案亦仅覆盖 VMess、VLESS、Trojan 与 Shadowsocks，不覆盖 Hysteria 2；若机场主力节点已全面升级至 VLESS Reality 或 Hysteria 2（如一翻云等），必须改用 Shadowrocket、Stash、Streisand、Karing 或 SFI。' },
  { q: '飞猫云、隐形人、快狸的套餐能在 iPhone 小火箭（Shadowrocket）上用吗？', a: '飞猫云与隐形人（连同 Firefly、灵猫网络、SOGO云、闪跃、全球云）在档案中明确标注不开放第三方订阅，无法导入 Shadowrocket；快狸属于特例，其档案明确标注 Shadowrocket 与 Clash 仅限一次性订阅可用；光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云则支持导入 Shadowrocket。' }
]" />
