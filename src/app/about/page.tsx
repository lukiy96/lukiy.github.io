"use client";

import { Card, Divider } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { ProductNote } from "@/components/ProductNote";
import { profile } from "@/data/site";

export default function AboutPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="岛主档案"
        description="一个把 AI Agent、无人机、产品系统和内容表达连接起来的产品人。"
      />

      <Card color="app-yellow" className="profile-card">
        <p className="eyebrow">岛主：Kiy Lu</p>
        <h2>{profile.identity}</h2>
        <p>{profile.statement}</p>
      </Card>

      <ProductNote>{profile.productLine}</ProductNote>

      <Divider type="line-teal" />

      <div className="triangle-grid">
        {profile.triangle.map((item) => (
          <Card key={item.title} color={item.color} className="triangle-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Card>
        ))}
      </div>

      <div className="split-grid">
        <Card color="app-green" className="content-card">
          <h3>我关注的问题</h3>
          <div className="question-stack">
            {profile.questions.map((item) => (
              <div key={item.question} className="question-item">
                <strong>{item.question}</strong>
                <p>实践方向：{item.practice}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card color="app-blue" className="content-card">
          <h3>能力标签</h3>
          <div className="capability-group-list">
            {profile.capabilityGroups.map((group) => (
              <div key={group.title}>
                <strong>{group.title}</strong>
                <div className="tag-row tag-row--large">
                  {group.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
