"use client";

import { createIcon } from "../core/createIcon";

export const AudioLines = /* @__PURE__ */ createIcon(
  "AudioLines",
  [
    ["path", { d: "M2 10v3" }],
    ["path", { d: "M6 6v11" }],
    ["path", { d: "M10 3v18" }],
    ["path", { d: "M14 8v7" }],
    ["path", { d: "M18 5v13" }],
    ["path", { d: "M22 10v3" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], origin: [2, 11.5], to: { scaleY: [1, 2.2, 0.7, 1.6, 1] }, duration: 0.9 },
      { nodes: [1], origin: [6, 11.5], to: { scaleY: [1, 0.45, 1.15, 0.7, 1] }, duration: 0.9 },
      { nodes: [2], origin: [10, 12], to: { scaleY: [1, 0.6, 1.05, 0.5, 1] }, duration: 0.9 },
      { nodes: [3], origin: [14, 11.5], to: { scaleY: [1, 1.8, 0.6, 1.4, 1] }, duration: 0.9 },
      {
        nodes: [4],
        origin: [18, 11.5],
        to: { scaleY: [1, 0.55, 1.2, 0.75, 1] },
        duration: 0.9,
      },
      { nodes: [5], origin: [22, 11.5], to: { scaleY: [1, 2.4, 0.8, 1.8, 1] }, duration: 0.9 },
    ],
  }
);
