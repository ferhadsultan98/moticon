"use client";

import { createIcon } from "../core/createIcon";

export const Users = /* @__PURE__ */ createIcon(
  "Users",
  [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
    ["circle", { cx: "9", cy: "7", r: "4" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2, 3], to: { x: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 0.6 },
      { nodes: [0, 1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.6 },
    ],
  }
);
