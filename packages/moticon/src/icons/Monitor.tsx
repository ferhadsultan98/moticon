"use client";

import { createIcon } from "../core/createIcon";

export const Monitor = /* @__PURE__ */ createIcon(
  "Monitor",
  [
    ["rect", { rx: "2", x: "2", y: "3", width: "20", height: "14" }],
    ["line", { x1: "8", y1: "21", x2: "16", y2: "21" }],
    ["line", { x1: "12", y1: "17", x2: "12", y2: "21" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 10],
        to: { scale: [1, 0.975, 1.072, 0.982, 1.007, 1] },
        duration: 0.6,
      },
      { nodes: [0], to: { opacity: [1, 0.4, 1] }, duration: 0.5 },
    ],
  }
);
