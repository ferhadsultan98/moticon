"use client";

import { createIcon } from "../core/createIcon";

export const Cake = /* @__PURE__ */ createIcon(
  "Cake",
  [
    ["path", { d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" }],
    ["path", { d: "M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" }],
    ["path", { d: "M2 21h20" }],
    ["path", { d: "M7 8v3" }],
    ["path", { d: "M12 8v3" }],
    ["path", { d: "M17 8v3" }],
    ["path", { d: "M7 4h.01" }],
    ["path", { d: "M12 4h.01" }],
    ["path", { d: "M17 4h.01" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [6], to: { y: [0, -0.8, 0], opacity: [1, 0.35, 1] }, duration: 0.6, delay: 0 },
      { nodes: [7], to: { y: [0, -0.8, 0], opacity: [1, 0.35, 1] }, duration: 0.6, delay: 0.08 },
      { nodes: [8], to: { y: [0, -0.8, 0], opacity: [1, 0.35, 1] }, duration: 0.6, delay: 0.16 },
    ],
  }
);
