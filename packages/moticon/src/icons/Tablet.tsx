"use client";

import { createIcon } from "../core/createIcon";

export const Tablet = /* @__PURE__ */ createIcon(
  "Tablet",
  [
    ["rect", { rx: "2", ry: "2", x: "4", y: "2", width: "16", height: "20" }],
    ["line", { x1: "12", y1: "18", x2: "12.01", y2: "18" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
    ],
  }
);
