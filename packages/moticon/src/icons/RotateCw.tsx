"use client";

import { createIcon } from "../core/createIcon";

export const RotateCw = /* @__PURE__ */ createIcon(
  "RotateCw",
  [
    ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, 360] },
        duration: 0.9,
        ease: [0.65, 0, 0.35, 1],
      },
    ],
  }
);
