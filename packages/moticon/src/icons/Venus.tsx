"use client";

import { createIcon } from "../core/createIcon";

export const Venus = /* @__PURE__ */ createIcon(
  "Venus",
  [
    ["path", { d: "M9 19h6" }],
    ["path", { d: "M12 15v7" }],
    ["circle", { cx: "12", cy: "9", r: "6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: {
          y: [0, 0.6, -2.55, 0, -0.45, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.75,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
    ],
  }
);
