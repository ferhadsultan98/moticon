"use client";

import { createIcon } from "../core/createIcon";

export const LinkToggle = /* @__PURE__ */ createIcon(
  "LinkToggle",
  [
    ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }],
    ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }],
    ["line", { x1: "8", x2: "8", y1: "2", y2: "5" }],
    ["line", { x1: "2", x2: "5", y1: "8", y2: "8" }],
    ["line", { x1: "16", x2: "16", y1: "19", y2: "22" }],
    ["line", { x1: "19", x2: "22", y1: "16", y2: "16" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], to: { x: 1.6, y: -1.6 } },
      { nodes: [1], to: { x: -1.6, y: 1.6 } },
      {
        nodes: [2, 3, 4, 5],
        origin: [12, 12],
        from: { opacity: 0, scale: 0.7 },
        to: { opacity: 1, scale: 1 },
      },
    ],
  }
);
