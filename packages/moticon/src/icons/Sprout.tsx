"use client";

import { createIcon } from "../core/createIcon";

export const Sprout = /* @__PURE__ */ createIcon(
  "Sprout",
  [
    ["path", { d: "M5 21h14" }],
    [
      "path",
      {
        d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",
      },
    ],
    ["path", { d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2],
        origin: [12, 21],
        to: { rotate: [0, -9, 7.8, -5.4, 2.7, -0.9, 0] },
        duration: 0.9,
      },
    ],
  }
);
