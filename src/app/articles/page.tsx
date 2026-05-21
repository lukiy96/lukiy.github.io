"use client";

import { Button, Card, Icon } from "animal-island-ui";
import { PageHeader } from "@/components/PageHeader";
import { articles } from "@/data/site";

export default function ArticlesPage() {
  return (
    <section className="section page-stack">
      <PageHeader
        title="漂流瓶文章"
        description="这里记录产品观点、案例复盘、方法模板、行业观察和创作随笔。文章不是动态更新，而是产品判断的沉淀。"
      />
      <div className="bottle-grid">
        {articles.map((article) => (
          <Card key={article.title} color={article.color} className="bottle-card">
            <Icon name="icon-chat" size={32} />
            <p className="eyebrow">{article.category} / {article.status} / {article.readingTime}</p>
            <h3>{article.title}</h3>
            <strong>{article.point}</strong>
            <p>{article.summary}</p>
            <div className="tag-row">
              {article.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <Button type="default">阅读</Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
