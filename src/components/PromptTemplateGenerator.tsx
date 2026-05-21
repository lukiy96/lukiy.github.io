"use client";

import { useState } from "react";
import { Button, Card, CodeBlock, Icon } from "animal-island-ui";
import { promptTemplates } from "@/data/demos";

export function PromptTemplateGenerator() {
  const [activeKey, setActiveKey] = useState(promptTemplates[0].key);
  const active = promptTemplates.find((item) => item.key === activeKey) ?? promptTemplates[0];

  return (
    <Card color="app-teal" className="prompt-generator">
      <div className="prompt-generator__header">
        <Icon name="icon-chat" size={34} />
        <div>
          <p className="eyebrow">可立即试用</p>
          <h2>Prompt 模板生成器</h2>
          <p>选择一个业务场景，生成结构化 Prompt 骨架，强调输入、输出和边界规则。</p>
        </div>
      </div>
      <div className="scenario-row">
        {promptTemplates.map((template) => (
          <Button
            key={template.key}
            type={template.key === activeKey ? "primary" : "default"}
            onClick={() => setActiveKey(template.key)}
          >
            {template.name}
          </Button>
        ))}
      </div>
      <CodeBlock code={active.output} />
    </Card>
  );
}
