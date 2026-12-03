/**
 * Builds @moticon/lottie: every icon in @moticon/react as a Lottie JSON file.
 *
 *   lottie/<Name>.json   one animation per icon (24 x 24, 60 fps)
 *   index.json           the list: name, mode, markers, frames, category, tags
 *
 * The output only depends on the icons, so building twice gives the same files.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as icons from "@moticon/react";
import { iconRegistry } from "@moticon/react/registry";
import { FPS, iconToLottie } from "./lib/to-lottie.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "lottie");
const reactPkg = join(dirname(createRequire(import.meta.url).resolve("@moticon/react")), "..", "package.json");
const { version } = JSON.parse(readFileSync(reactPkg, "utf8"));

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const meta = new Map(iconRegistry.map((entry) => [entry.name, entry]));
const names = Object.keys(icons)
  .filter((name) => icons[name]?.motion && icons[name]?.nodes)
  .sort();

const list = [];
for (const name of names) {
  const animation = iconToLottie(name, icons[name]);
  writeFileSync(join(outDir, `${name}.json`), JSON.stringify(animation));
  const info = meta.get(name);
  list.push({
    name,
    file: `lottie/${name}.json`,
    mode: icons[name].motion.mode,
    frames: animation.op,
    markers: Object.fromEntries(animation.markers.map((m) => [m.cm, [m.tm, m.tm + m.dr]])),
    ...(info ? { category: info.category, tags: info.tags } : {}),
  });
}

writeFileSync(
  join(root, "index.json"),
  // One icon per line: small, and still easy to read and diff.
  [
    "{",
    `  "source": ${JSON.stringify(`@moticon/react@${version}`)},`,
    `  "fps": ${FPS},`,
    `  "size": 24,`,
    `  "colorSlot": "color",`,
    `  "icons": [`,
    list.map((entry) => `    ${JSON.stringify(entry)}`).join(",\n"),
    "  ]",
    "}",
    "",
  ].join("\n")
);

const written = readdirSync(outDir).length;
if (written !== names.length) throw new Error(`Expected ${names.length} files, wrote ${written}`);
console.log(`@moticon/lottie: ${written} animations`);
