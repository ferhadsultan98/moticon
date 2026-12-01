"use client";

import { createIcon } from "../core/createIcon";

export const Wine = /* @__PURE__ */ createIcon(
  "Wine",
  [
    ["path", { d: "M8 22h8" }],
    ["path", { d: "M7 10h10" }],
    ["path", { d: "M12 15v7" }],
    ["path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { rotate: [0, -9, 7.8, -5.4, 2.7, -0.9, 0] },
        duration: 0.7,
      },
    ],
  }
);
