"use client";

import Link from "next/link";
import { Button, Card, Icon, Tabs } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { ProductNote } from "@/components/ProductNote";
import { projectGroups, safetyCaseStudy } from "@/data/site";

export default function ProjectsPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="作品小屋"
        description="不按时间线陈列，而按产品类型展示我如何把复杂需求变成可落地系统。"
      />
      <ProductNote>
        作品小屋不按时间线陈列，而按“问题定义、系统建模、验证指标、下一步迭代”组织项目。
      </ProductNote>
      <Tabs
        shadow
        leafAnimation={false}
        defaultActiveKey={projectGroups[0].key}
        items={projectGroups.map((group) => ({
          key: group.key,
          label: group.label,
          children: (
            <div className="project-grid">
              {group.projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          )
        }))}
      />

      <section className="case-study">
        <div className="case-study__header">
          <Icon name="icon-map" size={46} />
          <div>
            <h2>{safetyCaseStudy.title}</h2>
            <p>{safetyCaseStudy.productNote}</p>
            <Link href="/demo/safety-agent">
              <Button type="primary">进入模拟研判台</Button>
            </Link>
          </div>
        </div>
        <div className="flow-strip">
          {safetyCaseStudy.workflow.map((step, index) => (
            <span key={step}>
              {step}
              {index < safetyCaseStudy.workflow.length - 1 && <b>→</b>}
            </span>
          ))}
        </div>
        <div className="case-grid">
          {safetyCaseStudy.sections.map((section) => (
            <Card key={section.title} color={section.title.includes("取舍") || section.title.includes("指标") ? "app-yellow" : "default"} className="case-card">
              <h3>{section.title}</h3>
              <p>{section.content}</p>
            </Card>
          ))}
        </div>
      </section>
    </section>
  );
}
