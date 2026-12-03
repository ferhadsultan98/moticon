"use client";

import { createIcon } from "../core/createIcon";

export const Frown = /* @__PURE__ */ createIcon(
  "Frown",
  [
    ["path", { d: "M15 10V9" }],
    ["path", { d: "M9 10V9" }],
    ["path", { d: "M9 16a5 5 0 016 0" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", to: { y: [0, 1.2, 0.8, 0] }, duration: 0.9, times: [0, 0.35, 0.7, 1] },
      {
        nodes: [2],
        origin: [12, 15.5],
        to: { scaleY: [1, 1.5, 1.3, 1] },
        duration: 0.9,
        times: [0, 0.35, 0.7, 1],
      },
      { nodes: [0, 1], to: { y: [0, 0.7, 0.7, 0] }, duration: 0.9, times: [0, 0.35, 0.7, 1] },
    ],
  }
);
