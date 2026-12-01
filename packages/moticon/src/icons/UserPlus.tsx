"use client";

import { createIcon } from "../core/createIcon";

export const UserPlus = /* @__PURE__ */ createIcon(
  "UserPlus",
  [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
    ["circle", { cx: "9", cy: "7", r: "4" }],
    ["line", { x1: "19", y1: "8", x2: "19", y2: "14" }],
    ["line", { x1: "22", y1: "11", x2: "16", y2: "11" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2, 3],
        origin: [19, 11],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
