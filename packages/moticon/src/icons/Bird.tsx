"use client";

import { createIcon } from "../core/createIcon";

export const Bird = /* @__PURE__ */ createIcon(
  "Bird",
  [
    ["path", { d: "M16 7h.01" }],
    ["path", { d: "M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" }],
    ["path", { d: "m20 7 2 .5-2 .5" }],
    ["path", { d: "M10 18v3" }],
    ["path", { d: "M14 17.75V21" }],
    ["path", { d: "M7 18a6 6 0 0 0 3.84-10.61" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 2, 5],
        origin: [12, 22],
        to: {
          y: [0, 0.6, -2.55, 0, -0.45, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.7,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
      { nodes: [5], origin: [8, 18], to: { rotate: [0, -18, 0, -12, 0] }, duration: 0.7 },
    ],
  }
);
