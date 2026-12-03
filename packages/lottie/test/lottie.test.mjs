import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as icons from "@moticon/react";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const index = JSON.parse(readFileSync(join(root, "index.json"), "utf8"));
const load = (name) => JSON.parse(readFileSync(join(root, "lottie", `${name}.json`), "utf8"));
const iconNames = Object.keys(icons).filter((n) => icons[n]?.motion && icons[n]?.nodes);

test("every icon has a Lottie file and an index entry", () => {
  const files = readdirSync(join(root, "lottie")).map((f) => f.replace(/\.json$/, ""));
  assert.deepEqual(files.sort(), [...iconNames].sort());
  assert.deepEqual(index.icons.map((i) => i.name).sort(), [...iconNames].sort());
});

/** Walks every shape item in a Lottie shape list. */
function* walk(items) {
  for (const item of items) {
    yield item;
    if (item.ty === "gr") yield* walk(item.it);
  }
}

function checkProperty(prop, where) {
  assert.ok(prop && (prop.a === 0 || prop.a === 1), `${where}: animated flag`);
  if (prop.a === 0) return;
  assert.ok(Array.isArray(prop.k) && prop.k.length > 1, `${where}: keyframes`);
  for (let i = 1; i < prop.k.length; i++) assert.ok(prop.k[i].t > prop.k[i - 1].t, `${where}: increasing times`);
  for (const key of prop.k.slice(0, -1)) {
    if (key.h === 1) continue;
    assert.ok(key.o && key.i, `${where}: eased segment`);
  }
}

test("every file is a well-formed 24x24 Lottie with markers and a color slot", () => {
  for (const entry of index.icons) {
    const anim = load(entry.name);
    assert.equal(anim.w, 24);
    assert.equal(anim.h, 24);
    assert.equal(anim.fr, 60);
    assert.equal(anim.ip, 0);
    assert.ok(anim.op > 1, `${entry.name}: has frames`);
    assert.equal(anim.layers.length, 1);
    assert.equal(anim.layers[0].op, anim.op);
    assert.deepEqual(anim.slots.color.p.k, [0, 0, 0, 1]);

    const names = anim.markers.map((m) => m.cm);
    if (entry.mode === "hold") assert.deepEqual(names, ["in", "out"], entry.name);
    else assert.deepEqual(names, ["play"], entry.name);
    const last = anim.markers[anim.markers.length - 1];
    assert.equal(last.tm + last.dr, anim.op, `${entry.name}: markers cover the animation`);

    let painted = 0;
    for (const item of walk(anim.layers[0].shapes)) {
      if (item.ty === "st" || item.ty === "fl") {
        painted++;
        assert.equal(item.c.sid, "color", `${entry.name}: paint uses the color slot`);
      }
      if (item.ty === "sh") checkProperty(item.ks, `${entry.name} path`);
      if (item.ty === "tm") checkProperty(item.e, `${entry.name} trim`);
      if (item.ty === "tr") for (const k of ["a", "p", "s", "r", "o", "sk", "sa"]) checkProperty(item[k], `${entry.name} ${k}`);
    }
    assert.ok(painted > 0, `${entry.name}: draws something`);
  }
});

test("frame 0 shows the icon at rest and the motion ends at rest", () => {
  for (const entry of index.icons) {
    const anim = load(entry.name);
    const icon = icons[entry.name];
    // Parts with their own resting values (a toggle's hidden second state) start hidden.
    const hiddenAtRest = icon.motion.parts.some((p) => p.from);
    for (const item of walk(anim.layers[0].shapes)) {
      const animated = [];
      if (item.ty === "tm" && item.e.a === 1) animated.push(["trim", item.e, [100]]);
      if (item.ty === "tr" && item.o.a === 1) animated.push(["opacity", item.o, [100]]);
      if (item.ty === "tr" && item.s.a === 1) animated.push(["scale", item.s, [100, 100]]);
      for (const [what, prop, full] of animated) {
        const first = prop.k[0].s;
        assert.deepEqual(prop.k[prop.k.length - 1].s, first, `${entry.name}: ${what} ends where it starts`);
        if (!hiddenAtRest) assert.deepEqual(first, full, `${entry.name}: ${what} at rest on frame 0`);
      }
    }
  }
});

test("hold icons go into their pose on 'in' and back on 'out'", () => {
  for (const entry of index.icons.filter((i) => i.mode === "hold")) {
    const anim = load(entry.name);
    const [inMarker, outMarker] = anim.markers;
    assert.equal(inMarker.tm, 0);
    assert.equal(outMarker.tm, inMarker.dr, entry.name);
  }
});

test("the build is deterministic", async () => {
  const { iconToLottie } = await import("../scripts/lib/to-lottie.mjs");
  for (const name of ["Bell", "Heart", "Battery", "ToggleLeft", "Candle"]) {
    assert.deepEqual(JSON.parse(JSON.stringify(iconToLottie(name, icons[name]))), load(name));
  }
});
