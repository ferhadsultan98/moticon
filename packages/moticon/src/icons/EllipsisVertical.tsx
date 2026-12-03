"use client";

import { createIcon } from "../core/createIcon";

export const EllipsisVertical = /* @__PURE__ */ createIcon(
  "EllipsisVertical",
  [
    ["circle", { cx: "12", cy: "12", r: "1" }],
    ["circle", { cx: "12", cy: "5", r: "1" }],
    ["circle", { cx: "12", cy: "19", r: "1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 5],
        to: { scale: [1, 1.6, 0.9, 1] },
        duration: 0.45,
        times: [0, 0.4, 0.75, 1],
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 1.6, 0.9, 1] },
        duration: 0.45,
        delay: 0.12,
        times: [0, 0.4, 0.75, 1],
      },
      {
        nodes: [2],
        origin: [12, 19],
        to: { scale: [1, 1.6, 0.9, 1] },
        duration: 0.45,
        delay: 0.24,
        times: [0, 0.4, 0.75, 1],
      },
    ],
  }
);
