"use client";

import { createIcon } from "../core/createIcon";

export const Building = /* @__PURE__ */ createIcon(
  "Building",
  [
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }],
    [
      "path",
      { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" },
    ],
    ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" }],
    ["path", { d: "M10 12h4" }],
    ["path", { d: "M10 8h4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: {
          y: [0, 0.6, -1.7, 0, -0.3, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.75,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
      { nodes: [3], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.1 },
      { nodes: [4], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.2 },
      { nodes: [0], to: { opacity: [1, 0.05, 1] }, duration: 0.45, delay: 0.3 },
    ],
  }
);
