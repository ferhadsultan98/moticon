"use client";

import { createIcon } from "../core/createIcon";

export const Keyboard = /* @__PURE__ */ createIcon(
  "Keyboard",
  [
    ["rect", { rx: "2", x: "2", y: "4", width: "20", height: "16" }],
    ["path", { d: "M7 16h10" }],
    ["path", { d: "M6 8h.01" }],
    ["path", { d: "M10 8h.01" }],
    ["path", { d: "M14 8h.01" }],
    ["path", { d: "M18 8h.01" }],
    ["path", { d: "M8 12h.01" }],
    ["path", { d: "M12 12h.01" }],
    ["path", { d: "M16 12h.01" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2], to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] }, duration: 0.35, delay: 0 },
      {
        nodes: [6],
        to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] },
        duration: 0.35,
        delay: 0.06,
      },
      {
        nodes: [4],
        to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] },
        duration: 0.35,
        delay: 0.12,
      },
      {
        nodes: [7],
        to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] },
        duration: 0.35,
        delay: 0.18,
      },
      {
        nodes: [3],
        to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] },
        duration: 0.35,
        delay: 0.24,
      },
      { nodes: [8], to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] }, duration: 0.35, delay: 0.3 },
      {
        nodes: [5],
        to: { y: [0, -0.282, 1.28, -0.358, 0.128, 0] },
        duration: 0.35,
        delay: 0.36,
      },
    ],
  }
);
