"use client";

import { createIcon } from "../core/createIcon";

export const Tv = /* @__PURE__ */ createIcon(
  "Tv",
  [
    ["rect", { rx: "2", x: "2", y: "7", width: "20", height: "15" }],
    ["path", { d: "m17 2-5 5-5-5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 7],
        to: { rotate: [0, -15, 13, -9, 4.5, -1.5, 0] },
        duration: 0.7,
      },
    ],
  }
);
