"use client";

import { createIcon } from "../core/createIcon";

export const Coins = /* @__PURE__ */ createIcon(
  "Coins",
  [
    ["path", { d: "M15 6h1v4" }],
    ["path", { d: "m6.134 14.768.866-.5 2 3.464" }],
    ["circle", { cx: "16", cy: "8", r: "6" }],
    ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 2],
        origin: [12, 22],
        to: {
          y: [0, 0.6, -3.4, 0, -0.6, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.75,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
    ],
  }
);
