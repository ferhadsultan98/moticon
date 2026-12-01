"use client";

import { createIcon } from "../core/createIcon";

export const Calendar = /* @__PURE__ */ createIcon(
  "Calendar",
  [
    ["rect", { rx: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "M8 2v3" }],
    ["path", { d: "M16 2v3" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.5 },
      { nodes: [3], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.5, delay: 0.08 },
    ],
  }
);
