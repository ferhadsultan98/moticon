"use client";

import { createIcon } from "../core/createIcon";

export const Volume2 = /* @__PURE__ */ createIcon(
  "Volume2",
  [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [6, 12],
        to: { scale: [1, 0.95, 1.144, 0.964, 1.014, 1] },
        duration: 0.6,
      },
      {
        nodes: [1],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0.05,
      },
      {
        nodes: [2],
        to: { opacity: [1, 0.1, 1], x: [0, -0.352, 1.6, -0.448, 0.16, 0] },
        duration: 0.5,
        delay: 0.15,
      },
    ],
  },
  { kind: "steps", nodes: [1, 2] }
);
