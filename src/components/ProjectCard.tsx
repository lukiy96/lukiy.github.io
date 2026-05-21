"use client";

import { Button, Card, Icon } from "animal-island-ui";
import type { Project } from "@/data/site";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card color={project.color} className="project-card">
      <div className="project-card__top">
        <Icon name={project.icon} size={34} />
        <div>
          <h3>{project.name}</h3>
          <p>{project.positioning}</p>
        </div>
      </div>
      <div className="project-fields">
        <div>
          <span>问题定义</span>
          <p>{project.problem}</p>
        </div>
        <div>
          <span>核心方案</span>
          <p>{project.solution}</p>
        </div>
        <div>
          <span>验证指标</span>
          <p>{project.metrics.join(" / ")}</p>
        </div>
        <div>
          <span>当前状态</span>
          <p>{project.status}</p>
        </div>
      </div>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <p className="tradeoff-text">{project.tradeoff}</p>
      <Button type="default">查看详情</Button>
    </Card>
  );
}
