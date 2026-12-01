"use client";

import { createIcon } from "../core/createIcon";

export const Loader = /* @__PURE__ */ createIcon(
  "Loader",
  [
    ["path", { d: "M12 2v4" }],
    ["path", { d: "m16.2 7.8 2.9-2.9" }],
    ["path", { d: "M18 12h4" }],
    ["path", { d: "m16.2 16.2 2.9 2.9" }],
    ["path", { d: "M12 18v4" }],
    ["path", { d: "m4.9 19.1 2.9-2.9" }],
    ["path", { d: "M2 12h4" }],
    ["path", { d: "m4.9 4.9 2.9 2.9" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -3.6, 47.7, 44.1, 45] },
        duration: 0.8,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      { nodes: [0], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0 },
      { nodes: [1], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.05 },
      { nodes: [2], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.1 },
      { nodes: [3], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.15 },
      { nodes: [4], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.2 },
      { nodes: [5], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.25 },
      { nodes: [6], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.3 },
      { nodes: [7], to: { opacity: [1, 0.15, 1] }, duration: 0.45, delay: 0.35 },
    ],
  }
);
