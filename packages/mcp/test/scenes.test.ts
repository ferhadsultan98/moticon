import { test } from "node:test";
import assert from "node:assert/strict";
import * as packageScenes from "@moticon/react/scenes";
import { scenes } from "../src/scenes.ts";

test("the scene list matches @moticon/react/scenes", () => {
  const exported = Object.keys(packageScenes)
    .filter((name) => name.startsWith("Scene"))
    .sort();
  assert.deepEqual(scenes.map((s) => s.name).sort(), exported);
});
