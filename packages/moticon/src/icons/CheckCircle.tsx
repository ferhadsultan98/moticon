"use client";

import { createIcon } from "../core/createIcon";

export const CheckCircle = /* @__PURE__ */ createIcon(
  "CheckCircle",
  [["path", { d: "M21.801 10A10 10 0 1 1 17 3.335" }], ["path", { d: "m9 11 3 3L22 4" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.6,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.3,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
