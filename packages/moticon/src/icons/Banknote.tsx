"use client";

import { createIcon } from "../core/createIcon";

export const Banknote = /* @__PURE__ */ createIcon(
  "Banknote",
  [
    ["rect", { rx: "2", x: "2", y: "6", width: "20", height: "12" }],
    ["circle", { cx: "12", cy: "12", r: "2" }],
    ["path", { d: "M6 12h.01M18 12h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 12],
        to: { scaleX: [1, -1, 1.08, 1] },
        duration: 0.8,
        times: [0, 0.45, 0.8, 1],
      },
      { nodes: "all", to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.8 },
    ],
  }
);
