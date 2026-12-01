"use client";

import { createIcon } from "../core/createIcon";

export const PawPrint = /* @__PURE__ */ createIcon(
  "PawPrint",
  [
    [
      "path",
      {
        d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",
      },
    ],
    ["circle", { cx: "11", cy: "4", r: "2" }],
    ["circle", { cx: "18", cy: "8", r: "2" }],
    ["circle", { cx: "20", cy: "16", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [11, 4],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
      },
      {
        nodes: [2],
        origin: [18, 8],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.08,
      },
      {
        nodes: [3],
        origin: [20, 16],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.16,
      },
    ],
  }
);
