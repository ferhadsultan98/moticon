"use client";

import { createIcon } from "../core/createIcon";

export const Rss = /* @__PURE__ */ createIcon(
  "Rss",
  [
    ["circle", { cx: "5", cy: "19", r: "1" }],
    ["path", { d: "M4 11a9 9 0 0 1 9 9" }],
    ["path", { d: "M4 4a16 16 0 0 1 16 16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [5, 19],
        to: { scale: [1, 0.64, 1.8, 0.856, 1.048, 1] },
        duration: 0.4,
      },
      {
        nodes: [1],
        origin: [5, 19],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.1,
      },
      {
        nodes: [2],
        origin: [5, 19],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.1,
      },
    ],
  }
);
