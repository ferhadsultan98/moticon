"use client";

import { createIcon } from "../core/createIcon";

export const Metronome = /* @__PURE__ */ createIcon(
  "Metronome",
  [
    ["path", {d: "M8 21h8"}],
    ["path", {d: "M6 21 12 3l6 18"}],
    ["line", {x1: "12", y1: "18", x2: "12", y2: "8"}],
    ["circle", {cx: "12", cy: "18", r: "1", fill: "currentColor"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [2], origin: [12, 18], to: {rotate: [0, 22, -22, 18, -12, 6, 0]}, duration: 1.4, times: [0, 0.18, 0.42, 0.62, 0.78, 0.9, 1]},
    ],
  }
);
