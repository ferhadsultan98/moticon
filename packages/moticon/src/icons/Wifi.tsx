"use client";

import { createIcon } from "../core/createIcon";

export const Wifi = /* @__PURE__ */ createIcon(
  "Wifi",
  [
    ["path", { d: "M12 20h.01" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 20],
        to: { scale: [1, 0.568, 1.96, 0.827, 1.058, 1] },
        duration: 0.4,
      },
      {
        nodes: [1],
        origin: [12, 20],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.06,
      },
      {
        nodes: [2],
        origin: [12, 20],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.06,
      },
      {
        nodes: [3],
        origin: [12, 20],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.06,
      },
    ],
  },
  { kind: "steps", nodes: [1, 2, 3] }
);
