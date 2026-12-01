"use client";

import { createIcon } from "../core/createIcon";

export const Scissors = /* @__PURE__ */ createIcon(
  "Scissors",
  [
    ["circle", { cx: "6", cy: "6", r: "3" }],
    ["path", { d: "M8.12 8.12 12 12" }],
    ["path", { d: "M20 4 8.12 15.88" }],
    ["circle", { cx: "6", cy: "18", r: "3" }],
    ["path", { d: "M14.8 14.8 20 20" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0, 1, 4], origin: [12, 12], to: { rotate: [0, 12, 0, 12, 0] }, duration: 0.7 },
      { nodes: [2, 3], origin: [12, 12], to: { rotate: [0, -12, 0, -12, 0] }, duration: 0.7 },
    ],
  }
);
