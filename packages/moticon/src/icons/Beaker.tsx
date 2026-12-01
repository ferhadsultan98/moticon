"use client";

import { createIcon } from "../core/createIcon";

export const Beaker = /* @__PURE__ */ createIcon(
  "Beaker",
  [
    ["path", { d: "M4.5 3h15" }],
    ["path", { d: "M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" }],
    ["path", { d: "M6 14h12" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
      {
        nodes: [2],
        origin: [12, 14],
        to: { rotate: [0, 12, -10.4, 7.2, -3.6, 1.2, 0] },
        duration: 0.7,
        delay: 0.05,
      },
    ],
  }
);
