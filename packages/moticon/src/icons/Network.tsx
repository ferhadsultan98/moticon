"use client";

import { createIcon } from "../core/createIcon";

export const Network = /* @__PURE__ */ createIcon(
  "Network",
  [
    ["rect", { rx: "1", x: "9", y: "2", width: "6", height: "6" }],
    ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M12 12V8" }],
    ["rect", { rx: "1", x: "16", y: "16", width: "6", height: "6" }],
    ["rect", { rx: "1", x: "2", y: "16", width: "6", height: "6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 5],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.45,
      },
      {
        nodes: [4],
        origin: [5, 19],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.45,
        delay: 0.12,
      },
      {
        nodes: [3],
        origin: [19, 19],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.45,
        delay: 0.24,
      },
    ],
  }
);
