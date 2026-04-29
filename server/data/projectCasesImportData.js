export const projectCaseNavigation = [
  {
    key: "digitalTwin",
    label: "数字孪生",
    slug: "digital-twin-case",
    path: "/digital-twin?category=digital-twin-case",
    icon: "Boxes",
    accent: "violet",
    sortOrder: 0
  },
  {
    key: "virtualSimulation",
    label: "虚拟仿真",
    slug: "virtual-simulation",
    path: "/digital-twin?category=virtual-simulation",
    icon: "Orbit",
    accent: "blue",
    sortOrder: 1
  },
  {
    key: "arMr",
    label: "AR/MR互动",
    slug: "ar-mr-interaction",
    path: "/digital-twin?category=ar-mr-interaction",
    icon: "Globe2",
    accent: "cyan",
    sortOrder: 2
  },
  {
    key: "immersiveDisplay",
    label: "沉浸展示",
    slug: "immersive-display",
    path: "/digital-twin?category=immersive-display",
    icon: "Layers3",
    accent: "amber",
    sortOrder: 3
  }
];

export const projectCases = [
  {
    sourceIndex: 6,
    title: "飞行传感器实验数字孪生系统",
    categoryKey: "digitalTwin",
    tags: ["教学实训", "航空航天", "传感器实验"],
    summary:
      "面向飞行器传感器实验教学，将飞机结构、实验模板、属性编辑和实验浏览统一到一套数字孪生平台中。",
    isPinned: true,
    isRecommended: true,
    homeSection: "twin",
    customBodyHtml: `
      <p>在传统实验教学里，复杂飞行器传感器系统往往存在“看不清、拆不开、复现实验成本高”的痛点。陕西凌派信息技术有限公司围绕这一教学难题，将三维建模、实验参数配置、交互式浏览和数字孪生技术整合进同一套平台，打造出更适合高校和科研训练场景的飞行传感器实验数字孪生系统。</p>
      <p>项目不只是把飞机模型搬到屏幕上，而是把“实验过程”也一起搬了进去。教师可以根据课程需要快速配置实验对象、实验模板和属性参数，学生则能够从结构认知、传感器分布、实验逻辑到数据反馈，完整理解飞行器传感器系统的工作方式。过去依赖示意图和有限实物的抽象讲解，被替换成了可观察、可编辑、可推演的数字化实验环境。</p>
      <h2>为什么这套系统更适合教学场景</h2>
      <p>第一，它降低了高门槛设备的教学使用成本。对于飞行传感器这类专业性强、结构复杂的实验对象，数字孪生模型可以帮助学生先建立整体认知，再进入参数实验与细节分析，减少盲目操作带来的学习阻力。第二，它提升了实验内容的复用率和拓展性。教师可以根据不同机型、不同实验任务和不同班级需求快速切换模板，形成一套可持续迭代的数字实验资产。</p>
      <h2>从“看模型”到“做实验”</h2>
      <p>这套案例最大的价值，在于它让实验教学从静态展示迈向了动态推演。系统内的实验数据、模型状态和属性配置彼此关联，学生不再只是观看一个可旋转的 3D 飞机，而是能够在数字环境中完成传感器实验的浏览、编辑、验证和复盘。这种“沉浸认知 + 交互实验 + 数据反馈”的学习路径，更符合现代工程教学对综合能力培养的要求。</p>
      <h2>应用价值</h2>
      <p>对于院校来说，它是一套能服务课程建设、实验教学和成果展示的数字化平台。对于学生来说，它让抽象的飞行器传感器知识变得可感知、可操作、可复盘。对于产教融合场景来说，这类数字孪生实验系统也为未来的航空航天训练、科研演示和项目路演提供了更轻量但更直观的展示方式。</p>
      <p>当复杂实验被转换为更易理解、更易组织的数字环境，教学质量和学习效率就不再受限于实物条件。这也是凌派信息在数字孪生方向持续投入的核心价值: 用更接近真实的交互系统，把高门槛专业内容变成真正可落地、可传播、可持续的教学能力。</p>
    `
  },
  {
    sourceIndex: 7,
    title: "设备虚拟仿真",
    categoryKey: "virtualSimulation",
    tags: ["工业设备", "教学实训", "拆装训练"],
    summary:
      "以离心泵等精密设备为对象，完成 3D 模拟、拆装认知、过程训练与考核的一体化实训环境。"
  },
  {
    sourceIndex: 8,
    title: "体育运动教学虚拟仿真系列",
    categoryKey: "virtualSimulation",
    tags: ["教学实训", "安全应急", "体育教育"],
    summary:
      "通过户外登山、骑行、生存与游泳等场景，训练学生的安全保障意识和应急处置能力。"
  },
  {
    sourceIndex: 9,
    title: "医疗纠纷虚拟仿真系统",
    categoryKey: "virtualSimulation",
    tags: ["医疗教育", "教学实训", "情景模拟"],
    summary:
      "以临床场景推演和责任边界辨析为核心，帮助医学生在安全环境中学习医患沟通与纠纷防范。"
  },
  {
    sourceIndex: 10,
    title: "乡村振兴虚拟仿真系统",
    categoryKey: "virtualSimulation",
    tags: ["乡村振兴", "教学实训", "农业农村"],
    summary:
      "结合产业种植与乡村治理情景，让学生在交互式任务中理解乡村振兴内容、流程与产业逻辑。"
  },
  {
    sourceIndex: 11,
    title: "中医医德文化孙思邈虚拟仿真系统",
    categoryKey: "virtualSimulation",
    tags: ["中医文化", "文旅文博", "教学实训"],
    summary:
      "围绕孙思邈生平、医德与典故构建沉浸式教学内容，强化中医文化认知与医德教育。"
  },
  {
    sourceIndex: 12,
    title: "AR思创空间虚拟仿真系统",
    categoryKey: "arMr",
    tags: ["AR互动", "思政教育", "校园活动"],
    summary:
      "结合 AR 与 LBS 的校园思政互动体验，通过收集、答题与积分机制提升参与感和传播性。"
  },
  {
    sourceIndex: 14,
    title: "某城市大脑智慧运营中心",
    categoryKey: "digitalTwin",
    tags: ["城市治理", "指挥中心", "数据驾驶舱"],
    summary:
      "围绕城市总览、产业经济、城市治理和综合服务，构建可接入多源数据的城市大脑运营平台。",
    isRecommended: true,
    homeSection: "twin"
  },
  {
    sourceIndex: 15,
    title: "智慧园区运营指挥中心",
    categoryKey: "digitalTwin",
    tags: ["智慧园区", "指挥中心", "GIS"],
    summary:
      "通过园区各业务图层、GIS 服务与运营数据汇聚，实现园区调度、规划与指挥的一体化驾驶舱。",
    isRecommended: true,
    homeSection: "twin"
  },
  {
    sourceIndex: 16,
    title: "管理驾驶舱与三维GIS数字孪生输煤管道系统",
    categoryKey: "digitalTwin",
    tags: ["能源电力", "GIS", "输煤管廊"],
    summary:
      "将泵站、管线与环境监测数据接入三维 GIS 底座，服务输煤管道的全线感知与预览分析。"
  },
  {
    sourceIndex: 17,
    title: "冷链仓库数字孪生系统",
    categoryKey: "digitalTwin",
    tags: ["冷链物流", "仓储管理", "数据监测"],
    summary:
      "面向冷链仓储场景，对库区环境、物流运力、仓储结构与监控数据进行实时孪生映射。"
  },
  {
    sourceIndex: 18,
    title: "矿山三维管控平台",
    categoryKey: "digitalTwin",
    tags: ["矿山安全", "生产运营", "物联监测"],
    summary:
      "以智慧矿山为基础，整合物联网、环境监测和视频信息，服务矿区生产运营与安全管理。"
  },
  {
    sourceIndex: 19,
    title: "智慧港口3D数字化管理平台",
    categoryKey: "digitalTwin",
    tags: ["智慧港口", "生产调度", "三维可视化"],
    summary:
      "对港区全景运行、设备监测和安全生产状态进行可视化呈现，支撑巡检与调度。"
  },
  {
    sourceIndex: 20,
    title: "数字孪生变电站",
    categoryKey: "digitalTwin",
    tags: ["能源电力", "变电站", "设备监测"],
    summary:
      "通过数字孪生模型同步变电站运行状态，服务设备管理、机器人巡检与辅助决策。"
  },
  {
    sourceIndex: 21,
    title: "智慧风电厂安全生产管控",
    categoryKey: "digitalTwin",
    tags: ["新能源", "风电", "安全生产"],
    summary:
      "将风电场环境、设备状态与执行数据纳入统一平台，支撑安全生产与运维监管。"
  },
  {
    sourceIndex: 22,
    title: "水库及输水工程三维可视化",
    categoryKey: "digitalTwin",
    tags: ["水利工程", "GIS", "安全监测"],
    summary:
      "基于倾斜摄影与 GIS 数据，实现库区监控、输水线路漫游和安全监测。"
  },
  {
    sourceIndex: 23,
    title: "智慧交通隧道施工作业可视化",
    categoryKey: "digitalTwin",
    tags: ["交通基建", "隧道施工", "安全监测"],
    summary:
      "以人员、车辆、GNSS 位移和施工进度数据为核心，实现隧道施工全过程可视化管理。"
  },
  {
    sourceIndex: 24,
    title: "压路机智能压实数字孪生系统",
    categoryKey: "digitalTwin",
    tags: ["工程设备", "施工机械", "数字孪生"],
    summary:
      "对压路机施工过程、设备参数和路面模型变化进行实时反馈与智能分析。"
  },
  {
    sourceIndex: 25,
    title: "智慧校园IOT态势感知可视化",
    categoryKey: "digitalTwin",
    tags: ["智慧校园", "IoT", "校园安全"],
    summary:
      "聚合校园考勤、教学和安全数据，构建面向学校管理的态势感知平台。"
  },
  {
    sourceIndex: 26,
    title: "资产可视化管理平台",
    categoryKey: "digitalTwin",
    tags: ["资产管理", "楼宇管理", "可视化平台"],
    summary:
      "以建筑和房间资产为对象，提升企业资产的可视化管理效率与安全性。"
  },
  {
    sourceIndex: 27,
    title: "智慧楼宇可视化",
    categoryKey: "digitalTwin",
    tags: ["楼宇管理", "IoT", "能耗监测"],
    summary:
      "对楼宇内部重点区域、终端设备与环境数据进行可视化监测，支撑精细化运维。"
  },
  {
    sourceIndex: 28,
    title: "运动场馆大数据三维可视化",
    categoryKey: "digitalTwin",
    tags: ["文体场馆", "数据可视化", "场馆运营"],
    summary:
      "将场馆建筑、楼层空间和运营数据映射到三维模型中，提升场馆管理与服务体验。"
  },
  {
    sourceIndex: 29,
    title: "甘肃邮政数字展厅VR沙盘",
    categoryKey: "immersiveDisplay",
    tags: ["VR沙盘", "品牌展示", "数字展厅"],
    summary:
      "以 VR 沙盘串联甘肃邮政特色网点和服务文化，构建品牌展示与参观体验平台。"
  },
  {
    sourceIndex: 30,
    title: "智慧农业可视化数字沙盘",
    categoryKey: "digitalTwin",
    tags: ["智慧农业", "数字沙盘", "区域治理"],
    summary:
      "集成农业概况、产业布局、主体服务和智慧农业数据，支撑区域农业监测与决策优化。"
  },
  {
    sourceIndex: 31,
    title: "智慧旅游文旅综合管理可视化",
    categoryKey: "digitalTwin",
    tags: ["文旅管理", "景区运营", "数据可视化"],
    summary:
      "针对景区客流、票务收入和景区热度构建文旅综合管理看板。"
  },
  {
    sourceIndex: 32,
    title: "城市管网三维可视化",
    categoryKey: "digitalTwin",
    tags: ["城市治理", "管网运维", "GIS"],
    summary:
      "面向城市电力或市政管线的巡检、维护和故障定位，构建三维管网管理平台。"
  },
  {
    sourceIndex: 33,
    title: "地理信息数据可视化",
    categoryKey: "digitalTwin",
    tags: ["GIS", "公共治理", "数据可视化"],
    summary:
      "基于省市县多级地理数据，服务公共卫生、专题人口或区域分析场景。"
  },
  {
    sourceIndex: 34,
    title: "智能安全监察平台",
    categoryKey: "digitalTwin",
    tags: ["安全应急", "工业园区", "态势感知"],
    summary:
      "集成 IoT、大数据分析和视频监控，实现对工业厂区全方位、全天候的安全监管。"
  },
  {
    sourceIndex: 35,
    title: "智慧电厂数字孪生可视化",
    categoryKey: "digitalTwin",
    tags: ["能源电力", "电厂运维", "数字孪生"],
    summary:
      "将电厂三维效果与实时安全生产数据结合，实现机组、人员和报警信息的可视化监管。"
  },
  {
    sourceIndex: 36,
    title: "风电新能源展示大屏",
    categoryKey: "immersiveDisplay",
    tags: ["新能源", "大屏展示", "设备科普"],
    summary:
      "以高精度三维内容展示风机结构、运行状态和设备原理，适用于汇报展示与数字沙盘联动。"
  },
  {
    sourceIndex: 38,
    title: "XR消防多人交互体验系统",
    categoryKey: "arMr",
    tags: ["XR体验", "安全应急", "消防培训"],
    summary:
      "借助 XR 与多人协同机制，在虚拟火灾场景中开展灭火、演练与应急响应训练。",
    isRecommended: true,
    homeSection: "twin"
  },
  {
    sourceIndex: 39,
    title: "秦腔数字化传承及保护全息戏曲展示平台",
    categoryKey: "immersiveDisplay",
    tags: ["全息展示", "非遗传承", "戏曲文化"],
    summary:
      "将全息戏曲展示、真人表演和数字化保护结合，用科技方式放大非遗传播效果。"
  },
  {
    sourceIndex: 40,
    title: "煤矿VR安全智能体验系统",
    categoryKey: "virtualSimulation",
    tags: ["VR体验", "安全应急", "煤矿培训"],
    summary:
      "通过沉浸式煤矿场景与 VR 蛋椅体验，还原开采过程与安全培训内容。"
  },
  {
    sourceIndex: 41,
    title: "生产工艺MR全息体验系统",
    categoryKey: "arMr",
    tags: ["MR互动", "工业展示", "全息体验"],
    summary:
      "通过 MR 与全息展示方式还原生产工艺流程，用互动体验提升工业展示与科普表达。"
  },
  {
    sourceIndex: 42,
    title: "中草药全息展示系统",
    categoryKey: "immersiveDisplay",
    tags: ["全息展示", "中医文化", "辅助教学"],
    summary:
      "借助镜面投影和全息成像技术，对中草药结构、特征与教学信息进行立体展示。"
  },
  {
    sourceIndex: 43,
    title: "CAVE-沉浸式虚拟现实显示平台",
    categoryKey: "immersiveDisplay",
    tags: ["CAVE", "沉浸展示", "多通道投影"],
    summary:
      "基于多通道投影构建大空间沉浸显示环境，适配交通、装备、建筑与科研展示。"
  },
  {
    sourceIndex: 44,
    title: "碗幕-MR沉浸式虚拟现实显示系统",
    categoryKey: "immersiveDisplay",
    tags: ["碗幕显示", "MR互动", "沉浸展示"],
    summary:
      "通过碗幕形态与 MR 叠加营造包裹式视听体验，适用于大型沉浸展示场景。"
  },
  {
    sourceIndex: 45,
    title: "纱幕全息投影",
    categoryKey: "immersiveDisplay",
    tags: ["纱幕投影", "文旅演艺", "夜游场景"],
    summary:
      "结合投影、灯光和纱幕成像，构建兼具故事表达与夜游打卡效果的沉浸式演艺装置。"
  },
  {
    sourceIndex: 46,
    title: "VR桃花源记",
    categoryKey: "immersiveDisplay",
    tags: ["VR体验", "文旅文博", "沉浸叙事"],
    summary:
      "以三维场景还原《桃花源记》意境，通过 VR 方式打造可漫游、可交互的文化体验内容。"
  }
];
