"use client";

import { createIcon } from "../core/createIcon";

export const LightbulbToggle = /* @__PURE__ */ createIcon(
  "LightbulbToggle",
  [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      },
    ],
    ["path", { d: "M9 18h6" }],
    ["path", { d: "M10 22h4" }],
    ["line", { x1: 4, y1: 8, x2: 2, y2: 8 }],
    ["line", { x1: 6.34, y1: 2.34, x2: 4.93, y2: 0.93 }],
    ["line", { x1: 17.66, y1: 2.34, x2: 19.07, y2: 0.93 }],
    ["line", { x1: 20, y1: 8, x2: 22, y2: 8 }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [0, 1, 2],
        origin: [12, 20],
        to: { scale: [1, 1.06, 0.98, 1] },
        duration: 0.4,
        times: [0, 0.3, 0.7, 1],
      },
      {
        nodes: [3, 4, 5, 6],
        origin: [12, 8],
        from: { opacity: 0, scale: 0.6 },
        to: { opacity: 1, scale: 1 },
      },
    ],
  }
);
