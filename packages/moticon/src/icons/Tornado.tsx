"use client";

import { createIcon } from "../core/createIcon";

export const Tornado = /* @__PURE__ */ createIcon(
  "Tornado",
  [
    ["path", { d: "M21 4H3" }],
    ["path", { d: "M18 8H6" }],
    ["path", { d: "M19 12H9" }],
    ["path", { d: "M16 16h-6" }],
    ["path", { d: "M11 20H9" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6, delay: 0 },
      { nodes: [1], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6, delay: 0.06 },
      { nodes: [2], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6, delay: 0.12 },
      { nodes: [3], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6, delay: 0.18 },
      { nodes: [4], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6, delay: 0.24 },
    ],
  }
);
