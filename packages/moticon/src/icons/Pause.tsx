"use client";

import { createIcon } from "../core/createIcon";

export const Pause = /* @__PURE__ */ createIcon(
  "Pause",
  [
    ["rect", { rx: "1", x: "14", y: "3", width: "5", height: "18" }],
    ["rect", { rx: "1", x: "5", y: "3", width: "5", height: "18" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 12],
        to: { scaleY: [1, 1.099, 0.55, 1.126, 0.955, 1] },
        duration: 0.45,
        delay: 0,
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scaleY: [1, 1.099, 0.55, 1.126, 0.955, 1] },
        duration: 0.45,
        delay: 0.1,
      },
    ],
  }
);
