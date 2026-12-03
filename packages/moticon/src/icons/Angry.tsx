"use client";

import { createIcon } from "../core/createIcon";

export const Angry = /* @__PURE__ */ createIcon(
  "Angry",
  [
    ["path", { d: "M15 11V9.416" }],
    ["path", { d: "M17 9a5 5 0 00-3 1" }],
    ["path", { d: "M7 9a5 5 0 013 1" }],
    ["path", { d: "M9 11V9.416" }],
    ["path", { d: "M9 16a5 5 0 016.001 0" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", to: { x: [0, -1, 1, -1, 1, -0.6, 0.6, 0] }, duration: 0.6 },
      { nodes: [1, 2], to: { y: [0, 1, 1, 0] }, duration: 0.6, times: [0, 0.2, 0.8, 1] },
    ],
  }
);
