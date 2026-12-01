"use client";

import { createIcon } from "../core/createIcon";

export const Landmark = /* @__PURE__ */ createIcon(
  "Landmark",
  [
    [
      "path",
      {
        d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
      },
    ],
    ["path", { d: "M3 22h18" }],
    ["path", { d: "M6 18v-7" }],
    ["path", { d: "M10 18v-7" }],
    ["path", { d: "M14 18v-7" }],
    ["path", { d: "M18 18v-7" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.45, delay: 0 },
      { nodes: [3], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.45, delay: 0.07 },
      { nodes: [4], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.45, delay: 0.14 },
      { nodes: [5], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.45, delay: 0.21 },
    ],
  }
);
