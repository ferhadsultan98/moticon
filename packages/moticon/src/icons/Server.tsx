"use client";

import { createIcon } from "../core/createIcon";

export const Server = /* @__PURE__ */ createIcon(
  "Server",
  [
    ["rect", { rx: "2", ry: "2", x: "2", y: "2", width: "20", height: "8" }],
    ["rect", { rx: "2", ry: "2", x: "2", y: "14", width: "20", height: "8" }],
    ["line", { x1: "6", y1: "6", x2: "6.01", y2: "6" }],
    ["line", { x1: "6", y1: "18", x2: "6.01", y2: "18" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", to: { x: [0, -0.8, 0.8, -0.55, 0.3, -0.1, 0] }, duration: 0.5 },
      { nodes: [2], to: { opacity: [1, 0.1, 1, 0.1, 1] }, duration: 0.8, delay: 0 },
      { nodes: [3], to: { opacity: [1, 0.1, 1, 0.1, 1] }, duration: 0.8, delay: 0.15 },
    ],
  }
);
