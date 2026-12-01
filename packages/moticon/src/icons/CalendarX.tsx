"use client";

import { createIcon } from "../core/createIcon";

export const CalendarX = /* @__PURE__ */ createIcon(
  "CalendarX",
  [
    ["path", { d: "M8 2v3" }],
    ["path", { d: "M16 2v3" }],
    ["rect", { rx: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "m14 13-4 4" }],
    ["path", { d: "m10 13 4 4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [4],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.3,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [5],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.3,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.15,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
