"use client";

import { createIcon } from "../core/createIcon";

export const ThermometerSun = /* @__PURE__ */ createIcon(
  "ThermometerSun",
  [
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M12 8a4 4 0 0 0-1.645 7.647" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "m4.93 4.93 1.41 1.41" }],
    ["path", { d: "m6.34 17.66-1.41 1.41" }],
    ["path", { d: "M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 18],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
      { nodes: [0, 2, 3, 4], to: { opacity: [1, 0.05, 1] }, duration: 0.55 },
    ],
  }
);
