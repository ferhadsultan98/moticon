"use client";

import { createIcon } from "../core/createIcon";

export const XCircle = /* @__PURE__ */ createIcon(
  "XCircle",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "m15 9-6 6" }],
    ["path", { d: "m9 9 6 6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2],
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
