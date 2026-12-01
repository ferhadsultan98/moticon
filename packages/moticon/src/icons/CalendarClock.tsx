"use client";

import { createIcon } from "../core/createIcon";

export const CalendarClock = /* @__PURE__ */ createIcon(
  "CalendarClock",
  [
    ["path", { d: "M16 2v3" }],
    ["path", { d: "M21 7.338V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2.338" }],
    ["path", { d: "M3 9h5.859" }],
    ["path", { d: "M8 2v3" }],
    ["circle", { cx: "16", cy: "16", r: "6" }],
    ["path", { d: "M16 14v2.2l1.6 1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [5],
        origin: [16, 16],
        to: { rotate: [0, -28.8, 381.6, 352.8, 360] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
