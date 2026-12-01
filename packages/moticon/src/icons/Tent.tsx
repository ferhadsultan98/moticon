"use client";

import { createIcon } from "../core/createIcon";

export const Tent = /* @__PURE__ */ createIcon(
  "Tent",
  [
    ["path", { d: "M2 21h20" }],
    ["path", { d: "M3.5 21 14 3" }],
    ["path", { d: "M20.5 21 10 3" }],
    ["path", { d: "M15.5 21 12 15l-3.5 6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        origin: [12, 21],
        to: { scaleX: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
      },
    ],
  }
);
