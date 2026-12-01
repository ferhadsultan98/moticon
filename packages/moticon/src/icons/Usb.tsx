"use client";

import { createIcon } from "../core/createIcon";

export const Usb = /* @__PURE__ */ createIcon(
  "Usb",
  [
    ["circle", { cx: "10", cy: "7", r: "1" }],
    ["circle", { cx: "4", cy: "20", r: "1" }],
    ["path", { d: "m21 3-3 1 2 2Z" }],
    ["path", { d: "M9.26 7.68 5 12l2 5" }],
    ["path", { d: "m10 14 5 2 3.5-3.5" }],
    ["path", { d: "m18 12 1-1 1 1-1 1Z" }],
    ["path", { d: "M4.7 19.3 19 5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        to: { x: [0, 0.352, -1.6, 0.448, -0.16, 0], y: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.6,
      },
    ],
  }
);
