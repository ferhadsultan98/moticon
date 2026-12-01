"use client";

import { createIcon } from "../core/createIcon";

export const Trees = /* @__PURE__ */ createIcon(
  "Trees",
  [
    ["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }],
    ["path", { d: "M7 16v6" }],
    ["path", { d: "M13 19v3" }],
    [
      "path",
      {
        d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        origin: [7, 22],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.9,
      },
      {
        nodes: [3, 2],
        origin: [16, 22],
        to: { rotate: [0, 6, -5.2, 3.6, -1.8, 0.6, 0] },
        duration: 0.9,
        delay: 0.1,
      },
    ],
  }
);
