"use client";

import { createIcon } from "../core/createIcon";

export const Sparkles = /* @__PURE__ */ createIcon(
  "Sparkles",
  [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      },
    ],
    ["path", { d: "M20 2v4" }],
    ["path", { d: "M22 4h-4" }],
    ["circle", { cx: "4", cy: "20", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.914, 1.192, 0.965, 1.012, 1] },
        duration: 0.5,
      },
      {
        nodes: [1, 2],
        origin: [20, 4],
        to: { scale: [1, 0.64, 1.8, 0.856, 1.048, 1] },
        duration: 0.4,
        delay: 0.15,
      },
      {
        nodes: [3],
        origin: [4, 20],
        to: { scale: [1, 0.64, 1.8, 0.856, 1.048, 1] },
        duration: 0.4,
        delay: 0.25,
      },
    ],
  }
);
