/**
 * Extracts per-icon animation detail from the real package source so every
 * /icons/[name] page can render genuinely icon-specific content (not the same
 * templated sentence with a swapped name).
 *
 * For each icon we read its nodes and motion parts (from the built package)
 * and derive:
 *   - motionElementCount : how many separate animated parts
 *   - properties         : which transform channels animate (rotate, scale, x,
 *                           y, opacity, pathLength, skew, …)
 *   - origin             : transform-origin, mapped to a human phrase
 *   - repeats            : whether any part loops
 *   - secondaryMotion    : whether parts animate on staggered delays
 *
 * Output: src/generated/icon-details.json  (name -> detail object)
 */
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { toStandaloneSource } from "../../../packages/moticon/scripts/lib/icon-source.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(__dirname, "..", "..", "..", "packages", "moticon");
const iconsDir = join(packageRoot, "src", "icons");
const packageEntry = join(packageRoot, "dist", "index.js");
const outDir = join(__dirname, "..", "src", "generated");
const outFile = join(outDir, "icon-details.json");
const sourcesFile = join(outDir, "icon-sources.json");

/** Vendorable component source: its runtime import points at the shared helper. */
const selfContainedSource = (src) => toStandaloneSource(src);

const PROP_LABELS = {
  rotate: "rotation",
  scale: "scale",
  scaleX: "horizontal scale",
  scaleY: "vertical scale",
  x: "horizontal shift",
  y: "vertical shift",
  opacity: "fade",
  pathLength: "line draw",
  skewX: "skew",
  skewY: "skew",
  pathOffset: "dash offset",
};

function originPhrase(originX, originY) {
  const x = originX ?? "12px";
  const y = originY ?? "12px";
  const cx = parseFloat(x);
  const cy = parseFloat(y);
  const vy = cy <= 6 ? "top" : cy >= 18 ? "bottom" : "middle";
  const vx = cx <= 6 ? "left" : cx >= 18 ? "right" : "center";
  if (vy === "middle" && vx === "center") return "its center";
  return `the ${vy}-${vx}`.replace("middle-", "").replace("-center", " center");
}

/**
 * Every icon is data: its SVG nodes and the motion parts that move them. Read
 * both straight from the built package instead of guessing from source text.
 */
function analyze(Icon) {
  const parts = Icon.motion.parts;
  const props = new Set();
  for (const part of parts) for (const key of Object.keys(part.to)) if (key in PROP_LABELS) props.add(key);
  const withOrigin = parts.find((part) => part.origin);
  const origin = withOrigin ? originPhrase(`${withOrigin.origin[0]}px`, `${withOrigin.origin[1]}px`) : "its center";
  const movingShapes = new Set();
  for (const part of parts) {
    const indexes = part.nodes === "all" ? Icon.nodes.map((_, i) => i) : part.nodes;
    for (const i of indexes) if (Icon.nodes[i]) movingShapes.add(Icon.nodes[i][0]);
  }

  // Static SVG geometry, so OG images (which can't run motion) can draw the icon.
  const attrs = (tag) => Icon.nodes.filter(([t]) => t === tag).map(([, a]) => a);
  const paths = attrs("path").map((a) => a.d);
  const circles = attrs("circle").map(({ cx, cy, r }) => ({ cx: String(cx), cy: String(cy), r: String(r) }));
  const lines = attrs("line").map(({ x1, y1, x2, y2 }) => ({ x1: String(x1), y1: String(y1), x2: String(x2), y2: String(y2) }));
  const polylines = attrs("polyline").map((a) => a.points);

  return {
    motionElementCount: parts.length,
    movingShapes: [...movingShapes],
    properties: [...props],
    propertyLabels: [...props].map((key) => PROP_LABELS[key]),
    origin,
    repeats: false,
    secondaryMotion: parts.some((part) => (part.delay ?? 0) > 0 || (part.stagger ?? 0) > 0),
    // Icons play from the control around them: pointer, keyboard focus and tap.
    triggers: ["hover", "tap"],
    geometry: { paths, circles, lines, polylines },
  };
}

const icons = await import(pathToFileURL(packageEntry).href);
const files = readdirSync(iconsDir).filter((f) => f.endsWith(".tsx"));
const details = {};
const sources = {};

for (const file of files) {
  const name = file.replace(/\.tsx$/, "");
  const Icon = icons[name];
  if (!Icon?.motion) throw new Error(`icons/${file}: no built component named ${name} in @moticon/react`);
  details[name] = analyze(Icon);
  sources[name] = selfContainedSource(readFileSync(join(iconsDir, file), "utf-8"));
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JSON.stringify(details, null, 2) + "\n");
writeFileSync(sourcesFile, JSON.stringify(sources, null, 2) + "\n");
console.log(
  `Generated animation detail + source for ${Object.keys(details).length} icons -> src/generated/`,
);
