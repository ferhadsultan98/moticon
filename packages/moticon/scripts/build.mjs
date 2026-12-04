/**
 * Build using tsc alone — no esbuild, no bundler.
 *
 * esbuild has a persistent, version-independent bug on Linux CI (confirmed
 * on both Vercel and Netlify, across esbuild 0.28.2 and 0.25.9, with a
 * bare esbuild.build() call and no tsup in between): it throws "Cannot
 * read file src/icons/package.json" while resolving this package's icon
 * imports. Never reproduces on Windows. Root cause undetermined, but
 * consistent enough across versions that it's not a one-off regression —
 * so this build does not use esbuild at all. tsc compiles every source
 * file to its own output file (no bundling); each icon stays its own module,
 * so bundlers tree-shake down to the icons a project imports.
 *
 * Output layout:
 *   dist/index.js  registry.js  3d.js        ESM entries (+ .d.ts / .d.cts)
 *   dist/icons/  core/  three/               ESM modules they import
 *   dist/index.cjs registry.cjs 3d.cjs       CommonJS entries, which load
 *   dist/cjs/...                             a CommonJS copy of the same tree
 */

import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distDir = join(root, "dist");
const esmDir = join(distDir, ".esm");
const cjsDir = join(distDir, "cjs");

const ENTRIES = ["index", "registry", "3d", "scenes"];
const TREES = ["icons", "core", "three", "scenes"];
/** Entries that hold React components: they need the "use client" directive. */
const CLIENT_ENTRIES = ["index", "3d", "scenes"];

function run(cmd) {
  execSync(cmd, { cwd: root, stdio: "inherit" });
}

// Node's ESM loader requires explicit extensions on relative imports, but tsc
// with moduleResolution "bundler" omits them. Rewrite `from "./foo"` (and
// `import("./foo")`) to "./foo.js", or "./foo/index.js" for folders.
function addJsExtensions(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      addJsExtensions(full);
      continue;
    }
    if (!entry.name.endsWith(".js")) continue;
    const content = readFileSync(full, "utf-8");
    const rewritten = content.replace(/(from\s+|import\()(["'])(\.\.?\/[^"']+)\2/g, (match, lead, quote, spec) => {
      if (/\.(js|json)$/.test(spec)) return match;
      const target = join(dirname(full), spec);
      const resolved = existsSync(`${target}.js`)
        ? `${spec}.js`
        : existsSync(join(target, "index.js"))
          ? `${spec}/index.js`
          : `${spec}.js`;
      return `${lead}${quote}${resolved}${quote}`;
    });
    if (rewritten !== content) writeFileSync(full, rewritten);
  }
}

function prependUseClient(path) {
  const content = readFileSync(path, "utf-8");
  if (!content.startsWith('"use client"')) writeFileSync(path, `"use client";\n${content}`);
}

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

// ESM: declarations + .js in one pass, then fix relative specifiers.
run(`npx tsc --project tsconfig.json --outDir "${esmDir}" --declaration --module esnext --moduleResolution bundler`);
addJsExtensions(esmDir);

// CJS: same sources compiled to CommonJS, no declarations (the ESM ones serve both).
run(
  `npx tsc --project tsconfig.json --outDir "${cjsDir}" --declaration false --module commonjs --moduleResolution node --verbatimModuleSyntax false`
);
// The package root says "type": "module"; mark this subtree as CommonJS.
cpSync(join(__dirname, "pkg-type-cjs.json"), join(cjsDir, "package.json"));

// Lift the ESM tree to dist/ so dist/index.js imports ./icons/Bell.js etc.
for (const tree of TREES) cpSync(join(esmDir, tree), join(distDir, tree), { recursive: true });
for (const name of ENTRIES) {
  cpSync(join(esmDir, `${name}.js`), join(distDir, `${name}.js`));
  cpSync(join(esmDir, `${name}.d.ts`), join(distDir, `${name}.d.ts`));
  cpSync(join(esmDir, `${name}.d.ts`), join(distDir, `${name}.d.cts`));
  // The CommonJS entry is a thin pointer into the CommonJS tree.
  writeFileSync(join(distDir, `${name}.cjs`), `module.exports = require("./cjs/${name}.js");\n`);
}
rmSync(esmDir, { recursive: true, force: true });

for (const name of CLIENT_ENTRIES) {
  prependUseClient(join(distDir, `${name}.js`));
  prependUseClient(join(distDir, `${name}.cjs`));
  prependUseClient(join(cjsDir, `${name}.js`));
}

console.log(`Built ${ENTRIES.join(", ")} (ESM + CJS) with ${TREES.join(", ")} in dist/`);
