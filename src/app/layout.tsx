import type { Metadata } from "next";
import "animal-island-ui/style";
import "@/styles/globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kiy 的小岛",
  description: "AI Agent、无人机智能飞控、教育科技、医疗智能与内容创作的个人能力小岛。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
