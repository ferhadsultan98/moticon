/**
 * Compares every Lottie file with its React icon, frame by frame, in headless
 * Chrome. Run it before a release that changes motion or the converter:
 *
 *   npm run check:visual --workspace=@moticon/lottie
 *   npm run check:visual --workspace=@moticon/lottie -- Bell ArrowRight   (only these)
 *
 * Needs Chrome or Edge. Set CHROME_PATH if it isn't found. Takes about 15 minutes.
 * Fails if any icon differs by more than MAX_DIFFERENCE at any frame.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { build } from "esbuild";
import * as icons from "@moticon/react";
import { iconToLottie } from "./lib/to-lottie.mjs";

/** Share of ink allowed to differ at a frame. Anti-aliasing alone stays under 0.03. */
const MAX_DIFFERENCE = 0.12;
const PORT = 5599;
const DEBUG_PORT = 9399;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const work = mkdtempSync(join(tmpdir(), "moticon-lottie-check-"));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");
  return found;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

try {
  // 1. The page: every icon's Lottie data, the fake clock, and the bundled check.
  const data = {};
  for (const [name, icon] of Object.entries(icons)) if (icon?.motion && icon?.nodes) data[name] = iconToLottie(name, icon);
  writeFileSync(join(work, "lottie.json"), JSON.stringify(data));
  writeFileSync(
    join(work, "index.html"),
    '<!doctype html><meta charset="utf-8"><script src="clock.js"></script>' +
      '<div id="react" style="position:absolute;left:-9999px"></div>' +
      '<div id="lottie" style="position:absolute;left:-9999px"></div><script src="page.js"></script>'
  );
  writeFileSync(join(work, "clock.js"), readFileSync(join(root, "visual-check", "clock.js")));
  await build({
    entryPoints: [join(root, "visual-check", "page.jsx")],
    bundle: true,
    outfile: join(work, "page.js"),
    format: "iife",
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
    // One copy of React and Motion for the page and the icons.
    alias: Object.fromEntries(
      ["react", "react-dom", "motion"].map((pkg) => [pkg, dirname(require.resolve(`${pkg}/package.json`))])
    ),
    logLevel: "warning",
  });

  // 2. Serve it.
  const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json" };
  const server = createServer((req, res) => {
    const file = join(work, req.url === "/" ? "index.html" : req.url.slice(1).split("?")[0]);
    if (!file.startsWith(work) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "content-type": types[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream" });
    res.end(readFileSync(file));
  });
  await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

  // 3. Run it in headless Chrome over the DevTools protocol.
  const chrome = spawn(
    findChrome(),
    [
      "--headless=new",
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${join(work, "profile")}`,
      "--no-first-run",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      `http://127.0.0.1:${PORT}/`,
    ],
    { stdio: "ignore" }
  );
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(500);
    try {
      const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
      target = list.find((t) => t.type === "page" && t.url.includes(String(PORT)));
    } catch {
      // Chrome is still starting.
    }
  }
  if (!target) throw new Error("Headless Chrome did not start.");
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener("open", resolve));
  const evaluate = (expression) =>
    new Promise((resolve) => {
      socket.addEventListener("message", (event) => {
        const message = JSON.parse(event.data);
        if (message.id === 1) resolve(message.result);
      });
      socket.send(
        JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } })
      );
    });
  await sleep(2000);
  console.log(`Comparing ${process.argv.length > 2 ? process.argv.length - 2 : Object.keys(data).length} icons frame by frame…`);
  const started = Date.now();
  const only = process.argv.slice(2);
  const result = await evaluate(`runVisualCheck(${JSON.stringify(only)})`);
  socket.close();
  chrome.kill();
  server.close();
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));

  const rows = result.result.value;
  const failed = rows.filter((row) => row.max > MAX_DIFFERENCE);
  const average = rows.reduce((sum, row) => sum + row.mean, 0) / rows.length;
  console.log(`Done in ${Math.round((Date.now() - started) / 1000)} s. Average difference ${(average * 100).toFixed(2)}%.`);
  console.log("Largest differences:");
  for (const row of rows.slice(0, 10)) {
    console.log(`  ${row.name.padEnd(20)} ${(row.max * 100).toFixed(1)}% at frame ${row.worstFrame} of ${row.frames}`);
  }
  if (failed.length) {
    console.error(`\n${failed.length} icon(s) differ by more than ${MAX_DIFFERENCE * 100}%: ${failed.map((r) => r.name).join(", ")}`);
    process.exitCode = 1;
  } else {
    console.log(`\nAll ${rows.length} icons match their React version.`);
  }
} finally {
  await sleep(500);
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
