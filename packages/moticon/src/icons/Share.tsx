"use client";

import { createIcon } from "../core/createIcon";

export const Share = /* @__PURE__ */ createIcon(
  "Share",
  [
    ["line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }],
    ["line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" }],
    ["circle", { cx: "18", cy: "5", r: "3" }],
    ["circle", { cx: "6", cy: "12", r: "3" }],
    ["circle", { cx: "18", cy: "19", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        origin: [6, 12],
        to: { scale: [1, 0.856, 1.32, 0.942, 1.019, 1] },
        duration: 0.4,
      },
      {
        nodes: [2],
        origin: [18, 5],
        to: { scale: [1, 0.856, 1.32, 0.942, 1.019, 1] },
        duration: 0.4,
        delay: 0.12,
      },
      {
        nodes: [4],
        origin: [18, 19],
        to: { scale: [1, 0.856, 1.32, 0.942, 1.019, 1] },
        duration: 0.4,
        delay: 0.2,
      },
    ],
  }
);
