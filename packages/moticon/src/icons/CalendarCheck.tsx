"use client";

import { createIcon } from "../core/createIcon";

export const CalendarCheck = /* @__PURE__ */ createIcon(
  "CalendarCheck",
  [
    ["path", { d: "M8 2v3" }],
    ["path", { d: "M16 2v3" }],
    ["rect", { rx: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "m9 15 2 2 4-4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { y: [0, 0.422, -1.92, 0.538, -0.192, 0] }, duration: 0.5 },
      { nodes: [1], to: { y: [0, 0.422, -1.92, 0.538, -0.192, 0] }, duration: 0.5, delay: 0.08 },
      {
        nodes: [4],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.15,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
