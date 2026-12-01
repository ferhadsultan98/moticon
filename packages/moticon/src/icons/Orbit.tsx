"use client";

import { createIcon } from "../core/createIcon";

export const Orbit = /* @__PURE__ */ createIcon(
  "Orbit",
  [
    ["path", { d: "M20.341 6.484A10 10 0 0 1 10.266 21.85" }],
    ["path", { d: "M3.659 17.516A10 10 0 0 1 13.74 2.152" }],
    ["circle", { cx: "12", cy: "12", r: "3" }],
    ["circle", { cx: "19", cy: "5", r: "2" }],
    ["circle", { cx: "5", cy: "19", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 3, 4],
        origin: [12, 12],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 1.2,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
