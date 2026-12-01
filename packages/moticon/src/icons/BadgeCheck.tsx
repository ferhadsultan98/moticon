"use client";

import { createIcon } from "../core/createIcon";

export const BadgeCheck = /* @__PURE__ */ createIcon(
  "BadgeCheck",
  [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      },
    ],
    ["path", { d: "m9 12 2 2 4-4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.962, 1.108, 0.973, 1.011, 1] },
        duration: 0.6,
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.15,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
