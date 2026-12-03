"use client";

import { createIcon } from "../core/createIcon";

export const RotateCcw = /* @__PURE__ */ createIcon(
  "RotateCcw",
  [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
    ["path", { d: "M3 3v5h5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -360] },
        duration: 0.9,
        ease: [0.65, 0, 0.35, 1],
      },
    ],
  }
);
