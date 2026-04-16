import {
  Activity,
  ArrowUpRight,
  Award,
  Boxes,
  Building2,
  CalendarDays,
  Factory,
  Globe2,
  Mail,
  MapPin,
  Newspaper,
  Orbit,
  Phone,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";

export const siteName = "视景数科";

export const navigation = [
  { label: "首页", path: "/" },
  {
    label: "VR全景",
    path: "/vr-panorama",
    children: [
      { label: "景区旅游", slug: "scenic" },
      { label: "房产楼盘", slug: "realestate" },
      { label: "展厅展馆", slug: "exhibition" },
      { label: "校园全景", slug: "campus" }
    ]
  },
  {
    label: "数字孪生",
    path: "/digital-twin",
    children: [
      { label: "智慧工厂", slug: "factory" },
      { label: "智慧城市", slug: "city" },
      { label: "智慧园区", slug: "park" },
      { label: "智慧建筑", slug: "building" }
    ]
  },
  { label: "新闻资讯", path: "/news" },
  { label: "关于我们", path: "/about" }
];

export const homeHero = {
  title: "沉浸式数字化",
  highlight: "解决方案",
  subtitle: "专注VR全景与数字孪生技术，打造身临其境的数字世界",
  image:
    "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtgoiaafbq/hero-banner-vr-city.png"
};

export const pageBanners = {
  vr: {
    title: "VR全景",
    subtitle: "沉浸式360°全景体验，足不出户览尽天下",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtjqaaafba/banner-vr-panorama.png"
  },
  twin: {
    title: "数字孪生",
    subtitle: "虚实融合，构建智慧化数字世界",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtceaaafaa/banner-digital-twin.png"
  },
  news: {
    title: "新闻资讯",
    subtitle: "了解行业最新动态与公司新闻",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtc2aaae7q/banner-news.png"
  },
  about: {
    title: "关于我们",
    subtitle: "专注数字化技术，赋能行业创新",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtdbqaafaq/banner-about.png"
  }
};

export const vrCases = [
  {
    id: 1,
    title: "三亚亚龙湾度假区全景",
    category: "景区旅游",
    categorySlug: "scenic",
    cover:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&h=540&fit=crop",
    description: "360°全景展示亚龙湾碧海蓝天，强化景区预览与线上转化。",
    link: "https://example.com/vr/sanya"
  },
  {
    id: 2,
    title: "张家界玻璃桥VR体验",
    category: "景区旅游",
    categorySlug: "scenic",
    cover:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=540&fit=crop",
    description: "身临其境感受高空玻璃桥的惊险，适合景区导流与传播。",
    link: "https://example.com/vr/zhangjiajie"
  },
  {
    id: 3,
    title: "万科翡翠滨江样板间",
    category: "房产楼盘",
    categorySlug: "realestate",
    cover:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=540&fit=crop",
    description: "豪华江景房全景看房体验，让高净值客群远程决策更高效。",
    link: "https://example.com/vr/vanke"
  },
  {
    id: 4,
    title: "碧桂园森林城市别墅",
    category: "房产楼盘",
    categorySlug: "realestate",
    cover:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=540&fit=crop",
    description: "热带园林别墅VR实景漫游，覆盖户型、动线与景观展示。",
    link: "https://example.com/vr/biguiyuan"
  },
  {
    id: 5,
    title: "国家博物馆虚拟展厅",
    category: "展厅展馆",
    categorySlug: "exhibition",
    cover:
      "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&h=540&fit=crop",
    description: "足不出户参观国家级文物展览，适合长期数字内容运营。",
    link: "https://example.com/vr/museum"
  },
  {
    id: 6,
    title: "上海科技馆VR导览",
    category: "展厅展馆",
    categorySlug: "exhibition",
    cover:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&h=540&fit=crop",
    description: "互动式科技展馆全景体验，支持多终端讲解与路线引导。",
    link: "https://example.com/vr/sciencemuseum"
  },
  {
    id: 7,
    title: "清华大学校园全景",
    category: "校园全景",
    categorySlug: "campus",
    cover:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=540&fit=crop",
    description: "百年名校全景云游览，适合招生宣传与校史展示。",
    link: "https://example.com/vr/tsinghua"
  },
  {
    id: 8,
    title: "北京大学未名湖畔",
    category: "校园全景",
    categorySlug: "campus",
    cover:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=540&fit=crop",
    description: "未名湖博雅塔全景漫游，沉浸式塑造校园品牌气质。",
    link: "https://example.com/vr/pku"
  }
];

export const twinCases = [
  {
    id: 1,
    title: "宝钢智慧工厂数字孪生",
    category: "智慧工厂",
    categorySlug: "factory",
    cover:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=540&fit=crop",
    description:
      "基于IoT数据的钢铁生产全流程数字孪生系统，实现产线实时监控与预测性维护。",
    tags: ["IoT", "产线监控", "预测维护"],
    challenge:
      "钢铁产线链路长、设备类型复杂、异常排查成本高，传统二维监控无法快速定位问题。",
    solution:
      "通过三维产线地图、设备状态看板和告警联动机制，将生产、质检、能源数据统一映射到数字工厂模型。",
    outcome:
      "运维效率提升40%，设备故障率降低35%，年度运营成本下降超过500万元。"
  },
  {
    id: 2,
    title: "深圳前海智慧城市",
    category: "智慧城市",
    categorySlug: "city",
    cover:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=540&fit=crop",
    description:
      "城市级数字孪生平台，实时监控城市运行状态，优化交通、能源和公共服务。",
    tags: ["城市管理", "交通优化", "能源监控"],
    challenge:
      "多系统分散运行，数据孤岛严重，城市管理部门难以形成统一决策视图。",
    solution:
      "搭建城市底座、交通热力层、能源流向层与事件指挥台，支撑跨部门联动调度。",
    outcome:
      "高峰路段拥堵指数下降18%，公共能源巡检效率提升31%。"
  },
  {
    id: 3,
    title: "中关村科技园区数字化",
    category: "智慧园区",
    categorySlug: "park",
    cover:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=540&fit=crop",
    description: "园区能耗管理、安防监控、设备运维一体化数字孪生平台。",
    tags: ["能耗管理", "安防监控", "设备运维"],
    challenge:
      "园区楼宇与公共设施分属不同系统，设备运维响应慢，能源分析粒度不足。",
    solution:
      "建立园区级数字底图，整合楼宇、停车、访客与能耗数据，实现统一运维驾驶舱。",
    outcome:
      "能耗成本降低16%，异常工单平均响应时间缩短52%。"
  },
  {
    id: 4,
    title: "上汽大众智能制造车间",
    category: "智慧工厂",
    categorySlug: "factory",
    cover:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&h=540&fit=crop",
    description:
      "汽车制造车间数字孪生，实现焊装、涂装、总装全流程可视化管理。",
    tags: ["汽车制造", "流程可视化", "质量管控"],
    challenge:
      "多车间工艺节拍复杂，质量追溯与状态预警依赖人工经验。",
    solution:
      "打通MES、质量系统与现场传感器，构建工序级可视化模型与追溯链路。",
    outcome:
      "质检效率提升27%，返工率下降13%。"
  },
  {
    id: 5,
    title: "杭州亚运村智慧社区",
    category: "智慧城市",
    categorySlug: "city",
    cover:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=540&fit=crop",
    description: "社区级数字孪生，智能停车、垃圾分类、社区安防一体化管理。",
    tags: ["智慧社区", "智能停车", "安防管理"],
    challenge:
      "社区设施多样且人流密集，物业难以兼顾安全、服务和节能目标。",
    solution:
      "把社区人流、车辆、能耗和安防事件接入同一空间模型，提升联动效率。",
    outcome:
      "车位周转率提升22%，社区安防告警处置时间缩短45%。"
  },
  {
    id: 6,
    title: "华为东莞松山湖基地",
    category: "智慧园区",
    categorySlug: "park",
    cover:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=540&fit=crop",
    description: "超大型科技园区数字孪生，覆盖建筑、能源、交通全维度管理。",
    tags: ["科技园区", "建筑管理", "能源优化"],
    challenge:
      "园区规模大、建筑群密集，跨楼宇运营数据缺乏统一分析入口。",
    solution:
      "构建总部园区数字底座，接入设施监控、访客交通与能耗策略系统。",
    outcome:
      "综合运维效率提升34%，能源策略执行偏差下降20%。"
  },
  {
    id: 7,
    title: "上海中心大厦智慧运维",
    category: "智慧建筑",
    categorySlug: "building",
    cover:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=540&fit=crop",
    description: "超高层建筑数字孪生，电梯调度、消防监控、结构健康监测。",
    tags: ["超高层", "电梯调度", "结构监测"],
    challenge:
      "超高层设备量大，传统监控难以快速分析垂直交通和消防状态。",
    solution:
      "以楼层剖面视图和设备映射模型为核心，统一展示电梯、消防、结构监测数据。",
    outcome:
      "设备调度效率提升29%，安全巡检准确率提升至98%。"
  },
  {
    id: 8,
    title: "北京大兴国际机场",
    category: "智慧建筑",
    categorySlug: "building",
    cover:
      "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&h=540&fit=crop",
    description: "机场航站楼数字孪生系统，旅客流量分析、设备运维、能源管理。",
    tags: ["机场管理", "旅客分析", "能源管理"],
    challenge:
      "机场客流高峰剧烈波动，航站楼设备繁多，需兼顾运营效率与旅客体验。",
    solution:
      "搭建航站楼客流热力图与设备状态孪生模型，支撑现场指挥和节能策略执行。",
    outcome:
      "高峰时段客流疏导效率提升26%，综合能耗降低14%。"
  }
];

export const newsItems = [
  {
    id: 1,
    title: "公司荣获2026年度数字孪生创新企业奖",
    date: "2026-04-10",
    summary:
      "在第八届全球数字孪生大会上，我司凭借智慧工厂解决方案荣获年度创新企业奖。",
    cover:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=540&fit=crop",
    content: [
      "在近日举办的第八届全球数字孪生大会上，视景数科凭借在智慧工厂领域的持续创新与落地能力，荣获“2026年度数字孪生创新企业奖”。",
      "本次大会汇聚了来自全球三十多个国家和地区的企业、研究机构与产业联盟。公司展示的钢铁制造数字孪生解决方案，以全流程可视化、设备预测维护和能源协同优化为核心亮点，获得评审委员会高度认可。",
      "公司负责人表示，未来将继续围绕工业互联网、空间计算和智能分析能力，推进数字孪生在制造、园区和建筑领域的深度应用。"
    ]
  },
  {
    id: 2,
    title: "VR全景技术在文旅行业的应用前景",
    date: "2026-04-05",
    summary:
      "随着5G和VR技术的发展，虚拟旅游正在成为文旅行业的新增长点。",
    cover:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&h=540&fit=crop",
    content: [
      "随着5G网络、空间影像采集和浏览器渲染能力的进步，VR全景已从单纯展示工具，演变为文旅行业的重要获客入口。",
      "景区、酒店和城市文旅机构正在通过沉浸式预览内容，提升用户对目的地的感知效率，缩短决策路径，并增强社交传播效果。",
      "视景数科认为，下一阶段的机会不在于更重的硬件堆叠，而在于如何把全景内容与预约、导览、会员、直播和营销链路连接起来。"
    ]
  },
  {
    id: 3,
    title: "数字孪生助力碳中和目标实现",
    date: "2026-03-28",
    summary:
      "通过数字孪生技术精准监测和优化能源消耗，助力企业实现碳中和目标。",
    cover:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&h=540&fit=crop",
    content: [
      "在双碳目标持续推进的背景下，数字孪生正成为企业能源管理的重要基础设施。",
      "通过构建实时运行模型，企业可以在空间层、设备层和系统层同步监测能源使用情况，从而对高耗能设备、异常波动和峰谷调度进行更精细的控制。",
      "结合AI分析与多维报表，数字孪生平台还能够帮助管理者提前制定节能策略，让降本和减排形成统一的运营闭环。"
    ]
  },
  {
    id: 4,
    title: "我司与华为签署战略合作协议",
    date: "2026-03-20",
    summary:
      "双方将在智慧城市、智慧园区等领域展开深度合作，共同推动数字化转型。",
    cover:
      "https://images.unsplash.com/photo-1553729459-uj1ef3a64e4b?w=800&h=540&fit=crop",
    content: [
      "视景数科与华为近日正式签署战略合作协议，双方将围绕智慧园区、智慧城市和行业数字底座展开联合创新。",
      "合作将重点聚焦数据接入、三维引擎能力、空间可视化与业务分析场景的组合输出。",
      "通过生态伙伴协同，公司希望进一步提升项目交付效率与平台级服务能力。"
    ]
  },
  {
    id: 5,
    title: "公司完成B轮融资，估值突破50亿",
    date: "2026-03-15",
    summary: "本轮融资由红杉资本领投，将用于技术研发和市场拓展。",
    cover:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=540&fit=crop",
    content: [
      "视景数科宣布完成B轮融资，本轮融资由红杉资本领投，多家产业基金跟投。",
      "资金将主要用于核心引擎升级、AI能力接入、行业模板产品化以及重点区域市场拓展。",
      "公司将继续坚持平台化策略，在保持项目交付能力的同时，提升标准化产品占比。"
    ]
  },
  {
    id: 6,
    title: "全新VR全景编辑器2.0正式发布",
    date: "2026-03-08",
    summary:
      "新版编辑器支持AI智能标注、多⼈协作编辑等功能，大幅提升制作效率。",
    cover:
      "https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=800&h=540&fit=crop",
    content: [
      "视景数科正式发布VR全景编辑器2.0，新版本在内容编排、热点管理和协作体验上进行了系统升级。",
      "编辑器支持AI智能标注、团队协作编辑、模板复用和一键发布，适用于景区、地产、展馆等多行业场景。",
      "产品经理介绍，2.0版本的核心目标是降低VR全景内容制作门槛，让更多团队能够快速生产高质量沉浸式内容。"
    ]
  }
];

export const aboutStats = [
  { label: "成立年份", value: "2018", icon: CalendarDays },
  { label: "服务客户", value: "500+", icon: Users },
  { label: "项目案例", value: "2000+", icon: Globe2 },
  { label: "技术专利", value: "80+", icon: Award }
];

export const strengths = [
  {
    title: "技术领先",
    description: "拥有自主研发的三维渲染引擎和数字孪生平台，技术实力行业领先。",
    icon: Sparkles
  },
  {
    title: "经验丰富",
    description: "累计完成2000+项目，覆盖制造、城市、文旅、教育等多个行业。",
    icon: Orbit
  },
  {
    title: "专业团队",
    description: "核心团队来自BAT等顶级科技公司，平均行业经验超过8年。",
    icon: Boxes
  },
  {
    title: "品质保障",
    description: "通过ISO9001质量管理体系认证，项目交付满意度达98%以上。",
    icon: ShieldCheck
  }
];

export const team = [
  {
    name: "张明",
    role: "创始人 & CEO",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    description: "前华为技术专家，15年数字化行业经验"
  },
  {
    name: "李芳",
    role: "CTO",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    description: "前阿里云架构师，数字孪生技术专家"
  },
  {
    name: "王强",
    role: "VP of Product",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    description: "前腾讯产品总监，专注VR/AR产品设计"
  }
];

export const contacts = [
  { label: "电话", value: "400-888-8888", icon: Phone },
  { label: "邮箱", value: "contact@vrdigital.com", icon: Mail },
  { label: "地址", value: "北京市朝阳区科技园区A座18层", icon: MapPin }
];

export const footerServices = ["VR全景拍摄", "数字孪生建模", "三维可视化", "智慧园区方案"];

export const homepageMetrics = [
  { label: "交付案例", value: "2000+" },
  { label: "企业客户", value: "500+" },
  { label: "覆盖行业", value: "12+" },
  { label: "技术专利", value: "80+" }
];

export const homepageIntroCards = [
  {
    title: "VR全景展示",
    description: "以沉浸式空间体验强化品牌传播、地产营销、文旅引流与展馆讲解。",
    icon: Activity,
    accent: "blue"
  },
  {
    title: "数字孪生平台",
    description: "把设备、建筑和业务数据映射到统一三维空间，建立运营中枢。",
    icon: Globe2,
    accent: "violet"
  },
  {
    title: "行业场景落地",
    description: "面向工厂、城市、园区、建筑提供从展示到运营的一体化解决方案。",
    icon: Building2,
    accent: "cyan"
  }
];

export const sectionMeta = {
  vr: {
    eyebrow: "VR全景案例",
    description: "身临其境的沉浸式体验",
    icon: Orbit,
    accent: "blue"
  },
  twin: {
    eyebrow: "数字孪生案例",
    description: "虚实融合的智慧化管理",
    icon: Factory,
    accent: "violet"
  },
  news: {
    eyebrow: "新闻资讯",
    description: "了解行业最新动态",
    icon: Newspaper,
    accent: "cyan"
  }
};

export const trustHighlights = [
  {
    title: "从展示到运营",
    text: "前端页面先完成后，后续可直接衔接项目案例管理、线索采集和后台内容系统。"
  },
  {
    title: "Node.js全栈延展",
    text: "当前前后端均基于Node.js骨架，后续接Express接口、MySQL或PostgreSQL都很顺。"
  },
  {
    title: "数据结构已预留",
    text: "分类、案例详情、新闻详情、关于页信息均已模块化，后面替换成数据库不会重做页面。"
  }
];

export const cardActions = {
  vr: "进入全景",
  twin: "查看项目",
  news: "阅读详情"
};

export const accentClassMap = {
  blue: {
    pill: "is-blue",
    dot: "is-blue",
    button: "is-blue",
    glow: "is-blue"
  },
  violet: {
    pill: "is-violet",
    dot: "is-violet",
    button: "is-violet",
    glow: "is-violet"
  },
  cyan: {
    pill: "is-cyan",
    dot: "is-cyan",
    button: "is-cyan",
    glow: "is-cyan"
  }
};

export const quickFacts = [
  {
    label: "核心能力",
    value: "VR全景 + 数字孪生 + 三维可视化"
  },
  {
    label: "实施模式",
    value: "设计策划、引擎开发、空间建模、平台交付"
  },
  {
    label: "当前阶段",
    value: "先完成全部前端效果，再进入接口和数据库建设"
  }
];

export const aboutIntro =
  "视景数科成立于2018年，是一家专注于VR全景和数字孪生技术的高新技术企业。公司总部位于北京，在上海、深圳、成都设有分支机构。我们致力于通过先进的数字化技术，为企业和机构提供沉浸式的数字化解决方案，帮助客户实现数字化转型升级。";

export const socialProof = [
  {
    title: "场景设计",
    text: "围绕品牌展示、空间导览与业务运营设计信息结构与交互路径。",
    icon: Orbit
  },
  {
    title: "空间建模",
    text: "支持全景采集、BIM/三维模型接入与多层级资产管理。",
    icon: Boxes
  },
  {
    title: "平台接入",
    text: "后续可继续对接设备数据、CMS、线索系统和运营报表。",
    icon: ArrowUpRight
  }
];
