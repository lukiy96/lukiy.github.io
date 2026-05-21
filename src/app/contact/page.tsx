"use client";

import { Button, Card, Icon } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { contacts } from "@/data/site";

export default function ContactPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="登岛联系"
        description="如果你也在探索 AI Agent、智能设备、产品系统或内容创作，欢迎来岛上坐坐。"
      />
      <div className="contact-grid">
        {contacts.map((item) => (
          <Card key={item.label} color={item.color} className="contact-card">
            <Icon name={item.icon} size={34} />
            <p className="eyebrow">{item.label}</p>
            <h3>{item.value}</h3>
          </Card>
        ))}
      </div>
      <Card color="app-green" className="contact-cta">
        <h2>欢迎交流 AI Agent、无人机智能调度、教育科技与内容创作。</h2>
        <Button type="primary" size="large">预约登岛</Button>
      </Card>
    </section>
  );
}
