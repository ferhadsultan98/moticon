"use client";

import { createIcon } from "../core/createIcon";

export const Watch = /* @__PURE__ */ createIcon(
  "Watch",
  [
    ["path", { d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" }],
    ["path", { d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" }],
    ["circle", { cx: "12", cy: "12", r: "6" }],
    ["path", { d: "M12 10v2.2l1.6 1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        origin: [12, 12],
        to: { rotate: [0, -28.8, 381.6, 352.8, 360] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
