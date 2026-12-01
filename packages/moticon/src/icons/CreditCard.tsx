"use client";

import { createIcon } from "../core/createIcon";

export const CreditCard = /* @__PURE__ */ createIcon(
  "CreditCard",
  [
    ["rect", { rx: "2", x: "2", y: "5", width: "20", height: "14" }],
    ["line", { x1: "2", y1: "10", x2: "22", y2: "10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { x: [0, -0.704, 3.2, -0.896, 0.32, 0], rotate: [0, 1.32, -6, 1.68, -0.6, 0] },
        duration: 0.7,
      },
    ],
  }
);
