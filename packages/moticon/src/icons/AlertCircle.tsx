"use client";

import { createIcon } from "../core/createIcon";

export const AlertCircle = /* @__PURE__ */ createIcon(
  "AlertCircle",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["line", { x1: "12", y1: "8", x2: "12", y2: "12" }],
    ["line", { x1: "12", y1: "16", x2: "12.01", y2: "16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        origin: [12, 16],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.45,
        delay: 0.3,
      },
    ],
  }
);
