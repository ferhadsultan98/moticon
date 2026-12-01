"use client";

import { createIcon } from "../core/createIcon";

export const CloudRain = /* @__PURE__ */ createIcon(
  "CloudRain",
  [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }],
    ["path", { d: "M8 14v6" }],
    ["path", { d: "M16 14v6" }],
    ["path", { d: "M12 16v6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { y: [0, 4.2, -2.7, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0,
      },
      {
        nodes: [3],
        to: { y: [0, 4.2, -2.7, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0.12,
      },
      {
        nodes: [2],
        to: { y: [0, 4.2, -2.7, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0.24,
      },
    ],
  }
);
