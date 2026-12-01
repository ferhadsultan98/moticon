"use client";

import { createIcon } from "../core/createIcon";

export const BarChart2 = /* @__PURE__ */ createIcon(
  "BarChart2",
  [["path", { d: "M5 21v-6" }], ["path", { d: "M12 21V3" }], ["path", { d: "M19 21V9" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 21],
        to: { scaleY: [1, 1.132, 0.4, 1.168, 0.94, 1] },
        duration: 0.6,
        delay: 0,
      },
      {
        nodes: [1],
        origin: [12, 21],
        to: { scaleY: [1, 1.132, 0.4, 1.168, 0.94, 1] },
        duration: 0.6,
        delay: 0.1,
      },
      {
        nodes: [2],
        origin: [12, 21],
        to: { scaleY: [1, 1.132, 0.4, 1.168, 0.94, 1] },
        duration: 0.6,
        delay: 0.2,
      },
    ],
  }
);
