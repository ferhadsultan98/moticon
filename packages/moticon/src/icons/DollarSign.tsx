"use client";

import { createIcon } from "../core/createIcon";

export const DollarSign = /* @__PURE__ */ createIcon(
  "DollarSign",
  [
    ["line", { x1: "12", y1: "2", x2: "12", y2: "22" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleX: [1, -1, 1.08, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.8, 1],
      },
    ],
  }
);
