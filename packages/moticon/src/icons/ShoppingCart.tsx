"use client";

import { createIcon } from "../core/createIcon";

export const ShoppingCart = /* @__PURE__ */ createIcon(
  "ShoppingCart",
  [
    [
      "path",
      { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" },
    ],
    ["circle", { cx: "8", cy: "21", r: "1" }],
    ["circle", { cx: "19", cy: "21", r: "1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 20],
        to: { x: [0, -0.704, 3.2, -0.896, 0.32, 0], rotate: [0, 1.32, -6, 1.68, -0.6, 0] },
        duration: 0.8,
      },
    ],
  }
);
