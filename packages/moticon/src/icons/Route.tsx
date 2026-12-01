"use client";

import { createIcon } from "../core/createIcon";

export const Route = /* @__PURE__ */ createIcon(
  "Route",
  [
    ["circle", { cx: "18", cy: "5", r: "3" }],
    ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }],
    ["circle", { cx: "6", cy: "19", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.55,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        origin: [6, 19],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
      },
      {
        nodes: [0],
        origin: [18, 5],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.5,
      },
    ],
  }
);
