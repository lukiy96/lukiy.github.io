export type SafetyScenario = {
  id: string;
  name: string;
  description: string;
  airport: string;
  drone: string;
  taskType: string;
  targetArea: string;
  altitude: number;
  battery: number;
  nearbyMission: boolean;
  nearNoFlyZone: boolean;
  nearAirport: boolean;
  weather: "safe" | "remind" | "warning";
};

export const demoHighlights = [
  {
    title: "安全管理智能体 Demo",
    description: "模拟高度、电量、禁飞区、多机冲突与机场周边风险，输出阻断或处置建议。",
    href: "/demo/safety-agent",
    metrics: ["今日模拟研判 128 次", "高度冲突 / 电量不足 / 多机冲突", "规则校验 + Agent 研判"],
    color: "warm-peach-pink" as const
  },
  {
    title: "一句话飞控体验器",
    description: "输入一句飞控指令，查看意图识别、参数抽取、任务编排和安全校验。",
    href: "/demo/flight-command",
    metrics: ["自然语言输入", "自动任务拆解", "参数提取 / 风险校验"],
    color: "app-blue" as const
  }
];

export const safetyScenarios: SafetyScenario[] = [
  {
    id: "height",
    name: "高空限高冲突",
    description: "任务高度超过区域限高，需要阻断或降高。",
    airport: "机场 A",
    drone: "无人机 1",
    taskType: "园区巡检",
    targetArea: "上峰产业园",
    altitude: 120,
    battery: 68,
    nearbyMission: false,
    nearNoFlyZone: false,
    nearAirport: false,
    weather: "safe"
  },
  {
    id: "multi",
    name: "多机空间冲突",
    description: "目标区域已有周边任务，存在航线交汇风险。",
    airport: "机场 A",
    drone: "无人机 1",
    taskType: "智拍搜索",
    targetArea: "金润科技园 C 栋",
    altitude: 90,
    battery: 58,
    nearbyMission: true,
    nearNoFlyZone: false,
    nearAirport: false,
    weather: "safe"
  },
  {
    id: "battery",
    name: "低电量风险",
    description: "当前电量不足以完成任务并保留返航余量。",
    airport: "机场 B",
    drone: "无人机 2",
    taskType: "前往点位",
    targetArea: "园区北门",
    altitude: 80,
    battery: 27,
    nearbyMission: false,
    nearNoFlyZone: false,
    nearAirport: false,
    weather: "safe"
  },
  {
    id: "airport",
    name: "机场 5km 范围冲突",
    description: "目标区域靠近机场与禁飞边界，需要转人工确认。",
    airport: "机场 C",
    drone: "无人机 3",
    taskType: "应急侦察",
    targetArea: "临时处置点",
    altitude: 95,
    battery: 46,
    nearbyMission: true,
    nearNoFlyZone: true,
    nearAirport: true,
    weather: "remind"
  }
];

export const safetySteps = [
  "读取任务参数",
  "检查限高规则",
  "检查机场周边范围",
  "检查多机空间冲突",
  "检查电量返航余量",
  "风险分级",
  "输出处置建议"
];

export const flightExamples = [
  "帮我飞到金润科技园 C 栋，80 米高度找白色汽车，发现后拍照并返航。",
  "让无人机去上峰产业园四周巡检，搜索绿色车辆，发现后循环喊话请靠边停车。",
  "前往园区北门，70 米高度查看是否有人聚集，拍照后保存航线。",
  "调度机场 A 的无人机去临时处置点，检查摆摊车并录制 10 秒视频。"
];

export const flightPipeline = ["意图识别", "参数抽取", "任务编排", "安全校验", "执行摘要"];

export const promptTemplates = [
  {
    key: "uav",
    name: "UAV 意图识别",
    output: `你是无人机任务意图识别 Agent。
目标：将用户自然语言转成可确认的飞控任务草案。
输出：任务意图、关键参数、风险校验、追问项、任务 JSON。
规则：缺少设备、地点、高度或动作时先追问；涉及禁飞区、低电量、多机冲突时必须标记风险。`
  },
  {
    key: "safety",
    name: "安全研判 Agent",
    output: `你是安全管理智能体。
目标：基于任务参数、设备状态、地图规则和周边事件判断飞行风险。
输出：风险等级、命中规则、组合研判、建议动作、是否需要人工确认。
规则：强规则优先，模型不得覆盖禁飞、限高、低电量和人工接管要求。`
  },
  {
    key: "rag",
    name: "知识库问答",
    output: `你是知识库问答 Agent。
目标：基于检索证据回答问题，并说明信息来源。
输出：结论、引用依据、不确定项、建议追问。
规则：没有证据时明确说明，不编造答案。`
  }
];
