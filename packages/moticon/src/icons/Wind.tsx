"use client";

import { createIcon } from "../core/createIcon";

export const Wind = /* @__PURE__ */ createIcon(
  "Wind",
  [
    ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2" }],
    ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2" }],
    ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0 },
      { nodes: [1], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0.1 },
      { nodes: [2], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8, delay: 0.2 },
    ],
  }
);
