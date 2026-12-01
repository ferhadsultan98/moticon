"use client";

import { createIcon } from "../core/createIcon";

export const Grid = /* @__PURE__ */ createIcon(
  "Grid",
  [
    ["rect", { rx: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["path", { d: "M9 3v18" }],
    ["path", { d: "M15 3v18" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "M3 15h18" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.08,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.16,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [4],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.24,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
