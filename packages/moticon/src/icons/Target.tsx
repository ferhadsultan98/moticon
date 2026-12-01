"use client";

import { createIcon } from "../core/createIcon";

export const Target = /* @__PURE__ */ createIcon(
  "Target",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["circle", { cx: "12", cy: "12", r: "6" }],
    ["circle", { cx: "12", cy: "12", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [12, 12],
        to: { scale: [1, 0.811, 1.54, 0.865, 1.054, 1] },
        duration: 0.5,
      },
      {
        nodes: [1],
        origin: [12, 12],
        to: { scale: [1, 0.937, 1.18, 0.955, 1.018, 1] },
        duration: 0.5,
        delay: 0.1,
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.975, 1.072, 0.982, 1.007, 1] },
        duration: 0.5,
        delay: 0.2,
      },
    ],
  }
);
