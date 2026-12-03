"use client";

import { createIcon } from "../core/createIcon";

export const UserCheck = /* @__PURE__ */ createIcon(
  "UserCheck",
  [
    ["path", { d: "m16 11 2 2 4-4" }],
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
    ["circle", { cx: "9", cy: "7", r: "4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1, 2], origin: [9, 21], to: { y: [0, -1, 0] }, duration: 0.45 },
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        delay: 0.1,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
