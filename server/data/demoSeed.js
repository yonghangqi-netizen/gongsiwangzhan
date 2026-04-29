export const demoAdminUser = {
  username: "admin",
  password: "Admin@123456",
  name: "系统管理员",
  role: "super_admin"
};

export const demoTemplates = [
  {
    name: "首页落地页模板",
    code: "home-landing",
    type: "page",
    description: "用于首页聚合展示 Banner、推荐内容和品牌信息。",
    supportsDetail: 0,
    status: "published"
  },
  {
    name: "全景模板",
    code: "panorama-list",
    type: "panorama",
    description: "用于 VR 全景分页展示，支持外链全景项目卡片。",
    supportsDetail: 0,
    status: "published"
  },
  {
    name: "案例模板",
    code: "case-list",
    type: "case",
    description: "用于数字孪生案例分页展示，支持详情页。",
    supportsDetail: 1,
    status: "published"
  },
  {
    name: "资讯列表模板",
    code: "article-list",
    type: "news",
    description: "用于新闻资讯列表页和内容聚合页。",
    supportsDetail: 1,
    status: "published"
  },
  {
    name: "通用详情模板",
    code: "article-detail",
    type: "detail",
    description: "用于案例详情页与新闻详情页的统一富文本内容结构。",
    supportsDetail: 1,
    status: "published"
  },
  {
    name: "静态页面模板",
    code: "static-page",
    type: "page",
    description: "用于关于我们等单页内容。",
    supportsDetail: 0,
    status: "published"
  }
];

export const demoNavigations = [
  {
    label: "首页",
    slug: "home",
    path: "/",
    navKind: "page",
    contentType: "page",
    templateCode: "home-landing",
    icon: "LayoutDashboard",
    sortOrder: 0
  },
  {
    label: "VR全景",
    slug: "vr-panorama",
    path: "/vr-panorama",
    navKind: "section",
    contentType: "panorama",
    templateCode: "panorama-list",
    icon: "Orbit",
    sortOrder: 1
  },
  {
    label: "景区文旅",
    slug: "scenic",
    path: "/vr-panorama?category=scenic",
    navKind: "child",
    contentType: "panorama",
    templateCode: "panorama-list",
    icon: "Map",
    parentSlug: "vr-panorama",
    sortOrder: 10
  },
  {
    label: "地产样板间",
    slug: "realestate",
    path: "/vr-panorama?category=realestate",
    navKind: "child",
    contentType: "panorama",
    templateCode: "panorama-list",
    icon: "Building2",
    parentSlug: "vr-panorama",
    sortOrder: 20
  },
  {
    label: "展厅展馆",
    slug: "exhibition",
    path: "/vr-panorama?category=exhibition",
    navKind: "child",
    contentType: "panorama",
    templateCode: "panorama-list",
    icon: "Landmark",
    parentSlug: "vr-panorama",
    sortOrder: 30
  },
  {
    label: "校园全景",
    slug: "campus",
    path: "/vr-panorama?category=campus",
    navKind: "child",
    contentType: "panorama",
    templateCode: "panorama-list",
    icon: "GraduationCap",
    parentSlug: "vr-panorama",
    sortOrder: 40
  },
  {
    label: "数字孪生",
    slug: "digital-twin",
    path: "/digital-twin",
    navKind: "section",
    contentType: "case",
    templateCode: "case-list",
    icon: "Boxes",
    sortOrder: 2
  },
  {
    label: "智慧工厂",
    slug: "factory",
    path: "/digital-twin?category=factory",
    navKind: "child",
    contentType: "case",
    templateCode: "case-list",
    icon: "Factory",
    parentSlug: "digital-twin",
    sortOrder: 10
  },
  {
    label: "智慧城市",
    slug: "city",
    path: "/digital-twin?category=city",
    navKind: "child",
    contentType: "case",
    templateCode: "case-list",
    icon: "Globe2",
    parentSlug: "digital-twin",
    sortOrder: 20
  },
  {
    label: "智慧园区",
    slug: "park",
    path: "/digital-twin?category=park",
    navKind: "child",
    contentType: "case",
    templateCode: "case-list",
    icon: "Building",
    parentSlug: "digital-twin",
    sortOrder: 30
  },
  {
    label: "智慧建筑",
    slug: "building",
    path: "/digital-twin?category=building",
    navKind: "child",
    contentType: "case",
    templateCode: "case-list",
    icon: "Building2",
    parentSlug: "digital-twin",
    sortOrder: 40
  },
  {
    label: "新闻资讯",
    slug: "news",
    path: "/news",
    navKind: "section",
    contentType: "news",
    templateCode: "article-list",
    icon: "Newspaper",
    sortOrder: 3
  },
  {
    label: "关于我们",
    slug: "about",
    path: "/about",
    navKind: "page",
    contentType: "page",
    templateCode: "static-page",
    icon: "Users",
    sortOrder: 4
  }
];

export const demoBannerSources = [
  {
    key: "home",
    kicker: "Immersive Digital",
    title: "沉浸式数字化解决方案",
    subtitle: "专注 VR 全景与数字孪生技术，打造更具代入感与转化力的数字内容体验。",
    accent: "blue",
    sourceUrl:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtgoiaafbq/hero-banner-vr-city.png",
    fileName: "home-banner.png"
  },
  {
    key: "vr",
    kicker: "Panoramic Experience",
    title: "VR全景",
    subtitle: "用于景区、地产、展馆与校园等空间场景的沉浸式在线漫游展示。",
    accent: "blue",
    sourceUrl:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtjqaaafba/banner-vr-panorama.png",
    fileName: "vr-banner.png"
  },
  {
    key: "twin",
    kicker: "Twin Intelligence",
    title: "数字孪生",
    subtitle: "将空间、设备与业务数据打通，构建可感知、可分析、可协同的数字运营界面。",
    accent: "violet",
    sourceUrl:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtceaaafaa/banner-digital-twin.png",
    fileName: "twin-banner.png"
  },
  {
    key: "news",
    kicker: "Newsroom",
    title: "新闻资讯",
    subtitle: "同步团队动态、项目进展与行业洞察，形成持续更新的内容中心。",
    accent: "cyan",
    sourceUrl:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtc2aaae7q/banner-news.png",
    fileName: "news-banner.png"
  },
  {
    key: "about",
    kicker: "About Studio",
    title: "关于我们",
    subtitle: "理解空间、交互与业务场景的复合型团队，持续推进数字内容体验升级。",
    accent: "emerald",
    sourceUrl:
      "https://mgx-backend-cdn.metadl.com/generate/images/1123001/2026-04-15/mwdtdbqaafaq/banner-about.png",
    fileName: "about-banner.png"
  }
];

export const demoContents = [
  {
    type: "panorama",
    navigationSlug: "scenic",
    templateCode: "panorama-list",
    title: "三亚亚龙湾度假区全景导览",
    subtitle: "从海岸线到酒店动线的完整漫游体验",
    summary: "通过海岸线、酒店组团和配套设施的连贯漫游，让游客在出发前就建立真实场景认知。",
    bodyHtml: "",
    coverUrl:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&h=540&fit=crop",
    externalUrl: "https://example.com/vr/sanya",
    tags: ["漫游导览", "热点讲解"],
    status: "published",
    accent: "cyan",
    isPinned: 1,
    isRecommended: 1,
    homeSection: "vr",
    sortOrder: 10
  },
  {
    type: "panorama",
    navigationSlug: "scenic",
    templateCode: "panorama-list",
    title: "张家界玻璃桥高空体验",
    subtitle: "强化高空线路与观景节点的沉浸式呈现",
    summary: "把高空动线、观景节点和导览热点融合在同一套全景叙事里，适合线上种草与内容传播。",
    bodyHtml: "",
    coverUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=540&fit=crop",
    externalUrl: "https://example.com/vr/zhangjiajie",
    tags: ["漫游导览", "热点讲解"],
    status: "published",
    accent: "cyan",
    isPinned: 0,
    isRecommended: 1,
    homeSection: "vr",
    sortOrder: 20
  },
  {
    type: "panorama",
    navigationSlug: "realestate",
    templateCode: "panorama-list",
    title: "万科翡翠滨江样板间",
    subtitle: "突出空间质感与户型动线的样板间漫游",
    summary: "从入户、客厅到景观阳台完整还原空间感，让异地客户也能快速形成户型判断。",
    bodyHtml: "",
    coverUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=540&fit=crop",
    externalUrl: "https://example.com/vr/vanke",
    tags: ["空间展示", "远程看房"],
    status: "published",
    accent: "blue",
    isPinned: 0,
    isRecommended: 1,
    homeSection: "vr",
    sortOrder: 30
  },
  {
    type: "case",
    navigationSlug: "factory",
    templateCode: "article-detail",
    title: "宝钢智慧工厂数字孪生平台",
    subtitle: "以空间底座承接产线、设备与告警协同视图",
    summary: "基于 IoT 数据的钢铁生产全流程数字孪生系统，实现产线实时监控与预测性维护。",
    bodyHtml:
      "<h2>项目背景</h2><p>项目聚焦钢铁制造的核心产线场景，通过数字孪生方式统一呈现设备状态、告警事件、工单流转与历史趋势。</p><h2>建设内容</h2><p>团队构建了厂区三维空间底座，接入产线设备、安环告警与运维工单数据，形成可横向协同的数字驾驶舱。</p><h2>实施结果</h2><p>异常定位效率显著提升，管理者可以在一个界面中完成设备巡检、异常追踪和运行分析。</p>",
    coverUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=540&fit=crop",
    externalUrl: "",
    tags: ["IoT接入", "产线监控", "预测维护"],
    status: "published",
    accent: "violet",
    isPinned: 1,
    isRecommended: 1,
    homeSection: "twin",
    sortOrder: 10
  },
  {
    type: "case",
    navigationSlug: "city",
    templateCode: "article-detail",
    title: "深圳前海智慧城市运行中枢",
    subtitle: "城市级空间平台承接多源运营数据",
    summary: "城市级数字孪生平台，实时监控城市运行状态，优化交通、能源和公共服务。",
    bodyHtml:
      "<h2>项目背景</h2><p>城市运行涉及交通、能耗、环境和公共服务等多部门数据，传统看板难以承载空间维度的协同分析。</p><h2>建设内容</h2><p>项目打造城市级孪生底座，把交通事件、重点设施状态和能源数据统一到三维空间里，支撑运营联动。</p><h2>实施结果</h2><p>调度人员能够快速定位事件位置与影响范围，城市运行判断更直观、更及时。</p>",
    coverUrl:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=540&fit=crop",
    externalUrl: "",
    tags: ["城市治理", "交通分析", "能耗监测"],
    status: "published",
    accent: "cyan",
    isPinned: 0,
    isRecommended: 1,
    homeSection: "twin",
    sortOrder: 20
  },
  {
    type: "case",
    navigationSlug: "park",
    templateCode: "article-detail",
    title: "中关村科技园区数字底座",
    subtitle: "统一承接楼宇、停车、访客与能源系统",
    summary: "围绕园区楼宇、停车、访客和能源系统构建统一孪生平台，兼顾运营与管理视角。",
    bodyHtml:
      "<h2>项目背景</h2><p>大型园区跨楼宇系统众多，数据分散在能源、安防、停车和运维等多个平台中。</p><h2>建设内容</h2><p>团队通过空间孪生界面整合楼宇、停车、访客和能耗数据，使园区运营人员获得统一视角。</p><h2>实施结果</h2><p>平台提高了跨部门协作效率，也为后续招商展示与客户接待提供了更完整的数字展示载体。</p>",
    coverUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=540&fit=crop",
    externalUrl: "",
    tags: ["能耗管理", "安防联动", "设施运维"],
    status: "published",
    accent: "emerald",
    isPinned: 0,
    isRecommended: 1,
    homeSection: "twin",
    sortOrder: 30
  },
  {
    type: "news",
    navigationSlug: "news",
    templateCode: "article-detail",
    title: "凌派信息：VR/AR/MR 一体化解决方案服务商",
    subtitle: "陕西凌派信息技术有限公司创建于 2014 年，持续服务展示传播、智慧教育与数字化场景",
    summary: "陕西凌派信息技术有限公司以 VR、AR、MR 为技术核心，提供数字孪生、虚拟仿真教学、VR党建、VR安全教育与全景展示等一体化解决方案。",
    bodyHtml:
      "<h2>公司简介</h2><p>陕西凌派信息技术有限公司创建于 2014 年，是一家以 VR、AR 与 MR 为技术核心的一体化解决方案提供方，长期专注于展示内容的互动设计、开发及应用。</p><h2>核心能力</h2><p>公司将三维信息技术、体感交互、建筑工业设计与项目策划能力融合到虚拟现实场景中，持续服务数字城市、智慧教育、VR党建、安全教育与企业展示等应用方向。</p><h2>业务方向</h2><p>当前业务覆盖 VR 全景展示、数字孪生、虚拟仿真教学、AR 数字沙盘、3D 动画制作与大数据可视化等多个方向。</p><h2>联系信息</h2><p>地址：西安市雁塔区曲江新区雁展路6号会展国际C座1803；客服电话：029-88740167 / 029-89310032；客服微信：AVR029。</p>",
    coverUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=540&fit=crop",
    externalUrl: "",
    tags: ["公司简介", "凌派信息", "VR/AR/MR"],
    status: "published",
    accent: "cyan",
    isPinned: 1,
    isRecommended: 1,
    homeSection: "news",
    sortOrder: 10
  },
  {
    type: "news",
    navigationSlug: "news",
    templateCode: "article-detail",
    title: "VR 全景正在成为文旅项目的前置获客入口",
    subtitle: "越来越多景区与酒店开始把全景浏览放到转化链路前端",
    summary: "越来越多景区与酒店开始把全景浏览作为用户决策前的第一触点，内容运营价值持续上升。",
    bodyHtml:
      "<h2>行业趋势</h2><p>随着文旅项目对线上内容体验的要求持续提升，VR 全景已逐渐从展示型素材转向获客型工具。</p><h2>内容策略</h2><p>在项目早期把空间热点、导览内容和品牌叙事嵌入全景中，可以显著提升内容停留时长与咨询转化率。</p><h2>实施建议</h2><p>文旅项目应尽量同步布局可复用的全景内容底座，服务营销传播、售前咨询和线下导览。</p>",
    coverUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&h=800&fit=crop",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=540&fit=crop",
    externalUrl: "",
    tags: ["行业观察", "文旅科技"],
    status: "published",
    accent: "blue",
    isPinned: 0,
    isRecommended: 1,
    homeSection: "news",
    sortOrder: 20
  }
];
