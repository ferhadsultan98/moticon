/**
 * Builds the Figma plugin into dist/: manifest.json, code.js and ui.html with
 * every icon (at rest, as SVG) and every scene inlined, so the plugin works
 * offline and needs no network access.
 *
 * In Figma's desktop app: Plugins → Development → Import plugin from manifest…
 * and pick dist/manifest.json.
 */
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as icons from "@moticon/react";
import { iconRegistry } from "@moticon/react/registry";
import * as scenes from "@moticon/react/scenes";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const escape = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The icon's nodes at rest; a toggle's hidden second state is left out. */
function body(icon) {
  const hidden = new Set();
  for (const part of icon.motion.parts) {
    const from = part.from ?? {};
    if (from.opacity === 0 || from.pathLength === 0 || from.scale === 0) {
      (part.nodes === "all" ? icon.nodes.map((_, i) => i) : part.nodes).forEach((i) => hidden.add(i));
    }
  }
  return icon.nodes
    .filter((_, i) => !hidden.has(i))
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}="${escape(v)}"`).join(" ")}/>`)
    .join("");
}

const meta = new Map(iconRegistry.map((m) => [m.name, m]));
const iconData = Object.keys(icons)
  .filter((name) => icons[name]?.motion && icons[name]?.nodes)
  .sort()
  .map((name) => {
    const m = meta.get(name);
    return { name, category: m?.category ?? "Miscellaneous", tags: [...(m?.tags ?? []), ...(m?.aliases ?? []).map((a) => a.toLowerCase())], body: body(icons[name]) };
  });

const sceneData = Object.entries(scenes)
  .filter(([name, scene]) => name.startsWith("Scene") && scene?.layers)
  .map(([name, scene]) => ({
    name,
    label: name.replace(/^Scene/, "").replace(/([a-z])([A-Z])/g, "$1 $2"),
    tags: name.replace(/^Scene/, "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(" "),
    layers: scene.layers.map((l) => ({
      icon: l.icon.displayName,
      x: l.x,
      y: l.y,
      size: l.size,
      tone: l.tone ?? "main",
      ...(l.strokeWidth ? { strokeWidth: l.strokeWidth } : {}),
    })),
  }));

const ui = readFileSync(join(root, "src", "ui.html"), "utf8").replace(
  "/*__DATA__*/ null",
  JSON.stringify({ icons: iconData, scenes: sceneData }).replace(/</g, "\\u003c")
);
writeFileSync(join(dist, "ui.html"), ui);
copyFileSync(join(root, "src", "code.js"), join(dist, "code.js"));
writeFileSync(
  join(dist, "manifest.json"),
  JSON.stringify(
    {
      name: "moticon",
      id: "moticon-icons",
      api: "1.0.0",
      main: "code.js",
      ui: "ui.html",
      editorType: ["figma", "figjam"],
      documentAccess: "dynamic-page",
      networkAccess: { allowedDomains: ["none"] },
    },
    null,
    2
  ) + "\n"
);
console.log(`Figma plugin: ${iconData.length} icons, ${sceneData.length} scenes -> dist/`);
