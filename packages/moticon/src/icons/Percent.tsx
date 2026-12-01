"use client";

import { createIcon } from "../core/createIcon";

export const Percent = /* @__PURE__ */ createIcon(
  "Percent",
  [
    ["line", { x1: "19", y1: "5", x2: "5", y2: "19" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 0.85,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
