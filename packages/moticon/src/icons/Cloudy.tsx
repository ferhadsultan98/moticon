"use client";

import { createIcon } from "../core/createIcon";

export const Cloudy = /* @__PURE__ */ createIcon(
  "Cloudy",
  [
    ["path", { d: "M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z" }],
    ["path", { d: "M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 1.1 },
      { nodes: [1], to: { x: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 1.1 },
    ],
  }
);
