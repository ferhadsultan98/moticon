"use client";

import { createIcon } from "../core/createIcon";

export const BellPlus = /* @__PURE__ */ createIcon(
  "BellPlus",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        d: "M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332",
      },
    ],
    ["path", { d: "M15 8h6" }],
    ["path", { d: "M18 5v6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        origin: [12, 2.5],
        to: { rotate: [0, -3, 14, -8.5, 4.5, -1.5, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
      {
        nodes: [2, 3],
        origin: [18, 8],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
