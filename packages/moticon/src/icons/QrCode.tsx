"use client";

import { createIcon } from "../core/createIcon";

export const QrCode = /* @__PURE__ */ createIcon(
  "QrCode",
  [
    ["rect", { rx: "1", x: "3", y: "3", width: "5", height: "5" }],
    ["rect", { rx: "1", x: "16", y: "3", width: "5", height: "5" }],
    ["rect", { rx: "1", x: "3", y: "16", width: "5", height: "5" }],
    ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3" }],
    ["path", { d: "M21 21v.01" }],
    ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7" }],
    ["path", { d: "M3 12h.01" }],
    ["path", { d: "M12 3h.01" }],
    ["path", { d: "M12 16v.01" }],
    ["path", { d: "M16 12h1" }],
    ["path", { d: "M21 12v.01" }],
    ["path", { d: "M12 21v-1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scale: [1, 1.025, 0.928, 1.018, 0.993, 1] },
        duration: 0.6,
      },
      { nodes: [0], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0 },
      { nodes: [1], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.04 },
      { nodes: [2], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.08 },
      { nodes: [3], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.12 },
      { nodes: [5], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.16 },
      { nodes: [4], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.2 },
      { nodes: [6], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.24 },
      { nodes: [7], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.28 },
      { nodes: [8], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.32 },
      { nodes: [9], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.36 },
      { nodes: [10], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.4 },
      { nodes: [11], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.44 },
    ],
  }
);
