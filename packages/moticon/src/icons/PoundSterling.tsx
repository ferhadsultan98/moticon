"use client";

import { createIcon } from "../core/createIcon";

export const PoundSterling = /* @__PURE__ */ createIcon(
  "PoundSterling",
  [
    ["path", { d: "M10 7v14" }],
    ["path", { d: "M6 21h12" }],
    ["path", { d: "M6 13h10" }],
    ["path", { d: "M18 7c0-5.333-8-5.333-8 0" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleX: [1, -1, 1.08, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.8, 1],
      },
    ],
  }
);
