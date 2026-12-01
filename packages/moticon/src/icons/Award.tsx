"use client";

import { createIcon } from "../core/createIcon";

export const Award = /* @__PURE__ */ createIcon(
  "Award",
  [
    ["circle", { cx: "12", cy: "8", r: "6" }],
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 8],
        to: { scaleX: [1, -1, 1.08, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.8, 1],
      },
      {
        nodes: [1],
        origin: [12, 13],
        to: { rotate: [0, -6, 5.2, -3.6, 1.8, -0.6, 0] },
        duration: 0.7,
        delay: 0.1,
      },
    ],
  }
);
