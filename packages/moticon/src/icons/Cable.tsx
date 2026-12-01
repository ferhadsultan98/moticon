"use client";

import { createIcon } from "../core/createIcon";

export const Cable = /* @__PURE__ */ createIcon(
  "Cable",
  [
    ["path", { d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" }],
    ["path", { d: "M17 21v-2" }],
    ["path", { d: "M21 21v-2" }],
    ["path", { d: "M3 5V3" }],
    ["path", { d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" }],
    ["path", { d: "M7 5V3" }],
    ["path", { d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0, 1, 2], to: { y: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6 },
      { nodes: [3, 4, 5], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6 },
    ],
  }
);
