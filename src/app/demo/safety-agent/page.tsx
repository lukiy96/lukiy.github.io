"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button, Card } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { ProductNote } from "@/components/ProductNote";
import { safetyScenarios, safetySteps, type SafetyScenario } from "@/data/demos";

type Analysis = {
  score: number;
  level: "低风险" | "中风险" | "高风险";
  levelClass: string;
  risks: string[];
  actions: string[];
  note: string;
};

function analyzeSafety(input: SafetyScenario): Analysis {
  const risks: string[] = [];
  const actions: string[] = [];
  let score = 12;

  if (input.altitude > 100) {
    score += 34;
    risks.push(`飞行高度 ${input.altitude}m 超过当前区域建议限高 100m。`);
    actions.push("建议降低任务高度到 80m 或重新选择航线。");
  }

  if (input.battery < 35) {
    score += 32;
    risks.push(`当前电量 ${input.battery}% 不足以完成任务并保留返航余量。`);
    actions.push("阻断起飞，建议更换电量大于 60% 的可用设备。");
  } else if (input.battery < 50) {
    score += 14;
    risks.push(`当前电量 ${input.battery}% 偏低，需要缩短任务范围。`);
    actions.push("建议缩短航线或增加返航确认节点。");
  }

  if (input.nearbyMission) {
    score += 22;
    risks.push("周边存在执行中的无人机任务，预计航线可能发生空间冲突。");
    actions.push("触发多机冲突校验，必要时错峰执行或调整点位。");
  }

  if (input.nearNoFlyZone) {
    score += 30;
    risks.push("目标区域靠近禁飞区边界，存在误入风险。");
    actions.push("强制执行禁飞区避让，并转人工确认边界。");
  }

  if (input.nearAirport) {
    score += 18;
    risks.push("目标区域位于机场 5km 风险范围，需要额外校验。");
    actions.push("转人工确认作业许可与空域安全。");
  }

  if (input.weather === "warning") {
    score += 40;
    risks.push("天气状态为警告，当前条件不适合执行飞行任务。");
    actions.push("阻断起飞，等待天气恢复到安全阈值。");
  } else if (input.weather === "remind") {
    score += 14;
    risks.push("天气状态为提醒，建议谨慎飞行。");
    actions.push("允许继续规划，但执行前需要展示风险提示。");
  }

  if (risks.length === 0) {
    risks.push("未命中高风险规则，当前任务可进入确认流程。");
    actions.push("生成任务表单，等待用户确认后执行。");
  }

  const level = score >= 70 ? "高风险" : score >= 35 ? "中风险" : "低风险";
  const levelClass = score >= 70 ? "high" : score >= 35 ? "medium" : "low";

  return {
    score: Math.min(score, 100),
    level,
    levelClass,
    risks,
    actions,
    note: "本次结论由“规则校验 + Agent 研判”联合生成。强规则负责底线，Agent 负责组合场景判断。"
  };
}

export default function SafetyAgentDemoPage() {
  const [scenario, setScenario] = useState<SafetyScenario>(safetyScenarios[0]);
  const [activeStep, setActiveStep] = useState(0);
  const [hasRun, setHasRun] = useState(true);

  const analysis = useMemo(() => analyzeSafety(scenario), [scenario]);

  function applyScenario(next: SafetyScenario) {
    setScenario(next);
    setActiveStep(0);
    setHasRun(false);
  }

  function updateScenario(patch: Partial<SafetyScenario>) {
    setScenario((current) => ({ ...current, ...patch }));
    setHasRun(false);
  }

  function runAnalysis() {
    setHasRun(true);
    setActiveStep(0);
    safetySteps.forEach((_, index) => {
      window.setTimeout(() => setActiveStep(index), index * 260);
    });
  }

  const riskToggles = [
    { key: "nearbyMission" as const, label: "周边任务", description: "多机航线需错峰" },
    { key: "nearNoFlyZone" as const, label: "靠近禁飞区", description: "边界必须人工确认" },
    { key: "nearAirport" as const, label: "机场 5km 风险", description: "校验作业许可" }
  ];

  return (
    <section className="section page-stack demo-page">
      <PageHeader
        title="安全管理智能体 · 风险研判台"
        description="用轻量交互证明：安全管理不是一段说明文字，而是规则、设备、地图和 Agent 共同工作的研判系统。"
      />

      <ProductNote>{analysis.note}</ProductNote>

      <div className="scenario-row">
        {safetyScenarios.map((item) => (
          <Button key={item.id} type={scenario.id === item.id ? "primary" : "default"} onClick={() => applyScenario(item)}>
            {item.name}
          </Button>
        ))}
      </div>

      <div className="demo-console">
        <Card color="app-yellow" className="demo-panel">
          <h2>任务输入</h2>
          <label>
            机场
            <select value={scenario.airport} onChange={(event) => updateScenario({ airport: event.target.value })}>
              <option>机场 A</option>
              <option>机场 B</option>
              <option>机场 C</option>
            </select>
          </label>
          <label>
            无人机
            <select value={scenario.drone} onChange={(event) => updateScenario({ drone: event.target.value })}>
              <option>无人机 1</option>
              <option>无人机 2</option>
              <option>无人机 3</option>
            </select>
          </label>
          <label>
            任务类型
            <select value={scenario.taskType} onChange={(event) => updateScenario({ taskType: event.target.value })}>
              <option>园区巡检</option>
              <option>智拍搜索</option>
              <option>前往点位</option>
              <option>应急侦察</option>
            </select>
          </label>
          <label>
            目标区域
            <input value={scenario.targetArea} onChange={(event) => updateScenario({ targetArea: event.target.value })} />
          </label>
          <div className="input-grid">
            <label>
              飞行高度
              <input type="number" value={scenario.altitude} onChange={(event) => updateScenario({ altitude: Number(event.target.value) })} />
            </label>
            <label>
              当前电量
              <input type="number" value={scenario.battery} onChange={(event) => updateScenario({ battery: Number(event.target.value) })} />
            </label>
          </div>
          <div className="toggle-list" aria-label="风险条件开关">
            {riskToggles.map((toggle) => (
              <button
                key={toggle.key}
                type="button"
                className={scenario[toggle.key] ? "risk-toggle is-active" : "risk-toggle"}
                aria-pressed={scenario[toggle.key]}
                onClick={() => updateScenario({ [toggle.key]: !scenario[toggle.key] })}
              >
                <span>{toggle.label}</span>
                <small>{toggle.description}</small>
              </button>
            ))}
          </div>
          <Button type="primary" size="large" onClick={runAnalysis}>开始分析</Button>
        </Card>

        <Card color="app-blue" className="demo-panel">
          <h2>智能体分析流程</h2>
          <div className="analysis-steps">
            {safetySteps.map((step, index) => (
              <div key={step} className={index <= activeStep && hasRun ? "is-done" : ""}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card color={analysis.levelClass === "high" ? "warm-peach-pink" : analysis.levelClass === "medium" ? "app-yellow" : "app-green"} className="demo-panel result-panel">
          <h2>研判结果</h2>
          <div className={`risk-score risk-score--${analysis.levelClass}`}>
            <strong>{analysis.score}</strong>
            <span>{analysis.level}</span>
          </div>
          <h3>风险项</h3>
          <ul className="clean-list">
            {analysis.risks.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h3>建议动作</h3>
          <ul className="clean-list">
            {analysis.actions.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="demo-actions">
            <Button type={analysis.levelClass === "high" ? "default" : "primary"}>
              {analysis.levelClass === "high" ? "阻断起飞" : "生成任务表单"}
            </Button>
            <Button type="dashed">转人工确认</Button>
          </div>
        </Card>
      </div>

      <Link href="/demo/flight-command">
        <Button type="default">继续体验一句话飞控</Button>
      </Link>
    </section>
  );
}
