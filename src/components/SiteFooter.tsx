"use client";

import { Footer } from "animal-island-ui";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <strong>Kiy 的小岛</strong>
        <span>AI Agent / 无人机智能飞控 / 教育科技 / 医疗智能 / 内容创作</span>
      </div>
      <Footer type="sea" />
    </footer>
  );
}
