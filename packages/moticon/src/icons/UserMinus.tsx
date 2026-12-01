"use client";

import { createIcon } from "../core/createIcon";

export const UserMinus = /* @__PURE__ */ createIcon(
  "UserMinus",
  [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
    ["circle", { cx: "9", cy: "7", r: "4" }],
    ["line", { x1: "22", y1: "11", x2: "16", y2: "11" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [19, 11],
        to: { scaleX: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
      },
    ],
  }
);
