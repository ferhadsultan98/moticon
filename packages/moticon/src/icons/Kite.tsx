"use client";

import { createIcon } from "../core/createIcon";

export const Kite = /* @__PURE__ */ createIcon(
  "Kite",
  [
    ["path", {d: "M4 9 10 3 20 7 14 13z"}],
    ["path", {d: "M4 8 20 6"}],
    ["path", {d: "M10 2 14 12"}],
    ["path", {d: "M12 12c0 3-2 4-2 6s2 2 2 4"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [0, 1, 2], origin: [12, 8], to: {rotate: [0, -6, 9, -5, 3, 0], y: [0, 0.6, -1.8, 0.4, -0.3, 0]}, duration: 1.2},
      {nodes: [3], origin: [12, 12], to: {rotate: [0, 10, -12, 7, -3, 0]}, duration: 1.1, delay: 0.12},
    ],
  }
);
