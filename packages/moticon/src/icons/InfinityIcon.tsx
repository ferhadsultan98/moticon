"use client";

import { createIcon } from "../core/createIcon";

export const InfinityIcon = /* @__PURE__ */ createIcon(
  "InfinityIcon",
  [["path", { d: "M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 1,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
