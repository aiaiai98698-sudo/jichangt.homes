---
title: Quantumult X 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Quantumult X
description: Quantumult X 完整技术档案：支持 ios, macos 平台、proprietary 内核、VMess, VLESS, Trojan, Shadowsocks 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么我把机场提供的 Clash YAML 订阅粘贴到 Quantumult X（圈X）里节点全部为空或报错？
    a: 根据机场塔安全与维护提示，Quantumult X 采用专属的 QX Conf 配置格式，不支持直接生搬 Clash 全套规则与策略组。如果目标机场未专门提供 Quantumult X 专属订阅输出，必须在圈X的服务器节点订阅设置中启用合规的资源解析器（Resource Parser）来把机场下发的节点转换为 QX 格式，或者在购买机场前优先确认其后台提供 QX 订阅接口。
  - q: Quantumult X 目前支持 Hysteria 2 或 AnyTLS 协议吗？如果机场主力节点是这些协议怎么办？
    a: 根据机场塔客户端技术档案核实，Quantumult X 当前登记支持的协议为 VMess、VLESS、Trojan 与 Shadowsocks，未覆盖 Hysteria 2，也不含 TUIC 或 AnyTLS。若您的机场节点大量部署了 Hysteria 2（例如部分注重新型 UDP 协议的品牌），导入圈X后这些节点将被过滤或无法连通，建议改用 Shadowrocket、Stash、Karing 或 SFI。
  - q: Quantumult X（圈X）最大的技术强项是什么？适合新手入手吗？
    a: 圈X的核心强项在于极其精细的本地分流策略体系、HTTP 请求/响应重写（Rewrite）、JavaScript 定时与脚本扩展以及高度自由的 [dns] 模块控制，极受喜欢折腾去广告、应用接口修改和精细化路由的苹果进阶玩家欢迎；但若您只是追求“买好机场、导入即连上、越省心越好”的普通新手，门槛更低、协议跟进更快的 Shadowrocket 或免费工具 Karing 往往更合适。
  - q: 开启圈X的 MITM（HTTPS 解密）和本地去广告脚本有什么安全注意事项？
    a: 启用 MITM 需要信任客户端在本地生成的自签名 CA 根证书，并在配置文件的 [mitm] hostname 列表中限定生效域名。安全红线是绝对只针对需要重写脚本的特定公开域名开启解密，严禁填写全局通配符解密网银、支付、邮箱或个人敏感业务流量，也不要随意导入来源不明的第三方黑盒远程脚本。
  - q: 圈X 可以在哪些渠道正版购买？哪些在档机场明确不能导入圈X？
    a: Quantumult X 仅在非大陆区 App Store（如美区、港区，商店 ID 为 id1443988620）作为付费应用正版上架，切勿使用系统设置登录共享 Apple ID 或下载第三方破解包。品牌兼容性上，飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只支持专属端，无法导入圈X；快狸常规套餐同样不支持；支持第三方订阅的品牌（如光速云、大佬云、极连云等）亦须核实是否提供非纯 Hysteria 2 协议节点及 QX 兼容订阅。
---

# Quantumult X 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：主打精细规则分流、HTTP 重写、脚本与自定义 DNS 的高级 iOS 代理工具。官方获取渠道为 <strong>App Store (非大陆区)</strong>（许可证/价格属性：<code>Proprietary</code> / <code>paid_app_store</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：在非大陆区 App Store 为付费应用，不支持直接生搬 Clash 全套规则。

在中文苹果代理工具的进阶圈层里，<strong>Quantumult X</strong>（常被简称为 <strong>圈X</strong> 或 <strong>QX</strong>）一直占据着极为独特的技术生态位。如果说 Shadowrocket 赢在通用杂食，Stash 赢在原生兼容桌面 Clash YAML 策略组，那么圈X真正令人着迷的则是它极其考究的本地网络控制架构——从细粒度多级策略分流（<code>[policy]</code>）、高度可编程的本地 DNS 引擎（<code>[dns]</code>），到让无数极客津津乐道的 HTTP 重写（<code>Rewrite</code>）、MITM 中间人解密与定时 JavaScript 任务调度，圈X 更像是一台装进 iPhone 的轻量级个人网络可编程网关。然而，站在 <strong>2026-12-08</strong> 的协议演进节点上看，选型圈X前必须把它的 <strong>格式门槛与协议覆盖盲区</strong> 彻底看清。以下结合机场塔（[jichangt.homes](https://jichangt.homes)）全库核实数据，为您提供完整的工程拆解。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Quantumult X（圈X / QX） |
| <strong>支持操作系统</strong> | ios, macos |
| <strong>支持 CPU 架构</strong> | arm64 |
| <strong>底层网络内核</strong> | proprietary |
| <strong>支持代理协议</strong> | VMess, VLESS, Trojan, Shadowsocks |
| <strong>配置与订阅格式</strong> | QX Conf |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://apps.apple.com/us/app/quantumult-x/id1443988620" target="_blank" rel="nofollow noopener">https://apps.apple.com/us/app/quantumult-x/id1443988620 ↗</a> |

对照标准档案，这里有两点硬边界必须用红笔标出：
1. <strong>专有配置格式（<code>QX Conf</code>）</strong>：圈X 既不能直接运行 `sing-box JSON`，也不能直接生搬一套 `Clash YAML` 配置文件。一切配置均由 <code>.conf</code> 文本分段（如 <code>[general]</code>、<code>[dns]</code>、<code>[policy]</code>、<code>[server_remote]</code>、<code>[filter_remote]</code>、<code>[rewrite_remote]</code>、<code>[mitm]</code>）驱动。
2. <strong>协议覆盖范围边界</strong>：当前档案核实圈X支持的代理协议为 <code>VMess, VLESS, Trojan, Shadowsocks</code>，<strong>未覆盖近年来迅速普及的 <code>Hysteria 2</code>，亦不包含 <code>TUIC</code> 与 <code>AnyTLS</code></strong>。这意味着如果一家新锐机场只下发 Hysteria 2 节点，或者您想第一时间尝鲜 AnyTLS 等新兴传输协议，圈X 并不能满足需求。

---

## 二、核心模块架构深度拆解：圈X 为什么与众不同？

在决定是否投入时间驾驭圈X之前，先看懂它四大核心模块协同运作的工程逻辑：

1. <strong>`[server_remote]` 与资源解析器（Resource Parser）</strong>：在圈X 中添加机场节点订阅（“节点 -> 节点资源”），若机场面板明确提供了适配 Quantumult X 的订阅链接，粘贴导入即可直接解析出全部 <code>VMess / VLESS / Trojan / Shadowsocks</code> 节点；但如果机场只输出通用订阅或部分其他格式，往往需要在“其他设置 -> 资源解析器”里配置可信转换脚本 URL 协助把机场节点译为 QX 节点行。需要注意：即便使用了资源解析器，也应尽量让它仅负责“提取节点”，而把分流策略与规则框架掌握在自己可控的 <code>QX Conf</code> 中。
2. <strong>`[policy]` 与 `[filter_remote]` 策略分流树</strong>：圈X 支持极其灵活的策略组模型，包括 <code>static</code>（手动切换指定）、<code>available</code>（故障可用性切换）、<code>round-robin</code>（轮询）以及 <code>url-latency-benchmark</code>（按 URL 真实访问延迟自动测速优选）。在具体用法上，用户可以把日常外网分流组设为自动测速，同时把 <code>OpenAI / Gemini</code> 与 <code>TikTok</code> 等对应规则集（<code>filter_remote</code>）单独绑定给一个独立的 `static` 手动组，专门固定指向实测确认可稳定解锁的新加坡或健康美国节点，有效避开“香港延迟最低但 AI 仅支持 APP 或无法解锁、且部分地区节点偶发送中”的典型坑点。
3. <strong>`[dns]` 精细化域名解析控制</strong>：圈X 允许用户在配置文件的 `[dns]` 段落精细指定本地直连 DNS（<code>server=223.5.5.5</code> 或加密 DoH）、特定域名的专属解析策略（如指定公司内网域名走特定内网 DNS），以及开启或调整相关防泄露策略。正确配置后，国内常用软件直连瞬间解析至就近 CDN，海外目标域名则走隧道侧无污染解析，彻底避免域名劫持和卡顿，具体底层原理见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
4. <strong>`[rewrite_remote]` 与 `[mitm]`（HTTP 重写与脚本扩展）</strong>：这正是无数发烧友对圈X情有独钟的杀手级特性——通过配置规则对特定 HTTP/HTTPS 请求头、响应正文进行本地拦截改写或执行 JavaScript 脚本（常用于网页样式净化、应用端去开屏广告、接口响应微调或定时签到任务）。不过务必牢记：开启重写前必须在系统中安装并信任圈X本地生成的 CA 证书，且 <strong><code>[mitm] hostname</code> 列表中只能精确列明需要重写脚本的具体域名，绝不能填写全局通配符解密所有银行、支付与隐私通信流量</strong>。

---

## 三、正版购置渠道与防锁机 / 假包安全红线

与 Shadowrocket、Stash 一样，Quantumult X 在中国大陆区 App Store 处于下架状态，唯一合法获取渠道是在<strong>美区、港区、日区等非大陆区官方 App Store</strong> 搜索付费购买正版（官方商店 ID 为 <code>id1443988620</code>，支持 iPhone、iPad 以及 Apple Silicon Mac 兼容运行）。请严守以下安全底线：
- <strong>绝不在“系统设置”顶部的 iCloud 登录共享 Apple ID</strong>：通过社交平台或电商渠道购买/借用他人的“共享已购账号”并直接在“系统设置”顶部登录 iCloud，等于亲手将设备的“查找我的 iPhone”与激活锁权限拱手让人，随时面临远程锁死设备与勒索转账的风险。务必自备注册并长期持有的个人专属外区 Apple ID，通过正规官方授权通道购买礼品卡兑换充值购买。
- <strong>绝不轻信任何第三方破解版或内置脚本整合包</strong>：不仅存在企业签名随时掉签闪退问题，在代理客户端中导入或运行来历不明的整合配置文件与加密脚本，更可能导致外部恶意代码借 MITM 权限窃取您的 Cookie、订阅地址与账号凭据。如果您暂时不希望花费费用购置软件，美区 App Store 已有官方免费开源的 [Karing](/clients/karing/)、[Hiddify](/clients/hiddify/) 与 [sing-box (SFI)](/clients/sing-box/) 可供合法起步，更多对比参见 [iOS 客户端全面选型指南](/clients/ios/)。

---

## 四、常见报错排查与 iOS 内存限制调校

1. <strong>导入机场订阅后节点列表为空，或只显示了一半节点</strong>：这是圈X新手最常遇到的两类报错。第一，先核实您复制的是否为 QX 兼容订阅链接，或是否遗漏开启资源解析器（以及确认机场面板没有拦截 QX 的 User-Agent，参考 [订阅更新失败原因](/academy/subscription-failed/)）；第二，核查目标机场节点协议构成——若机场节点中掺杂了大量 <code>Hysteria 2</code> 或 <code>AnyTLS</code> 节点，由于圈X档案支持列表仅包含 <code>VMess, VLESS, Trojan, Shadowsocks</code>，这些不支持的新协议节点会被自动跳过或无法建连。
2. <strong>提示节点全量连接超时或无法握手</strong>：先检查手机系统时间是否准确，再切入圈X的测速页面使用 URL 连通性测试排查是单节点失效还是全网阻断；同时留意系统是否开启了冲突的 DNS 描述文件或其他代理插件。全面排查步骤可对照 [节点超时系统排查](/academy/node-timeout/)。
3. <strong>开启大量远程去广告重写规则后锁屏断网</strong>：苹果对 iOS 后台 <code>Network Extension</code> 内存实施严格配额管理。当您在圈X中挂载过多臃肿的远程去广告规则（动辄数万行）、开启大范围 MITM 域名解密以及频繁触发重型脚本时，后台内存极易超标被系统 <code>Jetsam</code> 强行终止。保持规则与重写脚本“精简够用、按需挂载”，是保障圈X长期后台稳态运行的关键。

---

## 五、机场品牌兼容边界与站内核实提示

在结合机场塔 `data/compatibility.json` 与 `data/brands.json` 挑选适配 Quantumult X 的机场服务时，务必比常规客户端多核实一层 <strong>“协议是否落在圈X支持范围内”</strong> 与 <strong>“是否提供 QX/通用解析订阅”</strong>：
- <strong>支持第三方订阅的在档品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均记载开放第三方订阅。其中主要基于 `VLESS`、`Trojan`、`Shadowsocks` 或 `VMess` 的订阅线路（且提供对应订阅格式或可经解析转换）可顺利导入圈X；但若遇到明确包含 `Hysteria 2` 为主力的机场（例如 [一翻云](/reviews/yifanyun/) 档案记载包含 `Hysteria 2` 与 `VLESS-Reality`、`Shadowsocks`），或遇到需新协议支持的节点线，请提前核对实际可用节点比例。
- <strong>严禁购买的仅专属端与受限品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云这 7 家品牌明确仅提供专属客户端登录即用，不提供任何第三方订阅输出，完全无法导入圈X；[快狸](/reviews/kuaili/)（#13）仅限一次性订阅开放第三方导出，常规周期套餐无法接入。使用下方工具可即时检索各品牌、系统与协议的匹配状态：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '为什么我把机场提供的 Clash YAML 订阅粘贴到 Quantumult X（圈X）里节点全部为空或报错？', a: '根据机场塔安全与维护提示，Quantumult X 采用专属的 QX Conf 配置格式，不支持直接生搬 Clash 全套规则与策略组。如果目标机场未专门提供 Quantumult X 专属订阅输出，必须在圈X的服务器节点订阅设置中启用合规的资源解析器（Resource Parser）来把机场下发的节点转换为 QX 格式，或者在购买机场前优先确认其后台提供 QX 订阅接口。' },
  { q: 'Quantumult X 目前支持 Hysteria 2 或 AnyTLS 协议吗？如果机场主力节点是这些协议怎么办？', a: '根据机场塔客户端技术档案核实，Quantumult X 当前登记支持的协议为 VMess、VLESS、Trojan 与 Shadowsocks，未覆盖 Hysteria 2，也不含 TUIC 或 AnyTLS。若您的机场节点大量部署了 Hysteria 2（例如部分注重新型 UDP 协议的品牌），导入圈X后这些节点将被过滤或无法连通，建议改用 Shadowrocket、Stash、Karing 或 SFI。' },
  { q: 'Quantumult X（圈X）最大的技术强项是什么？适合新手入手吗？', a: '圈X的核心强项在于极其精细的本地分流策略体系、HTTP 请求/响应重写（Rewrite）、JavaScript 定时与脚本扩展以及高度自由的 [dns] 模块控制，极受喜欢折腾去广告、应用接口修改和精细化路由的苹果进阶玩家欢迎；但若您只是追求“买好机场、导入即连上、越省心越好”的普通新手，门槛更低、协议跟进更快的 Shadowrocket 或免费工具 Karing 往往更合适。' },
  { q: '开启圈X的 MITM（HTTPS 解密）和本地去广告脚本有什么安全注意事项？', a: '启用 MITM 需要信任客户端在本地生成的自签名 CA 根证书，并在配置文件的 [mitm] hostname 列表中限定生效域名。安全红线是绝对只针对需要重写脚本的特定公开域名开启解密，严禁填写全局通配符解密网银、支付、邮箱或个人敏感业务流量，也不要随意导入来源不明的第三方黑盒远程脚本。' },
  { q: '圈X 可以在哪些渠道正版购买？哪些在档机场明确不能导入圈X？', a: 'Quantumult X 仅在非大陆区 App Store（如美区、港区，商店 ID 为 id1443988620）作为付费应用正版上架，切勿使用系统设置登录共享 Apple ID 或下载第三方破解包。品牌兼容性上，飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只支持专属端，无法导入圈X；快狸常规套餐同样不支持；支持第三方订阅的品牌（如光速云、大佬云、极连云等）亦须核实是否提供非纯 Hysteria 2 协议节点及 QX 兼容订阅。' }
]" />
