"use client";

import { createIcon } from "../core/createIcon";

export const Accessibility = /* @__PURE__ */ createIcon(
  "Accessibility",
  [
    ["circle", { cx: "16", cy: "4", r: "1" }],
    ["path", { d: "m5 8 3-3 5.5 3-2.36 3.5" }],
    ["path", { d: "M18 19l1-7-6 1" }],
    ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6" }],
    ["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3, 4],
        origin: [9, 16],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      { nodes: [0], to: { y: [0, 0.422, -1.92, 0.538, -0.192, 0] }, duration: 0.6, delay: 0.1 },
    ],
  }
);
