"use client";

import { createIcon } from "../core/createIcon";

export const BatteryFull = /* @__PURE__ */ createIcon(
  "BatteryFull",
  [
    ["path", { d: "M22 14v-4" }],
    ["rect", { rx: "2", x: "2", y: "6", width: "16", height: "12" }],
    ["path", { d: "M6 10v4" }],
    ["path", { d: "M10 10v4" }],
    ["path", { d: "M14 10v4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [12, 12],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0,
      },
      {
        nodes: [3],
        origin: [12, 12],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0.1,
      },
      {
        nodes: [4],
        origin: [12, 12],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0.2,
      },
    ],
  },
  { kind: "steps", nodes: [2, 3, 4] }
);
