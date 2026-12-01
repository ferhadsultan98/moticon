"use client";

import { createIcon } from "../core/createIcon";

export const BatteryLow = /* @__PURE__ */ createIcon(
  "BatteryLow",
  [
    ["path", { d: "M22 14v-4" }],
    ["rect", { rx: "2", x: "2", y: "6", width: "16", height: "12" }],
    ["path", { d: "M6 14v-4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -4.5, 3.9, -2.7, 1.35, -0.45, 0] },
        duration: 0.7,
      },
      { nodes: [2], to: { opacity: [1, 0.1, 1, 0.1, 1] }, duration: 0.9 },
    ],
  }
);
