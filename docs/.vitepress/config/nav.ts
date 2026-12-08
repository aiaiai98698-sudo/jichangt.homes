export interface NavItem {
  label: string;
  link: string;
  key: string;
  floorTag?: string;
  description: string;
  groups: {
    heading: string;
    links: { label: string; link: string; tag?: string }[];
  }[];
}

export const primaryNav: NavItem[] = [
  {
    label: '机场推荐',
    link: '/recommend/',
    key: 'recommend',
    floorTag: 'F01',
    description: '综合机场选择、客观榜单与不同预算/使用场景指南',
    groups: [
      {
        heading: '核心榜单与决策',
        links: [
          { label: '综合机场推荐支柱', link: '/recommend/' },
          { label: '机场排行榜总览', link: '/recommend/ranking/' },
          { label: '稳定机场研究', link: '/recommend/stable/' },
          { label: '高性价比机场', link: '/recommend/value/' },
          { label: '低预算与便宜机场', link: '/recommend/budget/' }
        ]
      },
      {
        heading: '专线、客户端与场景',
        links: [
          { label: '专线机场指南', link: '/recommend/dedicated-line/' },
          { label: 'Clash 兼容机场', link: '/recommend/clash/' },
          { label: '新手机场入门', link: '/recommend/beginner/' },
          { label: '不限时与备用机场', link: '/recommend/one-time/' },
          { label: 'VPN 与机场区别', link: '/recommend/vpn-vs-airport/' }
        ]
      }
    ]
  },
  {
    label: '性能观测',
    link: '/observatory/',
    key: 'observatory',
    floorTag: 'F03',
    description: 'Signal Observatory 历史测速档案、三网差异与证据边界',
    groups: [
      {
        heading: '观测专题与时段',
        links: [
          { label: '性能观测中心首页', link: '/observatory/' },
          { label: '历史测速档案库', link: '/observatory/history/' },
          { label: '晚高峰性能研究', link: '/observatory/peak-hours/' },
          { label: '三网运营商差异', link: '/observatory/isp-research/' },
          { label: '光速云三源性能档案', link: '/observatory/guangsuyun/' }
        ]
      },
      {
        heading: '指标百科与可信度',
        links: [
          { label: '延迟与 RTT 比较', link: '/observatory/latency/' },
          { label: '网络抖动与丢包率', link: '/observatory/packet-loss/' },
          { label: '节点可用率定义', link: '/observatory/availability/' },
          { label: '测速可信度审视', link: '/observatory/credibility/' },
          { label: '事实与原始证据中心', link: '/evidence/' }
        ]
      }
    ]
  },
  {
    label: '线路研究',
    link: '/routes/',
    key: 'routes',
    floorTag: 'F04',
    description: 'IEPL、IPLC、BGP、中转直连、原生 IP 与五大核心节点地区',
    groups: [
      {
        heading: '线路架构与协议原理',
        links: [
          { label: '线路技术研究中心', link: '/routes/' },
          { label: 'IEPL 国际以太网专线', link: '/routes/iepl/' },
          { label: 'IPLC 国际专用专线', link: '/routes/iplc/' },
          { label: 'IEPL 与 IPLC 区别', link: '/routes/iepl-vs-iplc/' },
          { label: 'BGP 与中转直连对比', link: '/routes/relay-vs-direct/' }
        ]
      },
      {
        heading: '节点地区与 IP 属性',
        links: [
          { label: '香港节点研究', link: '/routes/hong-kong/' },
          { label: '日本与台湾节点', link: '/routes/japan/' },
          { label: '新加坡与美国节点', link: '/routes/singapore/' },
          { label: '原生 IP 与独享 IP', link: '/routes/native-ip/' },
          { label: '地区延迟物理边界', link: '/routes/region-latency/' }
        ]
      }
    ]
  },
  {
    label: '品牌档案',
    link: '/brands/',
    key: 'brands',
    floorTag: 'F01',
    description: '33 家机场品牌全库、万字深度评测、品牌横向比较与机场转达',
    groups: [
      {
        heading: '品牌库与核心评测',
        links: [
          { label: '全部 33 家品牌档案库', link: '/brands/' },
          { label: '深度评测索引中心', link: '/reviews/' },
          { label: '光速云万字旗舰深评', link: '/reviews/guangsuyun/' },
          { label: '极连云独立评测档案', link: '/reviews/jilianyun/' },
          { label: '品牌横向比较中心', link: '/compare/' }
        ]
      },
      {
        heading: '机场转达（商业介绍）',
        links: [
          { label: '机场转达总览（13 家）', link: '/offers/' },
          { label: '光速云商业介绍与套餐', link: '/offers/guangsuyun/' },
          { label: '暮光加速商业介绍', link: '/offers/twilight/' },
          { label: '飞猫云商业介绍', link: '/offers/flycat/' },
          { label: '光速云 vs 暮光加速', link: '/compare/guangsuyun-vs-twilight/' }
        ]
      }
    ]
  },
  {
    label: '套餐价格',
    link: '/pricing/',
    key: 'pricing',
    floorTag: 'F02',
    description: '月付、年付实付、折合月价、一次性流量包及消费计算工具',
    groups: [
      {
        heading: '价格排行榜与周期分类',
        links: [
          { label: '完整套餐价格总库', link: '/pricing/' },
          { label: '客观价格排行榜', link: '/pricing/ranking/' },
          { label: '月付机场套餐', link: '/pricing/monthly/' },
          { label: '年付实付套餐', link: '/pricing/yearly/' },
          { label: '不限时一次性流量包', link: '/pricing/one-time/' }
        ]
      },
      {
        heading: '专项定价与计算工具',
        links: [
          { label: '光速云七档完整价格', link: '/pricing/guangsuyun/' },
          { label: '单位流量成本解析', link: '/pricing/unit-cost/' },
          { label: '优惠码与折扣限制', link: '/pricing/coupons/' },
          { label: '历史价格变更台账', link: '/pricing/history/' },
          { label: '消费决策计算工具', link: '/tools/' }
        ]
      }
    ]
  },
  {
    label: '客户端',
    link: '/clients/',
    key: 'clients',
    floorTag: 'F04',
    description: '六大操作系统、24 款客户端官方渠道核实与协议兼容性',
    groups: [
      {
        heading: '六大操作系统入口',
        links: [
          { label: '客户端百科总览', link: '/clients/' },
          { label: 'Windows 电脑客户端', link: '/clients/windows/' },
          { label: 'macOS 苹果电脑客户端', link: '/clients/macos/' },
          { label: 'Android 安卓客户端', link: '/clients/android/' },
          { label: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
          { label: 'Linux 与 OpenWrt 软路由', link: '/clients/openwrt/' }
        ]
      },
      {
        heading: '热门客户端直达',
        links: [
          { label: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
          { label: 'v2rayN & v2rayNG', link: '/clients/v2rayn/' },
          { label: 'Shadowrocket (小火箭)', link: '/clients/shadowrocket/' },
          { label: 'FlClash & Hiddify', link: '/clients/flclash/' },
          { label: 'OpenClash & Nikki', link: '/clients/openclash/' }
        ]
      }
    ]
  },
  {
    label: '网络学院',
    link: '/academy/',
    key: 'academy',
    floorTag: 'F04',
    description: '30 篇原创技术知识、AI 办公网络、流媒体场景与故障诊断',
    groups: [
      {
        heading: '网络基础与排错学院',
        links: [
          { label: '网络学院知识索引', link: '/academy/' },
          { label: '什么是机场代理', link: '/academy/what-is-airport-proxy/' },
          { label: 'VLESS / Trojan / SS 对比', link: '/academy/vless-trojan-ss/' },
          { label: '系统代理与 TUN 模式', link: '/academy/system-proxy-vs-tun/' },
          { label: '节点超时与订阅失败排查', link: '/academy/node-timeout/' }
        ]
      },
      {
        heading: 'AI 办公与流媒体专区',
        links: [
          { label: 'AI 办公网络专区', link: '/ai/' },
          { label: 'ChatGPT & Claude 网络', link: '/ai/chatgpt/' },
          { label: 'Gemini & Codex 网络', link: '/ai/gemini/' },
          { label: '流媒体研究专区', link: '/scenarios/streaming/' },
          { label: 'YouTube 送中与 Netflix', link: '/scenarios/youtube/' }
        ]
      }
    ]
  },
  {
    label: '风险情报',
    link: '/intel/',
    key: 'intel',
    floorTag: 'F05',
    description: '运营档案、跑路风险预防、虚假测速识别与评测方法透明度',
    groups: [
      {
        heading: '风险档案与消费安全',
        links: [
          { label: '风险情报与事件中心', link: '/intel/' },
          { label: '机场跑路风险研究', link: '/intel/exit-scam-risks/' },
          { label: '长期年付订阅风险', link: '/intel/long-term-risk/' },
          { label: '虚假测速截图识别', link: '/intel/fake-speedtest/' },
          { label: '免费机场与隐私风险', link: '/intel/free-airport-risks/' }
        ]
      },
      {
        heading: '站务可信度与方法论',
        links: [
          { label: '评测方法与性能规范', link: '/methodology/performance/' },
          { label: '商业推广利益披露', link: '/disclosure/' },
          { label: '编辑原则与纠错机制', link: '/editorial-policy/' },
          { label: '关于机场塔与联系我们', link: '/about/' },
          { label: 'HTML 全站地图', link: '/sitemap/' }
        ]
      }
    ]
  }
];
