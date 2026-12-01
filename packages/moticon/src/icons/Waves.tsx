"use client";

import { createIcon } from "../core/createIcon";

export const Waves = /* @__PURE__ */ createIcon(
  "Waves",
  [
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0 },
      { nodes: [1], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0.1 },
      { nodes: [2], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0.2 },
    ],
  }
);
