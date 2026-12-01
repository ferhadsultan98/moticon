"use client";

import { createIcon } from "../core/createIcon";

export const X = /* @__PURE__ */ createIcon(
  "X",
  [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
