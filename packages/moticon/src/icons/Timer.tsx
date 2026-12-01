"use client";

import { createIcon } from "../core/createIcon";

export const Timer = /* @__PURE__ */ createIcon(
  "Timer",
  [
    ["line", { x1: "10", y1: "2", x2: "14", y2: "2" }],
    ["circle", { cx: "12", cy: "14", r: "8" }],
    ["line", { x1: "12", y1: "14", x2: "15", y2: "11" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [12, 14],
        to: { rotate: [0, -28.8, 381.6, 352.8, 360] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      { nodes: [0], to: { y: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 0.35 },
    ],
  }
);
