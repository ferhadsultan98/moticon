"use client";

import { createIcon } from "../core/createIcon";

export const HeartBurst = /* @__PURE__ */ createIcon(
  "HeartBurst",
  [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      },
    ],
    ["line", { x1: 12, y1: 1.5, x2: 12, y2: -0.5 }],
    ["line", { x1: 21.53, y1: 7, x2: 23.26, y2: 6 }],
    ["line", { x1: 21.53, y1: 18, x2: 23.26, y2: 19 }],
    ["line", { x1: 12, y1: 23.5, x2: 12, y2: 25.5 }],
    ["line", { x1: 2.47, y1: 18, x2: 0.74, y2: 19 }],
    ["line", { x1: 2.47, y1: 7, x2: 0.74, y2: 6 }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 13],
        to: { scale: [1, 0.8, 1.22, 0.94, 1.04, 1] },
        duration: 0.7,
        times: [0, 0.15, 0.4, 0.6, 0.8, 1],
      },
      {
        nodes: [1, 2, 3, 4, 5, 6],
        origin: [12, 12.5],
        from: { opacity: 0 },
        to: { opacity: [0, 1, 0, 0], scale: [0.55, 1, 1.2, 1] },
        duration: 0.6,
        delay: 0.12,
        times: [0, 0.35, 0.75, 1],
      },
    ],
  }
);
