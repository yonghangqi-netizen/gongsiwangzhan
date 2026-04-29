import {
  Activity,
  ArrowUpRight,
  Award,
  Boxes,
  Building2,
  CalendarDays,
  Cpu,
  Factory,
  Globe2,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Newspaper,
  Orbit,
  Phone,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";

export const siteName = "凌派信息";

export const navigation = [
  { label: "首页", path: "/" },
  {
    label: "VR全景",
    path: "/vr-panorama",
    children: [
      { label: "景区文旅", slug: "scenic", icon: Orbit },
      { label: "地产样板间", slug: "realestate", icon: Building2 },
      { label: "展厅展馆", slug: "exhibition", icon: Landmark },
      { label: "校园全景", slug: "campus", icon: GraduationCap }
    ]
  },
  {
    label: "数字孪生",
    path: "/digital-twin",
    children: [
      { label: "智慧工厂", slug: "factory", icon: Factory },
      { label: "智慧城市", slug: "city", icon: Globe2 },
      { label: "智慧园区", slug: "park", icon: Boxes },
      { label: "智慧建筑", slug: "building", icon: Building2 }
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
    kicker: "Panoramic Experience",
    title: "VR全景",
    subtitle: "让景区、地产、展馆与校园场景具备可在线漫游、可引导转化的沉浸式展示能力。",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtjqaaafba/banner-vr-panorama.png",
    accent: "blue"
  },
  twin: {
    kicker: "Twin Intelligence",
    title: "数字孪生",
    subtitle: "以三维空间为底座，连接设备、数据与运营事件，搭建实时感知的业务驾驶舱。",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtceaaafaa/banner-digital-twin.png",
    accent: "violet"
  },
  news: {
    kicker: "Newsroom",
    title: "新闻资讯",
    subtitle: "同步公司动态、行业观察与产品进展，形成更完整的品牌内容表达。",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtc2aaae7q/banner-news.png",
    accent: "cyan"
  },
  about: {
    kicker: "About Studio",
    title: "关于我们",
    subtitle: "一支同时理解空间表达、交互设计与行业数字化场景落地的复合型团队。",
    image:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtdbqaafaq/banner-about.png",
    accent: "emerald"
  }
};

const vrAccentMap = {
  scenic: { accent: "cyan", icon: Orbit },
  realestate: { accent: "blue", icon: Building2 },
  exhibition: { accent: "violet", icon: Landmark },
  campus: { accent: "emerald", icon: GraduationCap }
};

const twinAccentMap = {
  factory: { accent: "violet", icon: Factory },
  city: { accent: "cyan", icon: Globe2 },
  park: { accent: "emerald", icon: Boxes },
  building: { accent: "amber", icon: Building2 }
};

export const vrCases = [
  {
    id: 1,
    title: "三亚亚龙湾度假区全景导览",
    category: "景区文旅",
    categorySlug: "scenic",
    cover:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&h=540&fit=crop",
    description: "通过海岸线、酒店组团和配套设施的连贯漫游，让游客在出发前就建立真实场景认知。",
    link: "https://example.com/vr/sanya"
  },
  {
    id: 2,
    title: "张家界玻璃桥高空体验",
    category: "景区文旅",
    categorySlug: "scenic",
    cover:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=540&fit=crop",
    description: "把高空动线、观景节点和导览热点融合在同一套全景叙事里，适合线上种草与内容传播。",
    link: "https://example.com/vr/zhangjiajie"
  },
  {
    id: 3,
    title: "万科翡翠滨江样板间",
    category: "地产样板间",
    categorySlug: "realestate",
    cover:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=540&fit=crop",
    description: "从入户、客厅到景观阳台完整还原空间感，让异地客户也能快速形成户型判断。",
    link: "https://example.com/vr/vanke"
  },
  {
    id: 4,
    title: "碧桂园森林城市别墅样板",
    category: "地产样板间",
    categorySlug: "realestate",
    cover:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=540&fit=crop",
    description: "强化高净值住宅的细节体验与景观价值表达，适合销售前置预热与远程看房。",
    link: "https://example.com/vr/biguiyuan"
  },
  {
    id: 5,
    title: "国家博物馆虚拟展厅",
    category: "展厅展馆",
    categorySlug: "exhibition",
    cover:
      "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&h=540&fit=crop",
    description: "让常设展、临展和重点文物形成可重复运营的数字内容资产，服务展馆传播与教育。",
    link: "https://example.com/vr/museum"
  },
  {
    id: 6,
    title: "上海科技馆互动导览",
    category: "展厅展馆",
    categorySlug: "exhibition",
    cover:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&h=540&fit=crop",
    description: "结合热点讲解、路线引导和多终端浏览，让线上线下导览口径保持一致。",
    link: "https://example.com/vr/sciencemuseum"
  },
  {
    id: 7,
    title: "清华大学校园全景",
    category: "校园全景",
    categorySlug: "campus",
    cover:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=540&fit=crop",
    description: "覆盖主教学区、图书馆和校园地标，用沉浸式浏览强化招生宣传和校史展示。",
    link: "https://example.com/vr/tsinghua"
  },
  {
    id: 8,
    title: "北京大学未名湖漫游",
    category: "校园全景",
    categorySlug: "campus",
    cover:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=540&fit=crop",
    description: "用轻交互的方式传递校园气质，让学校品牌形象与空间记忆同步沉淀。",
    link: "https://example.com/vr/pku"
  }
].map((item) => ({ ...item, ...vrAccentMap[item.categorySlug] }));

export const twinCases = [
  {
    id: 1,
    title: "宝钢智慧工厂数字孪生平台",
    category: "智慧工厂",
    categorySlug: "factory",
    cover:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=540&fit=crop",
    description: "把钢铁生产线、设备状态与告警事件映射到统一三维空间中，形成跨部门共享的运行视图。",
    tags: ["IoT接入", "产线监控", "预测维护"],
    challenge:
      "生产链路长、设备类型复杂，传统二维监控无法快速定位告警来源，跨角色沟通成本持续偏高。",
    solution:
      "以产线三维模型为主视图，串联设备状态、告警工单、能耗曲线和历史运维记录，建立一体化孪生驾驶舱。",
    outcome:
      "设备异常定位效率提升 40%，年度运维成本显著下降，并形成可复用的工厂级可视化模板。"
  },
  {
    id: 2,
    title: "深圳前海智慧城市运行中枢",
    category: "智慧城市",
    categorySlug: "city",
    cover:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=540&fit=crop",
    description: "将交通、能耗、环境和公共服务数据汇集到城市级空间底座，提升城市运行的协同判断能力。",
    tags: ["城市治理", "交通分析", "能耗监测"],
    challenge:
      "数据系统分散、口径不一，管理侧很难形成统一的实时判断与调度入口。",
    solution:
      "通过城市底座、热力层、事件层和联动指挥模块，将多源数据按空间与业务维度统一组织。",
    outcome:
      "高峰路段拥堵指数明显下降，公共能源巡检效率提升，为后续城市运营分析建立标准底座。"
  },
  {
    id: 3,
    title: "中关村科技园区数字底座",
    category: "智慧园区",
    categorySlug: "park",
    cover:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=540&fit=crop",
    description: "围绕园区楼宇、停车、访客和能源系统构建统一孪生平台，兼顾运营与管理视角。",
    tags: ["能耗管理", "安防联动", "设施运维"],
    challenge:
      "楼宇系统割裂，设备响应慢，园区运营侧长期缺少统一的多维观察入口。",
    solution:
      "搭建园区底图与资产映射体系，把访客、车流、安防与能耗指标融合到同一空间界面中。",
    outcome:
      "工单响应效率与能源分析颗粒度同步提升，园区管理更容易形成闭环。"
  },
  {
    id: 4,
    title: "上汽大众智能制造车间",
    category: "智慧工厂",
    categorySlug: "factory",
    cover:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&h=540&fit=crop",
    description: "围绕焊装、涂装和总装流程打造车间级孪生界面，让工艺、设备与质量状态一屏联动。",
    tags: ["流程可视化", "质量追溯", "工序联动"],
    challenge:
      "生产节拍紧密、工序复杂，质量问题排查高度依赖经验，复盘成本高。",
    solution:
      "把 MES、质检与现场传感器数据映射到工序节点上，形成可追溯、可回放、可预警的空间视图。",
    outcome:
      "质量追溯效率提升，返工率下降，并为精益制造提供更直观的数据入口。"
  },
  {
    id: 5,
    title: "杭州亚运村智慧社区",
    category: "智慧城市",
    categorySlug: "city",
    cover:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=540&fit=crop",
    description: "将停车、安防、环境与物业服务整合在社区孪生界面中，形成面向运营的综合管理视图。",
    tags: ["智慧社区", "停车调度", "安防响应"],
    challenge:
      "人流车流密集、服务场景多，物业很难同时兼顾安全、效率与体验。",
    solution:
      "构建社区空间模型，将车流、人流、设备和事件统一接入，形成可联动的社区运营工作台。",
    outcome:
      "车位周转率、告警处理效率和物业协同效率均获得明显提升。"
  },
  {
    id: 6,
    title: "华为东莞松山湖园区",
    category: "智慧园区",
    categorySlug: "park",
    cover:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=540&fit=crop",
    description: "为大型科技园区搭建跨建筑、跨能源系统的运营界面，强化集中调度与资产洞察。",
    tags: ["建筑管理", "能源优化", "资产联动"],
    challenge:
      "园区体量大、系统多，跨区域运营缺少统一底图与分析入口。",
    solution:
      "将楼宇、能源、交通和访客系统接入同一底座，支持多层级运营驾驶与资产映射。",
    outcome:
      "综合运维效率进一步提升，同时为园区后续扩展提供统一的技术框架。"
  },
  {
    id: 7,
    title: "上海中心智慧运维中台",
    category: "智慧建筑",
    categorySlug: "building",
    cover:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=540&fit=crop",
    description: "以超高层建筑为对象，统一管理电梯、消防、结构健康和能耗数据。",
    tags: ["超高层", "垂直交通", "结构监测"],
    challenge:
      "建筑设备数量庞大，垂直交通与安全系统联动复杂，传统监控页面难以支撑全局判断。",
    solution:
      "通过楼层剖面视图与设备映射模型，集中呈现电梯、消防与结构监测信息。",
    outcome:
      "设备调度效率提升，安全巡检更具针对性，管理层获得稳定的可视化运维入口。"
  },
  {
    id: 8,
    title: "北京大兴国际机场航站楼孪生",
    category: "智慧建筑",
    categorySlug: "building",
    cover:
      "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&h=540&fit=crop",
    description: "将旅客流量、设备状态与能源策略联动到机场空间模型中，服务现场调度与运行保障。",
    tags: ["客流分析", "能源策略", "设备维护"],
    challenge:
      "高峰期客流波动明显，设备系统复杂，运营效率与旅客体验需要同时兼顾。",
    solution:
      "围绕航站楼空间组织客流热力、设备告警和能源策略层，支持现场快速联动。",
    outcome:
      "高峰时段调度效率提升，综合能耗进一步优化，现场响应流程更清晰。"
  }
].map((item) => ({ ...item, ...twinAccentMap[item.categorySlug] }));

export const newsItems = [
  {
    id: 1,
    title: "凌派信息：VR/AR/MR 一体化解决方案服务商",
    category: "公司动态",
    date: "2026-04-10",
    summary: "陕西凌派信息技术有限公司以 VR、AR、MR 为技术核心，提供数字孪生、虚拟仿真教学、VR党建、VR安全教育与全景展示等一体化解决方案。",
    cover:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=540&fit=crop",
    content: [
      "陕西凌派信息技术有限公司创建于 2014 年，是一家以 VR、AR 与 MR 为技术核心的一体化解决方案提供方，长期专注于展示内容的互动设计、开发及应用。",
      "公司将三维信息技术、体感交互、建筑工业设计与项目策划能力融合到虚拟现实场景中，持续服务数字城市、智慧教育、VR党建、安全教育与企业展示等应用方向。",
      "当前业务覆盖 VR 全景展示、数字孪生、虚拟仿真教学、AR 数字沙盘、3D 动画制作与大数据可视化等多个方向。"
    ],
    accent: "cyan",
    icon: Newspaper
  },
  {
    id: 2,
    title: "VR 全景正在成为文旅项目的前置获客入口",
    category: "行业观察",
    date: "2026-04-05",
    summary: "越来越多景区与酒店开始把全景浏览作为用户决策前的第一触点，内容运营价值持续上升。",
    cover:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&h=540&fit=crop",
    content: [
      "随着 5G 网络、空间影像采集和浏览器渲染能力的进步，VR 全景不再只是展示工具，而是文旅项目的重要获客入口。",
      "景区、酒店和城市文旅机构正在通过沉浸式预览内容提升用户对目的地的感知效率，缩短决策路径，并增强社交传播效果。",
      "凌派信息认为，下一阶段的竞争关键不在于单一内容数量，而在于如何把全景内容与预约、导览、直播和会员体系真正打通。"
    ],
    accent: "blue",
    icon: Orbit
  },
  {
    id: 3,
    title: "数字孪生为园区双碳运营提供更细颗粒的分析能力",
    category: "绿色科技",
    date: "2026-03-28",
    summary: "从空间层到设备层建立统一视图后，能耗诊断与优化动作更容易落到真实运营环节。",
    cover:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&h=540&fit=crop",
    content: [
      "在双碳目标持续推进的背景下，数字孪生正成为园区能源管理的重要基础设施。",
      "通过构建实时运行模型，管理者可以在空间层、设备层和系统层同步观察能耗使用情况，对高耗能区域、异常波动和峰谷调度进行更精细的管理。",
      "结合多维报表和趋势分析后，数字孪生平台还能帮助运营团队提前制定节能策略，让降本与减排形成统一闭环。"
    ],
    accent: "emerald",
    icon: Sparkles
  },
  {
    id: 4,
    title: "凌派信息与华为签署生态合作协议",
    category: "生态合作",
    date: "2026-03-20",
    summary: "双方将在智慧城市、智慧园区与空间可视化底座建设方面展开更深入的联合交付。",
    cover:
      "https://images.unsplash.com/photo-1553729459-uj1ef3a64e4b?w=800&h=540&fit=crop",
    content: [
      "凌派信息与华为近日正式签署生态合作协议，双方将围绕智慧园区、智慧城市与行业数字底座展开联合创新。",
      "合作将重点聚焦数据接入、三维引擎能力、空间可视化以及行业场景模板的组合输出，提升项目复制效率。",
      "通过生态协同，公司希望进一步强化平台级服务能力，并让大型项目交付更加稳定可控。"
    ],
    accent: "violet",
    icon: ArrowUpRight
  },
  {
    id: 5,
    title: "公司完成新一轮融资，加速行业模板产品化",
    category: "资本动态",
    date: "2026-03-15",
    summary: "新资金将主要投向核心引擎升级、AI 能力接入和重点行业模板沉淀。",
    cover:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=540&fit=crop",
    content: [
      "凌派信息宣布完成新一轮融资，本轮资金将主要用于核心引擎升级、AI 能力接入和重点行业模板产品化。",
      "公司计划继续保持项目交付能力的同时，增强标准化产品占比，让交付效率与可复制性同步提升。",
      "管理层表示，资金投入会优先面向可直接支撑客户价值兑现的能力建设，而非单纯堆砌功能。"
    ],
    accent: "amber",
    icon: Activity
  },
  {
    id: 6,
    title: "全新 VR 全景编辑器 3.0 正式发布",
    category: "产品发布",
    date: "2026-03-08",
    summary: "新版本强化了热点编排、多人协作与模板复用能力，适合高频内容生产团队。",
    cover:
      "https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=800&h=540&fit=crop",
    content: [
      "凌派信息正式发布 VR 全景编辑器 3.0，新版本在内容编排、热点管理与协作体验上进行了系统升级。",
      "编辑器支持 AI 辅助标注、团队协作编辑、模板复用与一键发布，适用于景区、地产和展馆等多场景内容生产。",
      "产品团队表示，3.0 的核心目标是降低沉浸式内容制作门槛，让更多品牌团队具备持续运营空间内容的能力。"
    ],
    accent: "cyan",
    icon: Cpu
  }
];

export const aboutStats = [
  { label: "成立年份", value: "2018", icon: CalendarDays },
  { label: "服务客户", value: "500+", icon: Users },
  { label: "项目案例", value: "2,000+", icon: Globe2 },
  { label: "技术专利", value: "80+", icon: Award }
];

export const strengths = [
  {
    title: "空间表达能力",
    description: "从首屏叙事到业务界面结构，统一处理品牌展示、信息组织与沉浸式交互体验。",
    icon: Sparkles,
    accent: "blue"
  },
  {
    title: "三维与数据融合",
    description: "支持全景采集、BIM/三维模型接入以及业务数据映射，让空间视图真正服务运营。",
    icon: Boxes,
    accent: "violet"
  },
  {
    title: "行业方案沉淀",
    description: "在制造、园区、建筑、文旅与教育等场景中持续沉淀可复用的交付框架。",
    icon: Orbit,
    accent: "emerald"
  },
  {
    title: "稳定交付体系",
    description: "用标准化组件、项目流程与质量规范提升多项目并行时期的交付稳定性。",
    icon: ShieldCheck,
    accent: "amber"
  }
];

export const team = [
  {
    name: "张明",
    role: "创始人 / CEO",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    description: "负责公司战略与行业拓展，长期聚焦空间数字化和行业产品化方向。"
  },
  {
    name: "李芳",
    role: "CTO",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    description: "主导三维引擎、数据平台与交付框架设计，推动项目能力向平台能力沉淀。"
  },
  {
    name: "王强",
    role: "产品负责人",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    description: "负责沉浸式交互、行业信息架构与产品体验设计，连接设计与业务需求。"
  }
];

export const contacts = [
  { label: "电话", value: "400-888-8888", icon: Phone, accent: "blue" },
  { label: "邮箱", value: "contact@vrdigital.com", icon: Mail, accent: "violet" },
  { label: "地址", value: "北京市朝阳区数字创意产业园 A 座 18 层", icon: MapPin, accent: "emerald" }
];

export const quickFacts = [
  { label: "累计项目", value: "2,000+" },
  { label: "覆盖行业", value: "20+" },
  { label: "城市布局", value: "12+" }
];

export const footerServices = ["VR全景拍摄", "数字孪生建模", "三维可视化", "智慧园区方案"];

export const sectionMeta = {
  vr: {
    eyebrow: "VR全景案例",
    description: "身临其境的沉浸式体验",
    icon: Orbit,
    accent: "blue"
  },
  twin: {
    eyebrow: "数字孪生案例",
    description: "以三维空间承载业务数据，让运营判断更直观、更及时。",
    icon: Factory,
    accent: "violet"
  },
  news: {
    eyebrow: "新闻资讯",
    description: "同步团队进展、行业观察与产品节奏，形成更完整的内容层。",
    icon: Newspaper,
    accent: "cyan"
  }
};

export const cardActions = {
  vr: "进入全景",
  twin: "查看项目",
  news: "阅读详情"
};

export const aboutIntro =
  "陕西凌派信息技术有限公司创建于 2014 年，专注于 VR、AR、MR、数字孪生与虚拟仿真场景建设。我们希望把技术展示真正转化为可落地、可传播、可持续运营的数字化业务界面。";

export const socialProof = [
  {
    title: "前端效果已完成主框架",
    text: "首页、列表页、详情页的沉浸式视觉结构已经搭建完成，当前进入细节打磨阶段。",
    icon: Orbit,
    accent: "blue"
  },
  {
    title: "下一步衔接内容与接口",
    text: "后续可在现有前端基础上继续接入 CMS、内容管理接口、项目数据接口与权限体系。",
    icon: Boxes,
    accent: "violet"
  },
  {
    title: "数据库与后台可平滑补齐",
    text: "当前结构已为 Node.js 后端与数据库扩展预留内容模型，后续适合继续用 Express 或 Nest 演进。",
    icon: ArrowUpRight,
    accent: "amber"
  }
];
