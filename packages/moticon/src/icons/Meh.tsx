"use client";

import { createIcon } from "../core/createIcon";

export const Meh = /* @__PURE__ */ createIcon(
  "Meh",
  [
    ["path", { d: "M15 10V9" }],
    ["path", { d: "M8 16h8" }],
    ["path", { d: "M9 10V9" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 2],
        to: { x: [0, -1.5, -1.5, 1.5, 1.5, 0] },
        duration: 1,
        times: [0, 0.15, 0.4, 0.55, 0.8, 1],
      },
      {
        nodes: [1],
        origin: [12, 16],
        to: { rotate: [0, -8, -8, 8, 8, 0] },
        duration: 1,
        times: [0, 0.15, 0.4, 0.55, 0.8, 1],
      },
    ],
  }
);
