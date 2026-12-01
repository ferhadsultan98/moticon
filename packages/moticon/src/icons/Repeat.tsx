"use client";

import { createIcon } from "../core/createIcon";

export const Repeat = /* @__PURE__ */ createIcon(
  "Repeat",
  [
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }],
    ["path", { d: "m17 2 4 4-4 4" }],
    ["path", { d: "m7 22-4-4 4-4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0, 2], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6 },
      { nodes: [1, 3], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6 },
    ],
  }
);
