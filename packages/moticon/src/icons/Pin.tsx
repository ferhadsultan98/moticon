"use client";

import { createIcon } from "../core/createIcon";

export const Pin = /* @__PURE__ */ createIcon(
  "Pin",
  [
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      },
    ],
    ["path", { d: "M12 17v5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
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
