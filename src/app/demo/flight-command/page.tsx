"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button, Card, CodeBlock, Icon } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { ProductNote } from "@/components/ProductNote";
import { flightExamples, flightPipeline } from "@/data/demos";

function parseCommand(command: string) {
  const height = command.match(/(\d+)\s*米/)?.[1] ?? "80";
  const target = command.includes("金润") ? "金润科技园 C 栋" : command.includes("上峰") ? "上峰产业园" : command.includes("北门") ? "园区北门" : "临时处置点";
  const object = command.includes("白色") ? "白色汽车" : command.includes("绿色") ? "绿色车辆" : command.includes("摆摊") ? "摆摊车" : command.includes("有人") ? "人员聚集" : "目标对象";
  const action = command.includes("喊话") ? "喊话" : command.includes("录制") || command.includes("视频") ? "录制视频" : "拍照";
  const ending = command.includes("保存航线") ? "保存航线" : command.includes("返航") ? "返航" : "等待确认";

  return {
    intent: ["飞行控制", "目标搜索", "智拍任务", ending],
    params: [
      ["目标点位", target],
      ["飞行高度", `${height}m`],
      ["搜索对象", object],
      ["执行动作", action],
      ["结束动作", ending]
    ],
    tasks: ["起飞准备", `飞往${target}`, "到点悬停", `启动智拍并搜索${object}`, `执行${action}`, ending],
    safety: Number(height) > 100 ? ["高度偏高，需要降高确认", "目标点位可达", "电量预估待确认"] : ["起飞高度校验通过", "目标点位可达", "电量充足", "空域规则通过"],
    json: JSON.stringify({ target, height: Number(height), object, action, ending, requireConfirm: true }, null, 2)
  };
}

export default function FlightCommandDemoPage() {
  const [command, setCommand] = useState(flightExamples[0]);
  const [activeStep, setActiveStep] = useState(4);
  const [hasRun, setHasRun] = useState(true);
  const parsed = useMemo(() => parseCommand(command), [command]);

  function parseTask() {
    setHasRun(true);
    setActiveStep(0);
    flightPipeline.forEach((_, index) => {
      window.setTimeout(() => setActiveStep(index), index * 280);
    });
  }

  return (
    <section className="section page-stack demo-page">
      <PageHeader
        title="一句话飞控体验器"
        description="把一句业务语言拆成意图、参数、动作、风险和执行摘要，展示 Agent 产品化的关键路径。"
      />

      <ProductNote>
        一句话飞控不是一句话直接起飞，而是先把自然语言变成可确认、可修改、可审计的任务对象。
      </ProductNote>

      <div className="command-layout">
        <Card color="app-blue" className="command-input">
          <h2>输入一句任务</h2>
          <textarea value={command} onChange={(event) => { setCommand(event.target.value); setHasRun(false); }} />
          <div className="scenario-row">
            {flightExamples.map((item, index) => (
              <Button key={item} type="default" onClick={() => { setCommand(item); setHasRun(false); }}>
                示例 {index + 1}
              </Button>
            ))}
          </div>
          <Button type="primary" size="large" onClick={parseTask}>解析任务</Button>
        </Card>

        <Card color="app-teal" className="command-flow">
          <h2>解析流程</h2>
          <div className="analysis-steps analysis-steps--horizontal">
            {flightPipeline.map((step, index) => (
              <div key={step} className={index <= activeStep && hasRun ? "is-done" : ""}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="command-result-grid">
        <Card color="app-teal" className="result-card">
          <Icon name="icon-chat" size={30} />
          <h3>意图识别</h3>
          <div className="tag-row">{parsed.intent.map((item) => <span key={item}>{item}</span>)}</div>
        </Card>
        <Card color="app-yellow" className="result-card">
          <Icon name="icon-design" size={30} />
          <h3>参数抽取</h3>
          <div className="param-table">
            {parsed.params.map(([label, value]) => (
              <p key={label}><span>{label}</span><strong>{value}</strong></p>
            ))}
          </div>
        </Card>
        <Card color="app-blue" className="result-card">
          <Icon name="icon-map" size={30} />
          <h3>任务编排</h3>
          <ol className="clean-list">
            {parsed.tasks.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </Card>
        <Card color="app-green" className="result-card">
          <Icon name="icon-miles" size={30} />
          <h3>安全校验</h3>
          <ul className="clean-list">
            {parsed.safety.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Card>
      </div>

      <Card color="default" className="execution-summary">
        <div>
          <h2>执行摘要</h2>
          <p>预计耗时 12 分钟，预计里程 1.8km。任务进入确认态，用户确认后才会调用飞控接口。</p>
        </div>
        <CodeBlock code={parsed.json} />
      </Card>

      <Link href="/demo/safety-agent">
        <Button type="default">进入安全研判台</Button>
      </Link>
    </section>
  );
}
