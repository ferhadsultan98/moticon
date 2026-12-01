"use client";

import { createIcon } from "../core/createIcon";

export const UtensilsCrossed = /* @__PURE__ */ createIcon(
  "UtensilsCrossed",
  [
    ["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" }],
    ["path", { d: "m19 5-7 7" }],
    ["path", { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" }],
    ["path", { d: "m2.1 21.8 6.4-6.3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        origin: [12, 12],
        to: { rotate: [0, 2.64, -12, 3.36, -1.2, 0] },
        duration: 0.6,
      },
      {
        nodes: [2, 3],
        origin: [12, 12],
        to: { rotate: [0, -2.64, 12, -3.36, 1.2, 0] },
        duration: 0.6,
      },
    ],
  }
);
