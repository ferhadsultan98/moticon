"use client";

import { createIcon } from "../core/createIcon";

export const Cpu = /* @__PURE__ */ createIcon(
  "Cpu",
  [
    ["path", { d: "M12 20v2" }],
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M17 20v2" }],
    ["path", { d: "M17 2v2" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M2 17h2" }],
    ["path", { d: "M2 7h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "M20 17h2" }],
    ["path", { d: "M20 7h2" }],
    ["path", { d: "M7 20v2" }],
    ["path", { d: "M7 2v2" }],
    ["rect", { rx: "2", x: "4", y: "4", width: "16", height: "16" }],
    ["rect", { rx: "1", x: "8", y: "8", width: "8", height: "8" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [13],
        origin: [12, 12],
        to: { scale: [1, 1.095, 0.73, 1.068, 0.973, 1] },
        duration: 0.6,
      },
      { nodes: [1, 11, 3], to: { opacity: [1, 0.05, 1] }, duration: 0.5 },
      { nodes: [7, 8, 9], to: { opacity: [1, 0.05, 1] }, duration: 0.5, delay: 0.1 },
      { nodes: [0, 2, 10], to: { opacity: [1, 0.05, 1] }, duration: 0.5, delay: 0.2 },
      { nodes: [4, 5, 6], to: { opacity: [1, 0.05, 1] }, duration: 0.5, delay: 0.3 },
    ],
  }
);
