"use client";

import { createIcon } from "../core/createIcon";

export const CloudFog = /* @__PURE__ */ createIcon(
  "CloudFog",
  [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }],
    ["path", { d: "M16 17H7" }],
    ["path", { d: "M17 21H9" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 1 },
      { nodes: [2], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 1 },
    ],
  }
);
