"use client";

import { createIcon } from "../core/createIcon";

export const Nfc = /* @__PURE__ */ createIcon(
  "Nfc",
  [
    ["path", { d: "M6 8.32a7.43 7.43 0 0 1 0 7.36" }],
    ["path", { d: "M9.46 6.21a11.76 11.76 0 0 1 0 11.58" }],
    ["path", { d: "M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" }],
    ["path", { d: "M16.37 2a20.16 20.16 0 0 1 0 20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0,
      },
      {
        nodes: [1],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0.08,
      },
      {
        nodes: [2],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0.16,
      },
      {
        nodes: [3],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0.24,
      },
    ],
  }
);
