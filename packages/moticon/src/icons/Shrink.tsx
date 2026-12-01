"use client";

import { createIcon } from "../core/createIcon";

export const Shrink = /* @__PURE__ */ createIcon(
  "Shrink",
  [
    ["path", { d: "m15 15 6 6m-6-6v4.8m0-4.8h4.8" }],
    ["path", { d: "M9 19.8V15m0 0H4.2M9 15l-6 6" }],
    ["path", { d: "M15 4.2V9m0 0h4.8M15 9l6-6" }],
    ["path", { d: "M9 4.2V9m0 0H4.2M9 9 3 3" }],
  ],
  {
    mode: "hold",
    parts: [
      { nodes: [0], to: { x: -1.6, y: -1.6 } },
      { nodes: [1], to: { x: 1.6, y: -1.6 } },
      { nodes: [2], to: { x: -1.6, y: 1.6 } },
      { nodes: [3], to: { x: 1.6, y: 1.6 } },
    ],
  }
);
