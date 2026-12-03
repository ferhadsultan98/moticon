"use client";

import { createIcon } from "../core/createIcon";

export const Annoyed = /* @__PURE__ */ createIcon(
  "Annoyed",
  [
    ["path", { d: "M14 10h2" }],
    ["path", { d: "M8 10h2" }],
    ["path", { d: "M8 16h8" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        to: { y: [0, -1.6, -1.6, 0], x: [0, 0.8, -0.8, 0] },
        duration: 0.9,
        times: [0, 0.3, 0.7, 1],
      },
      {
        nodes: [2],
        origin: [12, 16],
        to: { scaleX: [1, 0.8, 0.8, 1] },
        duration: 0.9,
        times: [0, 0.3, 0.7, 1],
      },
    ],
  }
);
