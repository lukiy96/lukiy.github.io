"use client";

import { Cursor } from "animal-island-ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <Cursor>
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </Cursor>
  );
}
