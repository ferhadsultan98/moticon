"use client";

import { createIcon } from "../core/createIcon";

export const User = /* @__PURE__ */ createIcon(
  "User",
  [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }],
    ["circle", { cx: "12", cy: "7", r: "4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.5 },
      { nodes: [0], to: { y: [0, 0.176, -0.8, 0.224, -0.08, 0] }, duration: 0.5, delay: 0.05 },
    ],
  }
);
