"use client";

import { createIcon } from "../core/createIcon";

export const Carrot = /* @__PURE__ */ createIcon(
  "Carrot",
  [
    [
      "path",
      { d: "M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3" },
    ],
    ["path", { d: "m8 15-2.58-2.58" }],
    ["path", { d: "M15 9q4 4 7 0-3-4-7 0 4-4 0-7-4 3 0 7" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [15, 9],
        to: { rotate: [0, -3, 14, -8.5, 4.5, -1.5, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
    ],
  }
);
