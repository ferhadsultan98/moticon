"use client";

import { createIcon } from "../core/createIcon";

export const TrendingDown = /* @__PURE__ */ createIcon(
  "TrendingDown",
  [["path", { d: "M16 17h6v-6" }], ["path", { d: "m22 17-8.5-8.5-5 5L2 7" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.55,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.25,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.45,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
