"use client";

import { createIcon } from "../core/createIcon";

export const BellDot = /* @__PURE__ */ createIcon(
  "BellDot",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        d: "M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348",
      },
    ],
    ["circle", { cx: "18", cy: "5", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        origin: [12, 3],
        to: { rotate: [0, -4, 12, -8, 4, 0] },
        duration: 0.8,
        times: [0, 0.12, 0.35, 0.6, 0.8, 1],
      },
      { nodes: [0], to: { x: [0, -1.4, 1.4, -0.7, 0] }, duration: 0.7, delay: 0.05 },
      {
        nodes: [2],
        origin: [18, 5],
        to: { scale: [1, 0, 1.45, 0.85, 1.1, 1] },
        duration: 0.55,
        delay: 0.12,
        times: [0, 0.15, 0.45, 0.65, 0.85, 1],
      },
    ],
  }
);
