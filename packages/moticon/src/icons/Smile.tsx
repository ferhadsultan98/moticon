"use client";

import { createIcon } from "../core/createIcon";

export const Smile = /* @__PURE__ */ createIcon(
  "Smile",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M15 10V9" }],
    ["path", { d: "M9 10V9" }],
    ["path", { d: "M16.472 15a6 6 0 01-8.943 0" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        origin: [12, 15],
        to: { scale: [1, 0.941, 1.27, 0.924, 1.027, 1] },
        duration: 0.5,
      },
      {
        nodes: [1, 2],
        origin: [12, 9.5],
        to: { scaleY: [1, 0.05, 1.1, 1] },
        duration: 0.4,
        times: [0, 0.4, 0.75, 1],
        delay: 0.1,
      },
    ],
  }
);
