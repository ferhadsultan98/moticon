"use client";

import { createIcon } from "../core/createIcon";

export const ScanFace = /* @__PURE__ */ createIcon(
  "ScanFace",
  [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2" }],
    ["path", { d: "M9 9h.01" }],
    ["path", { d: "M15 9h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 2, 3],
        origin: [12, 12],
        to: { scale: [1, 1.04, 0.82, 1.05, 0.982, 1] },
        duration: 0.6,
      },
      {
        nodes: [4],
        origin: [12, 15],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.6,
        delay: 0.15,
      },
    ],
  }
);
