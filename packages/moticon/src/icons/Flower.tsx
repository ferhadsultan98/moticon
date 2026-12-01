"use client";

import { createIcon } from "../core/createIcon";

export const Flower = /* @__PURE__ */ createIcon(
  "Flower",
  [
    ["circle", { cx: "12", cy: "12", r: "3" }],
    [
      "path",
      {
        d: "M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5",
      },
    ],
    ["path", { d: "M12 7.5V9" }],
    ["path", { d: "M7.5 12H9" }],
    ["path", { d: "M16.5 12H15" }],
    ["path", { d: "M12 16.5V15" }],
    ["path", { d: "m8 8 1.88 1.88" }],
    ["path", { d: "M14.12 9.88 16 8" }],
    ["path", { d: "m8 16 1.88-1.88" }],
    ["path", { d: "M14.12 14.12 16 16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.6,
      },
    ],
  }
);
