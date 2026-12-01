"use client";

import { createIcon } from "../core/createIcon";

export const Popcorn = /* @__PURE__ */ createIcon(
  "Popcorn",
  [
    [
      "path",
      { d: "M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" },
    ],
    [
      "path",
      {
        d: "M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z",
      },
    ],
    ["path", { d: "M10 22 9 8" }],
    ["path", { d: "m14 22 1-14" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 22],
        to: {
          y: [0, 0.6, -2.55, 0, -0.45, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.6,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
    ],
  }
);
