"use client";

import { createIcon } from "../core/createIcon";

export const Expand = /* @__PURE__ */ createIcon(
  "Expand",
  [
    ["path", { d: "m15 15 6 6" }],
    ["path", { d: "M21 16v5h-5" }],
    ["path", { d: "m15 9 6-6" }],
    ["path", { d: "M21 8V3h-5" }],
    ["path", { d: "M3 16v5h5" }],
    ["path", { d: "m3 21 6-6" }],
    ["path", { d: "M3 8V3h5" }],
    ["path", { d: "M9 9 3 3" }],
  ],
  {
    mode: "hold",
    parts: [
      { nodes: [0, 1], to: { x: 1.6, y: 1.6 } },
      { nodes: [2, 3], to: { x: 1.6, y: -1.6 } },
      { nodes: [4, 5], to: { x: -1.6, y: 1.6 } },
      { nodes: [6, 7], to: { x: -1.6, y: -1.6 } },
    ],
  }
);
