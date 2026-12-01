"use client";

import { createIcon } from "../core/createIcon";

export const Trumpet = /* @__PURE__ */ createIcon(
  "Trumpet",
  [
    ["path", {d: "M3 8.5C3 7 4 6 5.5 6H14l4-3v14l-4-3H8"}],
    ["path", {d: "M3 8.5V13c0 1.5 1 2.5 2.5 2.5H8V6"}],
    ["path", {d: "M11 6v9"}],
    ["path", {d: "M18 6.5c1.5 0 2.5 2 2.5 4s-1 4-2.5 4"}],
    ["path", {d: "M21 6c1 1 1 5 0 6"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [0, 1, 2], origin: [10, 10], to: {x: [0, 0.6, -1.2, 0.4, 0], rotate: [0, 2, -3, 1, 0]}, duration: 0.7},
      {nodes: [3], origin: [18, 10.5], to: {scale: [1, 0.6, 1.3, 0.95, 1], opacity: [1, 0.3, 1, 0.8, 1]}, duration: 0.7, delay: 0.12},
      {nodes: [4], origin: [21, 9], to: {scale: [1, 0.6, 1.3, 0.95, 1], opacity: [1, 0.3, 1, 0.8, 1]}, duration: 0.7, delay: 0.2},
    ],
  }
);
