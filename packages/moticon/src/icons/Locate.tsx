"use client";

import { createIcon } from "../core/createIcon";

export const Locate = /* @__PURE__ */ createIcon(
  "Locate",
  [
    ["line", { x1: "2", y1: "12", x2: "5", y2: "12" }],
    ["line", { x1: "19", y1: "12", x2: "22", y2: "12" }],
    ["line", { x1: "12", y1: "2", x2: "12", y2: "5" }],
    ["line", { x1: "12", y1: "19", x2: "12", y2: "22" }],
    ["circle", { cx: "12", cy: "12", r: "7" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.8,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
