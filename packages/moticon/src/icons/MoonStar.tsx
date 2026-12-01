"use client";

import { createIcon } from "../core/createIcon";

export const MoonStar = /* @__PURE__ */ createIcon(
  "MoonStar",
  [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      },
    ],
    ["path", { d: "M18 5h4" }],
    ["path", { d: "M20 3v4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], origin: [12, 12], to: { rotate: [0, 3.3, -15, 4.2, -1.5, 0] }, duration: 1 },
      {
        nodes: [1, 2],
        origin: [20, 5],
        to: { scale: [1, 0.64, 1.8, 0.856, 1.048, 1] },
        duration: 0.55,
        delay: 0.2,
      },
    ],
  }
);
