"use client";

import { createIcon } from "../core/createIcon";

export const Bike = /* @__PURE__ */ createIcon(
  "Bike",
  [
    ["circle", {cx: "18.5", cy: "17.5", r: "3.5"}],
    ["path", {d: "M18.5 14v3.5l2.4 1.6"}],
    ["circle", {cx: "5.5", cy: "17.5", r: "3.5"}],
    ["path", {d: "M5.5 14v3.5l2.4 1.6"}],
    ["circle", {cx: "15", cy: "5", r: "1"}],
    ["path", {d: "M12 17.5V14l-3-3 4-3 2 3h2"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: "all", to: {x: [0, -0.9, 1.8, -0.5, 0]}, duration: 1.1, times: [0, 0.15, 0.55, 0.8, 1]},
      {nodes: [0, 1], origin: [18.5, 17.5], to: {rotate: [0, -20, 375, 355, 360]}, duration: 1.1, times: [0, 0.15, 0.68, 0.85, 1]},
      {nodes: [2, 3], origin: [5.5, 17.5], to: {rotate: [0, -20, 375, 355, 360]}, duration: 1.1, delay: 0.04, times: [0, 0.15, 0.68, 0.85, 1]},
      {nodes: [4, 5], to: {y: [0, 0.5, -0.9, 0.3, 0]}, duration: 0.8, delay: 0.1},
    ],
  }
);
