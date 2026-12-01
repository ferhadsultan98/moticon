"use client";

import { createIcon } from "../core/createIcon";

export const Mail = /* @__PURE__ */ createIcon(
  "Mail",
  [
    ["rect", { rx: "2", x: "2", y: "4", width: "20", height: "16" }],
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 7],
        to: { scaleY: [1, 1.374, -0.7, 1.476, 0.83, 1] },
        duration: 0.8,
      },
    ],
  }
);
