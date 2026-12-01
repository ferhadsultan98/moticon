"use client";

import { createIcon } from "../core/createIcon";

export const BatteryCharging = /* @__PURE__ */ createIcon(
  "BatteryCharging",
  [
    ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" }],
    ["path", { d: "M22 14v-4" }],
    ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" }],
    ["path", { d: "m11 7-3 5h4l-3 5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        origin: [10, 12],
        to: { scale: [1, 0.874, 1.36, 0.91, 1.036, 1] },
        duration: 0.6,
      },
      { nodes: [3], to: { opacity: [1, 0.05, 1] }, duration: 0.6 },
    ],
  }
);
