"use client";

import { createIcon } from "../core/createIcon";

export const Rainbow = /* @__PURE__ */ createIcon(
  "Rainbow",
  [
    ["path", { d: "M22 17a10 10 0 0 0-20 0" }],
    ["path", { d: "M6 17a6 6 0 0 1 12 0" }],
    ["path", { d: "M10 17a2 2 0 0 1 4 0" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.5,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.2,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
