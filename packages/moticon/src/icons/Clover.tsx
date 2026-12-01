"use client";

import { createIcon } from "../core/createIcon";

export const Clover = /* @__PURE__ */ createIcon(
  "Clover",
  [
    ["path", { d: "M16.17 7.83 2 22" }],
    [
      "path",
      {
        d: "M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12",
      },
    ],
    ["path", { d: "m7.83 7.83 8.34 8.34" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -12, 10.4, -7.2, 3.6, -1.2, 0] },
        duration: 0.7,
      },
    ],
  }
);
