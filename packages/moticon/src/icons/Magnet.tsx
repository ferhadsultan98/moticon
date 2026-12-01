"use client";

import { createIcon } from "../core/createIcon";

export const Magnet = /* @__PURE__ */ createIcon(
  "Magnet",
  [
    ["path", {d: "M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"}],
    ["path", {d: "m5 8 4 4"}],
    ["path", {d: "m12 15 4 4"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: "all", origin: [12, 12], to: {rotate: [0, -8, 14, -6, 3, 0], x: [0, -0.6, 1.2, -0.3, 0, 0], y: [0, 0.6, -1.2, 0.3, 0, 0]}, duration: 0.8},
      {nodes: [1, 2], to: {opacity: [1, 0.35, 1, 0.6, 1]}, duration: 0.7, delay: 0.2},
    ],
  }
);
