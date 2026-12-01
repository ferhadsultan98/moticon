"use client";

import { createIcon } from "../core/createIcon";

export const Dice5 = /* @__PURE__ */ createIcon(
  "Dice5",
  [
    ["rect", { rx: "2", ry: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["path", { d: "M16 8h.01" }],
    ["path", { d: "M8 8h.01" }],
    ["path", { d: "M8 16h.01" }],
    ["path", { d: "M16 16h.01" }],
    ["path", { d: "M12 12h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.7,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
