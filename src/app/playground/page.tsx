"use client";

import { Card, Icon } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { ProductNote } from "@/components/ProductNote";
import { PromptTemplateGenerator } from "@/components/PromptTemplateGenerator";
import { methodAssets } from "@/data/site";

export default function PlaygroundPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="产品方法手册"
        description="把需求拆解、Agent 设计、无人机任务建模和验证指标沉淀为可复用的方法资产。"
      />
      <ProductNote>
        方法手册不是资料夹，而是让复杂产品持续迭代的操作系统：每个方法都要有适用场景、解决问题和可复用产物。
      </ProductNote>
      <div className="workshop-grid">
        {methodAssets.map((item) => (
          <Card key={item.title} color={item.color} className="workshop-card">
            <Icon name={item.icon} size={36} />
            <p className="eyebrow">{item.status}</p>
            <h3>{item.title}</h3>
            <div className="method-fields">
              <div>
                <span>适用场景</span>
                <p>{item.scenario}</p>
              </div>
              <div>
                <span>解决的问题</span>
                <p>{item.problem}</p>
              </div>
              <div>
                <span>可复用产物</span>
                <p>{item.output}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <PromptTemplateGenerator />
    </section>
  );
}
