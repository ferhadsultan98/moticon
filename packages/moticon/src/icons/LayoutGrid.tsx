"use client";

import { createIcon } from "../core/createIcon";

export const LayoutGrid = /* @__PURE__ */ createIcon(
  "LayoutGrid",
  [
    ["rect", { rx: "1", x: "3", y: "3", width: "7", height: "7" }],
    ["rect", { rx: "1", x: "14", y: "3", width: "7", height: "7" }],
    ["rect", { rx: "1", x: "14", y: "14", width: "7", height: "7" }],
    ["rect", { rx: "1", x: "3", y: "14", width: "7", height: "7" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [6.5, 6.5],
        to: { scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.5,
        delay: 0,
      },
      {
        nodes: [1],
        origin: [17.5, 6.5],
        to: { scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.5,
        delay: 0.08,
      },
      {
        nodes: [2],
        origin: [17.5, 17.5],
        to: { scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.5,
        delay: 0.16,
      },
      {
        nodes: [3],
        origin: [6.5, 17.5],
        to: { scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.5,
        delay: 0.24,
      },
    ],
  }
);
