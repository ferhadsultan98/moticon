"use client";

import { createIcon } from "../core/createIcon";

export const Bomb = /* @__PURE__ */ createIcon(
  "Bomb",
  [
    ["circle", {cx: "11", cy: "13", r: "9"}],
    ["path", {d: "M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95"}],
    ["path", {d: "m22 2-1.5 1.5"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [2], origin: [21.2, 2.8], to: {scale: [1, 0.6, 1.9, 0.8, 1.5, 0.9, 1], rotate: [0, -25, 30, -20, 15, -6, 0]}, duration: 0.9},
      {nodes: [0, 1], origin: [11, 13], to: {scale: [1, 0.94, 1.1, 0.97, 1.03, 1]}, duration: 0.65, delay: 0.35},
    ],
  }
);
