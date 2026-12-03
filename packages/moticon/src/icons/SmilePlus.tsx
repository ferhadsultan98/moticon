"use client";

import { createIcon } from "../core/createIcon";

export const SmilePlus = /* @__PURE__ */ createIcon(
  "SmilePlus",
  [
    ["path", { d: "M13.267 2.08a10 10 0 108.653 8.653" }],
    ["path", { d: "M15 10V9" }],
    ["path", { d: "M16 5h6" }],
    ["path", { d: "M16.472 15a6 6 0 01-8.943 0" }],
    ["path", { d: "M19 2v6" }],
    ["path", { d: "M9 10V9" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 3, 5],
        origin: [11, 21],
        to: { rotate: [0, -6, 4, -2, 0] },
        duration: 0.6,
      },
      {
        nodes: [2, 4],
        origin: [19, 5],
        to: { scale: [1, 0, 1.4, 0.9, 1], rotate: [0, 0, 90, 90, 90] },
        duration: 0.55,
        delay: 0.08,
        times: [0, 0.15, 0.5, 0.75, 1],
      },
    ],
  }
);
