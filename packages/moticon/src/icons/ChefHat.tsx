"use client";

import { createIcon } from "../core/createIcon";

export const ChefHat = /* @__PURE__ */ createIcon(
  "ChefHat",
  [
    ["path", { d: "M6 17h12" }],
    [
      "path",
      {
        d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { scale: [1, 0.976, 1.108, 0.97, 1.011, 1] },
        duration: 0.7,
      },
    ],
  }
);
