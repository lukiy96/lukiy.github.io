"use client";

import Link from "next/link";
import { Button, Card, CodeBlock, Collapse, Icon, Tabs } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import {
  agentCases,
  agentLayers,
  agentProductFlow,
  labProjects,
  mvpArchitecture,
  mvpValidationPlan,
  promptExample,
  riskBoundaries
} from "@/data/site";

export default function AgentLabPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="Agent Lab"
        description="把 AI Agent、无人机自动驾驶、御行智飞和枢控调度拆成可以验证的产品实验。"
      />

      <Card color="app-teal" className="statement-card">
        <h2>Agent 不是聊天框，而是业务执行系统。</h2>
        <p>
          这里重点验证无人机从“听懂任务”到“自主规划、感知跟踪、执行处置、回写复盘”的最小闭环。产品化重点不是模型能不能回答，而是它能不能在规则边界内稳定完成业务动作。
        </p>
      </Card>

      <div className="agent-flow">
        {agentProductFlow.map((step, index) => (
          <span key={step}>
            {step}
            {index < agentProductFlow.length - 1 && <b>→</b>}
          </span>
        ))}
      </div>

      <div className="lab-project-grid">
        {labProjects.map((project) => (
          <Card key={project.name} color={project.color} className="lab-project-card">
            <div className="project-card__top">
              <Icon name={project.icon} size={34} />
              <div>
                <p className="eyebrow">{project.stage}</p>
                <h3>{project.name}</h3>
              </div>
            </div>
            <div className="lab-fields">
              <div>
                <span>要验证的问题</span>
                <p>{project.validationQuestion}</p>
              </div>
              <div>
                <span>MVP 范围</span>
                <p>{project.mvpScope}</p>
              </div>
              <div>
                <span>验收标准</span>
                <p>{project.acceptance}</p>
              </div>
              <div>
                <span>风险边界</span>
                <p>{project.boundary}</p>
              </div>
            </div>
            {"demoHref" in project && project.demoHref && (
              <Link href={project.demoHref}>
                <Button type="default">体验 Demo</Button>
              </Link>
            )}
          </Card>
        ))}
      </div>

      <div className="layer-grid">
        {agentLayers.map((layer) => (
          <Card key={layer.name} color={layer.color} className="layer-card">
            <Icon name={layer.icon} size={30} />
            <h3>{layer.name}</h3>
            <p>{layer.description}</p>
          </Card>
        ))}
      </div>

      <Card color="warm-peach-pink" className="risk-card">
        <h2>风险与边界</h2>
        <div className="risk-grid">
          {riskBoundaries.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </Card>

      <Tabs
        shadow
        leafAnimation={false}
        defaultActiveKey="mvp"
        items={[
          {
            key: "mvp",
            label: "MVP 验证方案",
            children: (
              <div className="mvp-panel">
                <div className="mvp-architecture">
                  <h3>验证架构</h3>
                  <ul className="clean-list">
                    {mvpArchitecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="mvp-step-list">
                  {mvpValidationPlan.map((step) => (
                    <Card key={step.phase} color="default" className="mvp-step">
                      <h3>{step.phase}</h3>
                      <p>{step.objective}</p>
                      <div className="tag-row">
                        {step.checks.map((check) => (
                          <span key={check}>{check}</span>
                        ))}
                      </div>
                      <strong>验收：{step.success}</strong>
                    </Card>
                  ))}
                </div>
              </div>
            )
          },
          {
            key: "cases",
            label: "典型 Agent 案例",
            children: (
              <div className="collapse-stack">
                {agentCases.map((item, index) => (
                  <Collapse
                    key={item.name}
                    question={item.name}
                    answer={item.description}
                    defaultExpanded={index === 0}
                  />
                ))}
              </div>
            )
          },
          {
            key: "prompt",
            label: "Prompt 与 Skill",
            children: <CodeBlock code={promptExample} />
          }
        ]}
      />
    </section>
  );
}
