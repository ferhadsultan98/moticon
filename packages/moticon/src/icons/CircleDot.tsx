"use client";

import { createIcon } from "../core/createIcon";

export const CircleDot = /* @__PURE__ */ createIcon(
  "CircleDot",
  [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "1" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 12],
        to: { scale: [1, 2.2, 0.85, 1.3, 1] },
        duration: 0.9,
        times: [0, 0.3, 0.55, 0.8, 1],
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.94, 1.03, 1] },
        duration: 0.8,
        delay: 0.08,
      },
    ],
  }
);
