"use client";

import { createIcon } from "../core/createIcon";

export const Apple = /* @__PURE__ */ createIcon(
  "Apple",
  [
    ["path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }],
    [
      "path",
      {
        d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12.5, 6],
        to: { rotate: [0, -4.8, 22.4, -13.6, 7.2, -2.4, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
      {
        nodes: [1],
        origin: [12, 14],
        to: { scale: [1, 0.975, 1.072, 0.982, 1.007, 1] },
        duration: 0.7,
      },
    ],
  }
);
