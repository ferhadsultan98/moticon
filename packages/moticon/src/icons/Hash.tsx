"use client";

import { createIcon } from "../core/createIcon";

export const Hash = /* @__PURE__ */ createIcon(
  "Hash",
  [
    ["line", { x1: "4", y1: "9", x2: "20", y2: "9" }],
    ["line", { x1: "4", y1: "15", x2: "20", y2: "15" }],
    ["line", { x1: "10", y1: "3", x2: "8", y2: "21" }],
    ["line", { x1: "16", y1: "3", x2: "14", y2: "21" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -12, 10.4, -7.2, 3.6, -1.2, 0] },
        duration: 0.7,
      },
    ],
  }
);
