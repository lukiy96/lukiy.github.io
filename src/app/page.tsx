"use client";

import Link from "next/link";
import { Button, Card, Divider, Icon, Time, Typewriter } from "animal-island-ui";
import { AbilityMap } from "@/components/AbilityMap";
import { PageHeader } from "@/components/PageHeader";
import { ProductNote } from "@/components/ProductNote";
import {
  abilityIslands,
  coreClaim,
  featuredProjects,
  islandProgress,
  productPrinciples,
  safetyCaseStudy
} from "@/data/site";
import { demoHighlights } from "@/data/demos";

export default function Home() {
  return (
    <>
      <section className="hero section">
        <div className="hero__content">
          <div className="hero__time">
            <Time />
          </div>
          <h1>欢迎来到 Kiy 的智能体小岛</h1>
          <p className="hero__lead">
            <Typewriter speed={18}>
              一个持续进化的个人产品空间。我专注于把 AI Agent、智能设备与复杂业务场景，设计成可理解、可执行、可验证、可迭代的产品系统。
            </Typewriter>
          </p>
          <p className="hero__intro">
            {coreClaim}
          </p>
          <div className="hero__actions">
            <Link href="/projects">
              <Button type="primary" size="large">参观作品小屋</Button>
            </Link>
            <Link href="/agent-lab">
              <Button type="default" size="large">进入智能体实验室</Button>
            </Link>
            <Link href="/articles">
              <Button type="dashed" size="large">读一封漂流瓶</Button>
            </Link>
          </div>
        </div>
        <div className="hero__island" aria-hidden="true">
          <div className="island-map">
            {abilityIslands.slice(0, 5).map((item, index) => (
              <span key={item.title} className={`island-pin island-pin--${index + 1}`}>
                <Icon name={item.icon} size={30} />
              </span>
            ))}
            <div className="island-core">
              <Icon name="icon-map" size={70} />
              <strong>Kiy Island</strong>
            </div>
          </div>
        </div>
      </section>

      <Divider type="wave-yellow" />

      <section className="section section--compact">
        <div className="system-band">
          <div>
            <PageHeader
              title="我的产品主张"
              description="我更关心系统如何被理解、执行、验证和迭代，而不是单点功能是否足够好看。"
            />
            <div className="principle-list">
              {productPrinciples.map((item, index) => (
                <Card key={item} color={index === 1 ? "app-blue" : index === 2 ? "app-yellow" : "app-teal"} className="principle-card">
                  <strong>0{index + 1}</strong>
                  <p>{item}</p>
                </Card>
              ))}
            </div>
          </div>
          <div className="progress-panel">
            <h3>小岛建设进度</h3>
            <div className="metric-grid">
              {islandProgress.map((item) => (
                <Card key={item.label} color={item.color} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <PageHeader
          title="我的能力地图"
          description="把产品能力、Agent 系统、智能设备与内容表达拆成六座可探索的小岛。"
        />
        <AbilityMap />
      </section>

      <section className="section section--compact">
        <PageHeader
          title="正在运行的 Demo"
          description="用可交互的小型产品模块证明：观点可以被拆成流程，流程可以被验证，验证结果可以被复盘。"
        />
        <div className="demo-highlight-grid">
          {demoHighlights.map((demo) => (
            <Card key={demo.title} color={demo.color} className="demo-highlight-card">
              <div>
                <p className="eyebrow">本周实验中的产品能力</p>
                <h3>{demo.title}</h3>
                <p>{demo.description}</p>
              </div>
              <div className="tag-row">
                {demo.metrics.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <Link href={demo.href}>
                <Button type="primary">立即体验</Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="section section--compact">
        <PageHeader
          title="重点推荐：安全管理智能体"
          description="它是最能体现产品专家视角的案例：先定义风险，再建模规则，再让 Agent 进入可控处置闭环。"
        />
        <ProductNote>{safetyCaseStudy.productNote}</ProductNote>
        <div className="feature-grid feature-grid--focus">
          {featuredProjects.slice().reverse().map((project) => (
            <Card key={project.name} color={project.color} className="feature-card">
              <div className="feature-card__icon">
                <Icon name={project.icon} size={34} />
              </div>
              <h3>{project.name}</h3>
              <p>{project.positioning}</p>
              <div className="mini-field">
                <span>问题定义</span>
                <p>{project.problem}</p>
              </div>
              <div className="tag-row">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
