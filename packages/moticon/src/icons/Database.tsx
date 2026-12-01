"use client";

import { createIcon } from "../core/createIcon";

export const Database = /* @__PURE__ */ createIcon(
  "Database",
  [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.5 },
      { nodes: [2], to: { y: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 0.5, delay: 0.08 },
    ],
  }
);
