"use client";

import { createIcon } from "../core/createIcon";

export const FlaskConical = /* @__PURE__ */ createIcon(
  "FlaskConical",
  [
    [
      "path",
      {
        d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
      },
    ],
    ["path", { d: "M8.5 2h7" }],
    ["path", { d: "M6.453 15h11.094" }],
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
        origin: [12, 15],
        to: { rotate: [0, 12, -10.4, 7.2, -3.6, 1.2, 0] },
        duration: 0.7,
        delay: 0.05,
      },
    ],
  }
);
