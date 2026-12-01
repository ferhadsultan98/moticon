"use client";

import { createIcon } from "../core/createIcon";

export const Shuffle = /* @__PURE__ */ createIcon(
  "Shuffle",
  [
    ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" }],
    ["path", { d: "m18 2 4 4-4 4" }],
    ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2" }],
    ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" }],
    ["path", { d: "m18 14 4 4-4 4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5 },
      { nodes: [4], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5, delay: 0.1 },
    ],
  }
);
