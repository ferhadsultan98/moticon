"use client";

import { createIcon } from "../core/createIcon";

export const Swing = /* @__PURE__ */ createIcon(
  "Swing",
  [
    ["path", {d: "M3 21 6 4"}],
    ["path", {d: "M21 21 18 4"}],
    ["path", {d: "M4.5 12h15"}],
    ["path", {d: "M8 12v6"}],
    ["path", {d: "M16 12v6"}],
    ["rect", {x: "7", y: "18", width: "10", height: "2.5", rx: "1"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [3, 4, 5], origin: [12, 12], to: {rotate: [0, -12, 24, -18, 10, -4, 0]}, duration: 1.5, times: [0, 0.12, 0.35, 0.58, 0.76, 0.9, 1]},
    ],
  }
);
