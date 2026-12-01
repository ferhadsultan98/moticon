"use client";

import { createIcon } from "../core/createIcon";

export const Package = /* @__PURE__ */ createIcon(
  "Package",
  [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      },
    ],
    ["path", { d: "M12 22V12" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7" }],
    ["path", { d: "m7.5 4.27 9 5.15" }],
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
