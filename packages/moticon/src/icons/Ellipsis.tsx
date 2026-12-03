"use client";

import { createIcon } from "../core/createIcon";

export const Ellipsis = /* @__PURE__ */ createIcon(
  "Ellipsis",
  [
    ["circle", { cx: "12", cy: "12", r: "1" }],
    ["circle", { cx: "19", cy: "12", r: "1" }],
    ["circle", { cx: "5", cy: "12", r: "1" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2], to: { y: [0, -3, 0.5, 0] }, duration: 0.45, times: [0, 0.4, 0.75, 1] },
      {
        nodes: [0],
        to: { y: [0, -3, 0.5, 0] },
        duration: 0.45,
        times: [0, 0.4, 0.75, 1],
        delay: 0.12,
      },
      {
        nodes: [1],
        to: { y: [0, -3, 0.5, 0] },
        duration: 0.45,
        times: [0, 0.4, 0.75, 1],
        delay: 0.24,
      },
    ],
  }
);
