"use client";

import { createIcon } from "../core/createIcon";

export const Crosshair = /* @__PURE__ */ createIcon(
  "Crosshair",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["line", { x1: "22", y1: "12", x2: "18", y2: "12" }],
    ["line", { x1: "6", y1: "12", x2: "2", y2: "12" }],
    ["line", { x1: "12", y1: "6", x2: "12", y2: "2" }],
    ["line", { x1: "12", y1: "22", x2: "12", y2: "18" }],
  ],
  {
    mode: "hold",
    parts: [
      { nodes: [1], to: { x: -2.4 } },
      { nodes: [2], to: { x: 2.4 } },
      { nodes: [3], to: { y: 2.4 } },
      { nodes: [4], to: { y: -2.4 } },
    ],
  }
);
