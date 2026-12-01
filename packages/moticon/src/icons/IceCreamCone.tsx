"use client";

import { createIcon } from "../core/createIcon";

export const IceCreamCone = /* @__PURE__ */ createIcon(
  "IceCreamCone",
  [
    ["path", { d: "M17 7A5 5 0 0 0 7 7" }],
    ["path", { d: "M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" }],
    ["path", { d: "m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { rotate: [0, -9, 7.8, -5.4, 2.7, -0.9, 0] },
        duration: 0.7,
      },
    ],
  }
);
