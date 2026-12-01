"use client";

import { createIcon } from "../core/createIcon";

export const Drum = /* @__PURE__ */ createIcon(
  "Drum",
  [
    ["path", {d: "m2 2 8 8"}],
    ["path", {d: "m22 2-8 8"}],
    ["ellipse", {cx: "12", cy: "9", rx: "10", ry: "5"}],
    ["path", {d: "M7 13.4v7.9"}],
    ["path", {d: "M12 14v8"}],
    ["path", {d: "M17 13.4v7.9"}],
    ["path", {d: "M2 9v8a10 5 0 0 0 20 0V9"}],
    ["line", {x1: "9", y1: "1", x2: "9", y2: "4"}],
    ["line", {x1: "15", y1: "1", x2: "15", y2: "4"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [0], origin: [2, 2], to: {rotate: [0, -16, 8, -3, 0]}, duration: 0.6, times: [0, 0.3, 0.5, 0.75, 1]},
      {nodes: [1], origin: [22, 2], to: {rotate: [0, 16, -8, 3, 0]}, duration: 0.6, delay: 0.08, times: [0, 0.3, 0.5, 0.75, 1]},
      {nodes: [2, 3, 4, 5, 6], origin: [12, 21], to: {scaleY: [1, 1, 0.92, 1.04, 1], scaleX: [1, 1, 1.04, 0.98, 1]}, duration: 0.8, times: [0, 0.3, 0.45, 0.7, 1]},
      {nodes: [7, 8], to: {y: [0, 0, -1.2, 0], opacity: [1, 0.2, 1, 1]}, duration: 0.7, delay: 0.15},
    ],
  }
);
