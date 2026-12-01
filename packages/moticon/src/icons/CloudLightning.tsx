"use client";

import { createIcon } from "../core/createIcon";

export const CloudLightning = /* @__PURE__ */ createIcon(
  "CloudLightning",
  [
    ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" }],
    ["path", { d: "m13 12-3 5h4l-3 5" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1], to: { y: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5 },
      { nodes: [1], to: { opacity: [1, 0.1, 1, 0.4, 1] }, duration: 0.7 },
    ],
  }
);
