"use client";

import { createIcon } from "../core/createIcon";

export const Bandage = /* @__PURE__ */ createIcon(
  "Bandage",
  [
    ["rect", { rx: "2", x: "2", y: "6", width: "20", height: "12" }],
    ["path", { d: "M6 6v12" }],
    ["path", { d: "M18 6v12" }],
    ["path", { d: "M10 10.01h.01" }],
    ["path", { d: "M10 14.01h.01" }],
    ["path", { d: "M14 10.01h.01" }],
    ["path", { d: "M14 14.01h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleX: [1, 0.968, 1.144, 0.96, 1.014, 1] },
        duration: 0.6,
      },
      { nodes: [3], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.1 },
      { nodes: [4], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.16 },
      { nodes: [5], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.22 },
      { nodes: [6], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.28 },
    ],
  }
);
