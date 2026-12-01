"use client";

import { createIcon } from "../core/createIcon";

export const Gift = /* @__PURE__ */ createIcon(
  "Gift",
  [
    ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }],
    ["path", { d: "M12 7v14" }],
    ["path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }],
    ["rect", { rx: "1", x: "3", y: "7", width: "18", height: "4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
      {
        nodes: [2],
        origin: [12, 22],
        to: {
          y: [0, 0.6, -2.55, 0, -0.45, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.7,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
    ],
  }
);
