"use client";

import { createIcon } from "../core/createIcon";

export const Signal = /* @__PURE__ */ createIcon(
  "Signal",
  [
    ["path", { d: "M2 20h.01" }],
    ["path", { d: "M7 20v-4" }],
    ["path", { d: "M12 20v-8" }],
    ["path", { d: "M17 20V8" }],
    ["path", { d: "M22 4v16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 20],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0,
      },
      {
        nodes: [2],
        origin: [12, 20],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0.08,
      },
      {
        nodes: [3],
        origin: [12, 20],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0.16,
      },
      {
        nodes: [4],
        origin: [12, 20],
        to: { scaleY: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
        delay: 0.24,
      },
    ],
  },
  { kind: "steps", nodes: [1, 2, 3, 4] }
);
