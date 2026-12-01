"use client";

import { createIcon } from "../core/createIcon";

export const AlarmClock = /* @__PURE__ */ createIcon(
  "AlarmClock",
  [
    ["circle", { cx: "12", cy: "13", r: "8" }],
    ["path", { d: "M12 9v4l2 2" }],
    ["path", { d: "M5 3 2 6" }],
    ["path", { d: "m22 6-3-3" }],
    ["path", { d: "M6.38 18.7 4 21" }],
    ["path", { d: "M17.64 18.67 20 21" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 13],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.6,
      },
      {
        nodes: [1],
        origin: [12, 13],
        to: { rotate: [0, -28.8, 381.6, 352.8, 360] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
