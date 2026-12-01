"use client";

import { createIcon } from "../core/createIcon";

export const CalendarPlus = /* @__PURE__ */ createIcon(
  "CalendarPlus",
  [
    ["path", { d: "M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" }],
    ["path", { d: "M3 9h18" }],
    ["path", { d: "M8 2v3" }],
    ["path", { d: "M16 2v3" }],
    ["path", { d: "M16 18h6" }],
    ["path", { d: "M19 15v6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [4, 5],
        origin: [19, 18],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
