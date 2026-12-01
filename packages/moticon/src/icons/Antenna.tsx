"use client";

import { createIcon } from "../core/createIcon";

export const Antenna = /* @__PURE__ */ createIcon(
  "Antenna",
  [
    ["path", { d: "M12 16v6" }],
    ["path", { d: "M2 12 7 2" }],
    ["path", { d: "m7 12 5-10" }],
    ["path", { d: "m12 12 5-10" }],
    ["path", { d: "m17 12 5-10" }],
    ["path", { d: "M4.5 7h15" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { opacity: [1, 0.1, 1], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.5,
        delay: 0,
      },
      {
        nodes: [2],
        to: { opacity: [1, 0.1, 1], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.5,
        delay: 0.07,
      },
      {
        nodes: [3],
        to: { opacity: [1, 0.1, 1], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.5,
        delay: 0.14,
      },
      {
        nodes: [4],
        to: { opacity: [1, 0.1, 1], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.5,
        delay: 0.21,
      },
    ],
  }
);
