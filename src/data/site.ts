import type { CardColor, IconName } from "animal-island-ui";

export type Color = CardColor;

export type AbilityIsland = {
  title: string;
  description: string;
  tags: string[];
  action: string;
  href: string;
  color: Color;
  icon: IconName;
};

export type Project = {
  name: string;
  positioning: string;
  problem: string;
  solution: string;
  metrics: string[];
  status: string;
  tradeoff: string;
  tags: string[];
  color: Color;
  icon: IconName;
};

export const coreClaim =
  "Kiy 专注于把 AI Agent、智能设备与复杂业务场景，设计成可理解、可执行、可验证、可迭代的产品系统。";

export const productPrinciples = [
  "Agent 的核心不是对话，而是任务闭环。",
  "无人机智能飞控的难点不是起飞，而是语义、地图、资源和安全规则的协同。",
  "产品方法论的价值不是模板，而是帮助复杂系统持续迭代。"
];

export const islandProgress = [
  { label: "产品实验", value: "12+", color: "app-yellow" as Color },
  { label: "Agent 案例", value: "5", color: "app-teal" as Color },
  { label: "方法模板", value: "8", color: "app-green" as Color },
  { label: "深度案例", value: "1", color: "warm-peach-pink" as Color },
  { label: "内容文章", value: "持续更新", color: "app-pink" as Color }
];

export const profile = {
  identity: "高级产品经理 / AI Agent 产品设计者 / 具身智能与无人机智能调度探索者 / 内容创作者",
  statement:
    "我是 Kiy，一名长期研究 AI 产品与智能体系统的产品经理。我更关心 AI 如何进入业务流程，成为可被配置、可被验证、可被接管的执行系统。",
  productLine:
    "从 AI 营销、教育科技、医疗智能，到无人机与具身智能，我一直在做一件事：把复杂业务拆解成可理解、可执行、可迭代的产品系统。",
  questions: [
    {
      question: "如何让 AI 从“回答问题”走向“完成任务”？",
      practice: "把 Agent 拆成意图识别、参数补全、任务规划、工具调用、风险校验和结果复盘。"
    },
    {
      question: "如何让无人机、机器人、摄像头等设备拥有可调度、可协同、可解释的智能？",
      practice: "用地图知识、设备状态、任务规则和安全边界建立统一的调度模型。"
    },
    {
      question: "如何把复杂业务需求转化为清晰、可落地、可迭代的产品系统？",
      practice: "从问题定义开始，沉淀数据结构、流程状态、指标口径和下一步迭代路径。"
    }
  ],
  triangle: [
    { title: "业务理解", description: "判断真实任务、角色边界、组织流程和交付约束。", color: "app-yellow" as Color },
    { title: "产品系统", description: "把需求建模成对象、状态、流程、指标和迭代机制。", color: "app-blue" as Color },
    { title: "AI Agent", description: "把模型能力接入工具、规则、安全和反馈闭环。", color: "app-teal" as Color }
  ],
  capabilityGroups: [
    { title: "产品能力", tags: ["需求分析", "PRD", "路线图", "指标设计", "数据闭环"] },
    { title: "AI 能力", tags: ["Agent", "RAG", "Workflow", "Prompt", "工具调用"] },
    { title: "场景能力", tags: ["无人机", "教育科技", "医疗智能", "内容创作"] }
  ]
};

export const abilityIslands: AbilityIsland[] = [
  {
    title: "智能体中枢岛",
    description: "把目标、规则、工具和反馈组织成可执行的 Agent 闭环。",
    tags: ["Agent", "RAG", "Workflow", "工具调用", "自动处置"],
    action: "进入实验室",
    href: "/agent-lab",
    color: "app-teal",
    icon: "icon-variant"
  },
  {
    title: "飞控指挥岛",
    description: "把语义、地图、设备资源和安全规则合并为无人机任务系统。",
    tags: ["无人机", "地图选区", "多机调度", "语音飞控"],
    action: "看飞控项目",
    href: "/projects",
    color: "app-blue",
    icon: "icon-helicopter"
  },
  {
    title: "产品方法岛",
    description: "用问题定义、系统建模和指标验证替代单次需求交付。",
    tags: ["PRD", "路线图", "指标", "复盘"],
    action: "看方法手册",
    href: "/playground",
    color: "app-yellow",
    icon: "icon-design"
  },
  {
    title: "教育科技岛",
    description: "把学生档案、分班规则和评价体系做成可解释的业务系统。",
    tags: ["SIS", "学生档案", "分班引擎", "评价系统"],
    action: "看教育产品",
    href: "/projects",
    color: "app-green",
    icon: "icon-critterpedia"
  },
  {
    title: "医疗智能岛",
    description: "让问诊路径、知识库和风险提示进入可控的辅助决策流程。",
    tags: ["AI 问诊", "医生助手", "知识库", "风险提示"],
    action: "看医疗产品",
    href: "/projects",
    color: "warm-peach-pink",
    icon: "icon-chat"
  },
  {
    title: "内容创作岛",
    description: "把表达能力当成产品能力：选题、叙事、反馈和长期迭代。",
    tags: ["小红书", "绘本", "故事", "IP 内容"],
    action: "读漂流瓶",
    href: "/articles",
    color: "app-pink",
    icon: "icon-camera"
  }
];

const agentProjects: Project[] = [
  {
    name: "御行智飞端侧智能",
    positioning: "面向无人机、机器人、机器狗、监控设备的端侧智能决策大脑。",
    problem: "传统飞巡依赖人工观察与云端回传，动态目标识别和现场响应慢。",
    solution: "在端侧引入视觉理解、聚焦智拍、云台协同和结果归档，让设备在飞行中完成感知与动作决策。",
    metrics: ["识别延迟", "目标锁定率", "智拍有效率", "日志完整度"],
    status: "核心能力沉淀中",
    tradeoff: "端侧能力优先处理实时感知和动作闭环，复杂策略仍交给云端 Agent 做统一调度。",
    tags: ["端侧 Agent", "VLM", "智拍", "云台协同"],
    color: "app-teal",
    icon: "icon-camera"
  },
  {
    name: "枢控智能体",
    positioning: "云端无人机智能调度与语音飞控平台。",
    problem: "用户用业务语言表达任务，但飞控系统需要标准化设备、点位、航线、动作和安全参数。",
    solution: "将自然语言转成任务表单，连接地图知识、设备资源、航线规划、OpenAPI 和任务确认机制。",
    metrics: ["意图解析准确率", "任务表单补全率", "航线生成时长", "确认节点覆盖率"],
    status: "产品化迭代中",
    tradeoff: "一句话飞控不追求直接起飞，而是先把任务变成可确认、可修改、可追踪的结构化对象。",
    tags: ["语音调度", "地图知识", "OpenAPI", "航线保存"],
    color: "app-blue",
    icon: "icon-helicopter"
  },
  {
    name: "安全管理智能体",
    positioning: "面向多机飞行、高度限制、电量风险、禁飞区的主动预警与处置系统。",
    problem: "飞行风险往往散落在天气、地图、设备、电量、任务和多机空间关系里，靠人工事后发现太晚。",
    solution: "用规则引擎做硬约束，用 Agent 做上下文研判和处置建议，把风险前置到任务生成和执行过程中。",
    metrics: ["高风险阻断率", "误报率", "人工确认时长", "处置闭环率"],
    status: "旗舰 Case Study",
    tradeoff: "安全能力不应该完全依赖大模型，而应该采用规则引擎 + Agent 研判的组合方式。",
    tags: ["安全规则", "风险研判", "多机冲突", "自动处置"],
    color: "warm-peach-pink",
    icon: "icon-map"
  }
];

export const featuredProjects = agentProjects;

export const projectGroups = [
  {
    key: "agent",
    label: "AI Agent 与具身智能",
    projects: agentProjects
  },
  {
    key: "uav",
    label: "无人机与智能飞控",
    projects: agentProjects.slice(1)
  },
  {
    key: "edu",
    label: "教育科技",
    projects: [
      {
        name: "AI 学生档案生成系统",
        positioning: "基于模板解析和字段映射的学生档案自动生成系统。",
        problem: "学校档案填报高度重复，模板字段不统一，人工处理成本高且易出错。",
        solution: "解析上传模板，建立字段映射和学生选择流程，批量生成可下载档案。",
        metrics: ["字段识别率", "批量生成成功率", "人工填表节省时间"],
        status: "MVP 可用",
        tradeoff: "先保证模板解析和字段映射可控，再扩展更多自动排版和内容生成能力。",
        tags: ["文档生成", "字段映射", "批处理"],
        color: "app-green",
        icon: "icon-critterpedia"
      },
      {
        name: "分班引擎",
        positioning: "基于多维约束进行学生分班算法建模与结果解释。",
        problem: "分班不仅是平均人数，还要同时平衡学业、性别、特殊规则和班级公平性。",
        solution: "把分班约束参数化，输出均衡性指标和可解释的分班结果。",
        metrics: ["均衡性评分", "规则命中率", "人工调整次数"],
        status: "规则建模中",
        tradeoff: "不追求一次生成绝对最优，而是提供可解释、可调整、可复盘的结果。",
        tags: ["约束建模", "可解释", "教育数据"],
        color: "app-yellow",
        icon: "icon-design"
      }
    ] satisfies Project[]
  },
  {
    key: "medical",
    label: "医疗智能",
    projects: [
      {
        name: "智能问诊系统",
        positioning: "面向 C 端自助问诊和医生助手双场景的问诊产品。",
        problem: "用户表达症状不结构化，医生需要快速获取有效摘要和风险线索。",
        solution: "设计症状采集、问诊路径、知识库引用、风险提示和问诊摘要。",
        metrics: ["症状采集完整度", "摘要可用率", "风险提示召回率"],
        status: "方案沉淀中",
        tradeoff: "医疗 AI 应优先做辅助归纳和风险提示，不替代医生做最终诊断。",
        tags: ["AI 问诊", "知识库", "医生助手"],
        color: "app-pink",
        icon: "icon-chat"
      }
    ] satisfies Project[]
  },
  {
    key: "content",
    label: "内容创作",
    projects: [
      {
        name: "豆子 IP 内容创作",
        positioning: "围绕儿童绘本风内容、故事表达和社媒图文建立持续创作项目。",
        problem: "内容创作容易停留在灵感表达，缺少稳定选题、角色资产和反馈机制。",
        solution: "把 IP 人设、选题库、图文模板和用户反馈沉淀为可复用内容系统。",
        metrics: ["选题产出频率", "互动反馈", "系列化完成度"],
        status: "长期更新",
        tradeoff: "内容创作不是产品工作的补充，而是训练判断、叙事和用户感知的长期机制。",
        tags: ["IP", "小红书", "绘本"],
        color: "app-pink",
        icon: "icon-camera"
      }
    ] satisfies Project[]
  }
];

export const safetyCaseStudy = {
  title: "产品深度案例：安全管理智能体",
  productNote: "安全管理智能体不应该完全依赖大模型，而应该采用规则引擎 + Agent 研判的组合方式。",
  sections: [
    { title: "问题背景", content: "飞行风险来自高度、天气、电量、禁飞区、机场周边、多机空间冲突等多个系统，单靠人工监控容易滞后。" },
    { title: "产品目标", content: "把风险从事后记录前移到任务生成、确认和执行过程，做到可解释阻断、可追踪告警、可复盘处置。" },
    { title: "核心能力", content: "高度风险预判、多机空间冲突检测、低电量返航、禁飞/限高区校验、机场周边 5km 风险判断、定时巡检告警。" },
    { title: "工作流", content: "任务输入 → 地图/设备/天气校验 → 风险分级 → 阻断或确认 → 执行动作 → 状态回写 → 复盘指标。" },
    { title: "关键产品取舍", content: "规则引擎负责硬安全边界，Agent 负责场景解释、处置建议和多步骤协同，所有设备控制保留人工确认和接管路径。" },
    { title: "验证指标", content: "高风险阻断率、误报率、人工确认时长、告警处置闭环率、失败兜底覆盖率。" },
    { title: "下一步迭代", content: "加入风险评分、告警降噪、跨设备协同处置和历史复盘数据，形成持续优化的安全策略库。" }
  ],
  workflow: ["事件/任务", "规则校验", "Agent 研判", "人工确认", "设备执行", "复盘回写"]
};

export const agentLayers = [
  { name: "感知层", description: "接收文本、语音、图像、视频、设备状态。", color: "app-blue" as Color, icon: "icon-camera" as IconName },
  { name: "理解层", description: "识别意图、抽取参数、判断上下文。", color: "app-teal" as Color, icon: "icon-chat" as IconName },
  { name: "规划层", description: "拆解任务、生成步骤、匹配资源。", color: "app-yellow" as Color, icon: "icon-map" as IconName },
  { name: "执行层", description: "调用 API、控制设备、触发工作流。", color: "app-green" as Color, icon: "icon-diy" as IconName },
  { name: "反馈层", description: "返回结果、异常告警、任务复盘。", color: "warm-peach-pink" as Color, icon: "icon-miles" as IconName }
];

export const agentProductFlow = ["用户目标", "意图识别", "参数补全", "任务规划", "风险校验", "工具调用", "执行反馈"];

export const agentCases = [
  { name: "无人机 Agent", description: "把自然语言任务转为航线规划、设备调用、状态监控和任务回传，重点解决意图解析、参数确认与安全边界。" },
  { name: "展厅讲解机器人 Agent", description: "围绕讲解路线、访客问题、展项知识库和现场状态，实现可被运营配置的讲解与接待流程。" },
  { name: "安全管理 Agent", description: "持续检查高度、电量、禁飞区、多机空间关系和机场周边风险，在风险发生前给出处置建议或触发工作流。" },
  { name: "处置智能体", description: "根据事件类型和业务规则自动选择通知、派单、记录、复核等动作，并保留人工确认节点。" },
  { name: "知识库问答 Agent", description: "把 RAG 检索、引用校验、答案边界和人工兜底放进同一个产品闭环，而不只追求单轮回答。" }
];

export const labProjects = [
  {
    name: "无人机自动驾驶 MVP",
    stage: "验证中",
    demoHref: "/demo/flight-command",
    validationQuestion: "无人机能否从自然语言或地图选区进入自动航线规划、目标识别跟踪、任务执行与安全回传闭环？",
    mvpScope: "选区/点位飞行、AI 识别跟踪、自动航线规划、任务确认、飞行日志。",
    acceptance: "区域任务 30 秒内生成航线；高风险动作必须进入确认节点；目标跟踪产生可复盘记录。",
    boundary: "不允许模型绕过禁飞区、低电量和人工接管规则。",
    color: "app-blue" as Color,
    icon: "icon-helicopter" as IconName
  },
  {
    name: "御行智飞端侧智能",
    stage: "核心能力沉淀",
    validationQuestion: "端侧算力盒能否实时处理视觉流，并把识别、聚焦、云台协同和智拍结果连成闭环？",
    mvpScope: "端侧 VLM、目标搜寻、聚焦模式、画面分析、智拍结果归档。",
    acceptance: "目标识别、锁定、丢失提示和智拍归档可被连续复盘。",
    boundary: "端侧只做实时感知和动作执行，跨设备策略交给云端调度。",
    color: "app-teal" as Color,
    icon: "icon-camera" as IconName
  },
  {
    name: "枢控智能体调度中心",
    stage: "产品化迭代",
    demoHref: "/demo/flight-command",
    validationQuestion: "云端 Agent 能否把用户任务转成标准化飞控任务，并完成设备选择、航线保存和接口调用？",
    mvpScope: "语音调度、地图知识、航线保存、设备告警、OpenAPI。",
    acceptance: "20 条典型指令核心字段解析准确率 90% 以上。",
    boundary: "一句话飞控默认先生成任务表单，不直接越过确认起飞。",
    color: "app-green" as Color,
    icon: "icon-map" as IconName
  },
  {
    name: "事件处置智能体",
    stage: "深度案例",
    demoHref: "/demo/safety-agent",
    validationQuestion: "事件中心、Hooks 规则和处置智能体能否把感知/飞控事件转成可执行协同方案？",
    mvpScope: "事件中心、Hooks 配置、自动处置、喊话联动、人工复核。",
    acceptance: "可疑车辆、摆摊车、低电量接力 3 个场景可跑通。",
    boundary: "自动处置必须受告警上限、间隔、复核和失败兜底约束。",
    color: "warm-peach-pink" as Color,
    icon: "icon-variant" as IconName
  }
];

export const riskBoundaries = [
  "低风险任务可自动执行。",
  "高风险任务必须人工确认。",
  "设备控制类任务必须保留中止和接管路径。",
  "模型输出不能直接越过安全规则。"
];

export const mvpValidationPlan = [
  {
    phase: "1. 任务意图到任务表单",
    objective: "验证自然语言能稳定解析为设备、地点、目标、动作、模式和风险约束。",
    checks: ["支持 @ 指定设备", "识别 POI/AOI 与地图记忆", "生成任务表单", "缺参数时追问", "确认后才执行"],
    success: "20 条典型指令中，核心字段解析准确率达到 90% 以上，且高风险动作 100% 进入确认节点。"
  },
  {
    phase: "2. 地图选区与航线生成",
    objective: "验证用户绘制区域/点位后，系统能生成可执行或可保存的航线资产。",
    checks: ["绘制区域/点位", "同步地图记忆", "周界搜寻", "点位筛选", "保存航线/立即执行"],
    success: "区域任务可在 30 秒内生成航线；禁飞区、限高区、作业区规则能正确拦截或规避。"
  },
  {
    phase: "3. 端侧识别与智拍闭环",
    objective: "验证无人机实时视频流中的目标识别、框选、聚焦、跟踪与结果归档能力。",
    checks: ["人/车/船目标开关", "识别框与标签", "右击锁定跟踪", "目标丢失提示", "聚焦智拍结果入日志"],
    success: "目标可被持续跟踪并产生可复盘图片/视频；丢失、遮挡、误识别都有明确反馈。"
  },
  {
    phase: "4. 安全告警与自动阻断",
    objective: "验证任务执行前与执行中的安全校验，避免低电量、恶劣天气、禁飞区和多机冲突。",
    checks: ["雨量提醒/警告", "低电量禁飞", "返航电量预留", "多机同点位冲突", "机场周边风险"],
    success: "警告级风险 100% 阻断起飞或关键控制；提醒级风险只提示不阻断，并可查看原因。"
  },
  {
    phase: "5. 事件 Hooks 与协同处置",
    objective: "验证感知/飞控事件能通过规则命中、任务拆解、设备调度、结果回写形成闭环。",
    checks: ["事件接入", "规则命中", "动作链生成", "无人机/摄像头协同", "人工复核与状态回写"],
    success: "可疑车辆、摆摊车、低电量接力 3 个场景可跑通；每一步都有操作记录和失败兜底。"
  }
];

export const mvpArchitecture = [
  "输入层：自然语言、ASR 语音、地图绘制、实时视频、设备状态、事件中心。",
  "理解层：意图识别、参数抽取、上下文记忆、POI/AOI 匹配、目标类型识别。",
  "规划层：航线规划、周界搜寻、点位筛选、设备选择、安全规则校验。",
  "执行层：OpenAPI 调用、飞控指令、智拍/聚焦/跟踪、喊话器、摄像头联动。",
  "反馈层：任务面板、TTS 播报、事件状态、飞行日志、巡检报告与复盘数据。"
];

export const promptExample = `你是无人机任务意图识别 Agent。
目标：将用户自然语言转成可确认的飞行任务草案。

输入：
- 用户指令
- 当前设备状态
- 地图点位与禁飞区
- 业务规则

输出：
1. 任务意图
2. 关键参数
3. 风险校验结果
4. 需要用户确认的问题
5. 可执行任务 JSON

规则：
- 缺少关键参数时先追问，不直接执行。
- 涉及限高、低电量、禁飞区、多机冲突时必须标记风险。
- 所有设备控制动作必须经过确认节点。`;

export const articles = [
  {
    title: "Agent 产品不是聊天框",
    category: "产品观点",
    point: "Agent 产品的起点不是拟人对话，而是业务目标和执行闭环。",
    summary: "从目标理解、任务拆解、工具调用、风险校验和闭环反馈重新定义 Agent 产品。",
    readingTime: "6 分钟",
    status: "精选",
    tags: ["Agent", "产品观"],
    color: "app-teal" as Color
  },
  {
    title: "一句话飞控背后的产品拆解",
    category: "案例复盘",
    point: "一句话飞控不是一句话起飞，而是从语义到飞控任务的结构化转换。",
    summary: "自然语言到飞行任务之间，需要意图识别、参数解析、航线规划与任务确认。",
    readingTime: "8 分钟",
    status: "整理中",
    tags: ["无人机", "语音飞控"],
    color: "app-blue" as Color
  },
  {
    title: "安全管理智能体为什么必须前置？",
    category: "行业观察",
    point: "风险管理如果只在事故后记录，就不再是产品能力。",
    summary: "把限高、电量、禁飞区、多机冲突和天气告警放进任务生成前的安全闭环。",
    readingTime: "7 分钟",
    status: "精选",
    tags: ["安全", "无人机", "Agent"],
    color: "warm-peach-pink" as Color
  },
  {
    title: "从 PRD 到可迭代系统",
    category: "方法模板",
    point: "PRD 的价值不是描述页面，而是定义对象、状态、流程、指标和迭代路径。",
    summary: "把复杂业务需求拆成可协作、可验证、可持续迭代的产品结构。",
    readingTime: "9 分钟",
    status: "可复用",
    tags: ["PRD", "需求分析"],
    color: "app-yellow" as Color
  },
  {
    title: "内容创作也是产品能力",
    category: "创作随笔",
    point: "长期表达能力，本质上是在训练选题判断、用户感知和反馈迭代。",
    summary: "长期表达、选题设计、IP 叙事和用户反馈，都是产品人可以复用的能力。",
    readingTime: "5 分钟",
    status: "更新中",
    tags: ["小红书", "IP"],
    color: "app-pink" as Color
  }
];

export const methodAssets = [
  {
    title: "需求拆解方法",
    scenario: "复杂业务从一句需求进入产品设计前。",
    problem: "需求容易被直接翻译成页面，缺少问题定义和边界判断。",
    output: "问题定义表、角色流程、对象状态表。",
    status: "常用模板",
    color: "app-yellow" as Color,
    icon: "icon-design" as IconName
  },
  {
    title: "Agent 产品设计方法",
    scenario: "从聊天能力升级到业务执行系统。",
    problem: "Agent 容易停留在回答层，无法稳定调用工具完成任务。",
    output: "Agent 能力模型、工具清单、风险确认规则。",
    status: "持续迭代",
    color: "app-teal" as Color,
    icon: "icon-variant" as IconName
  },
  {
    title: "无人机任务建模方法",
    scenario: "自然语言、地图选区和飞控任务之间需要转换。",
    problem: "设备、点位、航线、动作和安全规则分散在不同系统。",
    output: "任务表单、航线参数、设备选择规则。",
    status: "项目实战",
    color: "app-blue" as Color,
    icon: "icon-helicopter" as IconName
  },
  {
    title: "安全风险研判方法",
    scenario: "设备控制、飞行任务、事件处置等高风险场景。",
    problem: "模型判断不可直接替代硬规则，必须有阻断、确认和接管路径。",
    output: "风险分级表、阻断规则、人工确认策略。",
    status: "重点沉淀",
    color: "warm-peach-pink" as Color,
    icon: "icon-map" as IconName
  },
  {
    title: "Prompt 模板",
    scenario: "知识库问答、意图识别、数据总结、安全研判。",
    problem: "Prompt 如果不绑定输入、输出和约束，就难以复用。",
    output: "角色定义、输入结构、输出 JSON、边界规则。",
    status: "可复制",
    color: "app-teal" as Color,
    icon: "icon-chat" as IconName
  },
  {
    title: "PRD 模板",
    scenario: "功能进入评审和研发协作前。",
    problem: "只写功能说明会遗漏验收标准、异常状态和指标口径。",
    output: "需求背景、方案说明、交互规则、验收标准。",
    status: "常用模板",
    color: "app-yellow" as Color,
    icon: "icon-critterpedia" as IconName
  },
  {
    title: "交互说明模板",
    scenario: "对话式产品、地图工具、任务面板等复杂交互。",
    problem: "交互逻辑如果只靠原型，很难说明状态切换和异常处理。",
    output: "状态机、入口出口、反馈文案、异常兜底。",
    status: "整理中",
    color: "app-green" as Color,
    icon: "icon-diy" as IconName
  },
  {
    title: "产品验证指标库",
    scenario: "MVP 做完后需要判断是否进入下一轮迭代。",
    problem: "没有指标就无法区分“做完了”和“验证有效”。",
    output: "体验指标、效率指标、安全指标、业务指标。",
    status: "持续扩展",
    color: "app-blue" as Color,
    icon: "icon-miles" as IconName
  }
];

export const contacts = [
  { label: "邮箱", value: "your-email@example.com", color: "app-yellow" as Color, icon: "icon-chat" as IconName },
  { label: "GitHub", value: "github.com/kiylu", color: "app-blue" as Color, icon: "icon-diy" as IconName },
  { label: "小红书", value: "Kiy 的内容岛", color: "app-pink" as Color, icon: "icon-camera" as IconName },
  { label: "微信", value: "wechat-placeholder", color: "app-green" as Color, icon: "icon-chat" as IconName }
];
