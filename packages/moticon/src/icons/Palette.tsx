"use client";

import { createIcon } from "../core/createIcon";

export const Palette = /* @__PURE__ */ createIcon(
  "Palette",
  [
    [
      "path",
      {
        d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      },
    ],
    ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }],
    ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [13.5, 6.5],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
      },
      {
        nodes: [2],
        origin: [17.5, 10.5],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
        delay: 0.08,
      },
      {
        nodes: [4],
        origin: [8.5, 7.5],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
        delay: 0.16,
      },
      {
        nodes: [3],
        origin: [6.5, 12.5],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
        delay: 0.24,
      },
    ],
  }
);
