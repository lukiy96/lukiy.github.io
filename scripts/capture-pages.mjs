import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const routes = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/projects", name: "projects" },
  { path: "/agent-lab", name: "agent-lab" },
  { path: "/articles", name: "articles" },
  { path: "/playground", name: "playground" },
  { path: "/contact", name: "contact" },
  { path: "/demo/safety-agent", name: "demo-safety-agent" },
  { path: "/demo/flight-command", name: "demo-flight-command" }
];

const viewports = [
  { suffix: "desktop", width: 1440, height: 1100, isMobile: false },
  { suffix: "mobile", width: 390, height: 844, isMobile: true }
];

const port = Number(process.env.SCREENSHOT_PORT || 3100);
const baseUrl = process.env.SCREENSHOT_BASE_URL || `http://127.0.0.1:${port}`;
const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, "-")
  .replace("T", "_")
  .slice(0, 19);
const outputDir = path.join(process.cwd(), "页面预览", timestamp);

async function waitForServer(url, timeoutMs = 45_000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function startServer() {
  if (process.env.SCREENSHOT_BASE_URL) return undefined;

  const child = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["next", "dev", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: process.cwd(),
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_TELEMETRY_DISABLED: "1"
      }
    }
  );

  return child;
}

async function captureAll() {
  await mkdir(outputDir, { recursive: true });

  const server = startServer();
  try {
    await waitForServer(baseUrl);

    const browser = await chromium.launch({ channel: "chrome", headless: true });
    const manifest = [];

    for (const viewport of viewports) {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        isMobile: viewport.isMobile,
        deviceScaleFactor: 1
      });

      for (const route of routes) {
        const url = `${baseUrl}${route.path}`;
        const fileName = `${route.name}-${viewport.suffix}.png`;
        const filePath = path.join(outputDir, fileName);

        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.waitForLoadState("load");
        await page.waitForTimeout(800);
        await page.screenshot({ path: filePath, fullPage: true });

        manifest.push({
          route: route.path,
          viewport: viewport.suffix,
          url,
          file: filePath
        });
      }

      await page.close();
    }

    await browser.close();
    await writeFile(
      path.join(outputDir, "manifest.json"),
      JSON.stringify({ capturedAt: new Date().toISOString(), baseUrl, pages: manifest }, null, 2)
    );

    console.log(`Saved page previews to ${outputDir}`);
  } finally {
    if (server) {
      server.kill("SIGTERM");
    }
  }
}

captureAll().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
