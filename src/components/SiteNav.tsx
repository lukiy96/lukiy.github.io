"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "小岛首页" },
  { href: "/about", label: "岛主介绍" },
  { href: "/projects", label: "作品小屋" },
  { href: "/agent-lab", label: "智能体实验室" },
  { href: "/articles", label: "漂流瓶文章" },
  { href: "/playground", label: "灵感工坊" },
  { href: "/contact", label: "登岛联系" }
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="site-nav">
      <Link className="site-nav__brand" href="/">
        <span>Kiy</span>
        <strong>的小岛</strong>
      </Link>
      <nav aria-label="主导航">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "is-active" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
