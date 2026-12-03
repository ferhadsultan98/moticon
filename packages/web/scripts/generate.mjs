/**
 * Writes src/icons/: one module per icon with the SVG nodes and motion of the
 * matching @moticon/react icon, so the web element plays the very same motion.
 * Generated on every build, not committed.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as icons from "@moticon/react";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "icons");
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });

const names = Object.keys(icons)
  .filter((name) => icons[name]?.motion && icons[name]?.nodes)
  .sort();
for (const name of names) {
  const { nodes, motion, levels } = icons[name];
  const data = { name, nodes, motion, ...(levels ? { levels } : {}) };
  writeFileSync(
    join(dir, `${name}.ts`),
    `import type { MoticonData } from "../types.js";\n\nexport const ${name}: MoticonData = ${JSON.stringify(data)};\n`
  );
}
writeFileSync(join(dir, "index.ts"), names.map((n) => `export { ${n} } from "./${n}.js";`).join("\n") + "\n");
// Every icon in one module, for @moticon/web/all.
writeFileSync(
  join(dir, "all-data.ts"),
  `import type { MoticonData } from "../types.js";\n\nexport const ALL_ICONS: MoticonData[] = ${JSON.stringify(
    names.map((name) => {
      const { nodes, motion, levels } = icons[name];
      return { name, nodes, motion, ...(levels ? { levels } : {}) };
    })
  )};\n`
);
console.log(`@moticon/web: ${names.length} icons`);
