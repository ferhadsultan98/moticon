"use client";

import { createIcon } from "../core/createIcon";

export const Stethoscope = /* @__PURE__ */ createIcon(
  "Stethoscope",
  [
    ["path", { d: "M11 2v2" }],
    ["path", { d: "M5 2v2" }],
    ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" }],
    ["path", { d: "M8 15a6 6 0 0 0 12 0v-3" }],
    ["circle", { cx: "20", cy: "10", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [4],
        origin: [20, 10],
        to: { scale: [1, 0.843, 1.45, 0.888, 1.045, 1] },
        duration: 0.5,
      },
    ],
  }
);
