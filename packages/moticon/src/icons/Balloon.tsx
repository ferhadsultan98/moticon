"use client";

import { createIcon } from "../core/createIcon";

export const Balloon = /* @__PURE__ */ createIcon(
  "Balloon",
  [
    ["path", {d: "M12 15c3.6 0 6-3 6-7A6 6 0 0 0 6 8c0 4 2.4 7 6 7Z"}],
    ["path", {d: "M12 15v2"}],
    ["path", {d: "M10.5 19c0-1 1.5-1 1.5-2s-1.5-1-1.5-2"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: "all", origin: [12, 22], to: {y: [0, 0.8, -2.6, 0.7, -0.4, 0], rotate: [0, -2, 5, -3, 1, 0]}, duration: 1.3, times: [0, 0.14, 0.45, 0.68, 0.86, 1]},
      {nodes: [2], origin: [12, 17], to: {rotate: [0, 12, -10, 6, -2, 0]}, duration: 1.1, delay: 0.1},
    ],
  }
);
