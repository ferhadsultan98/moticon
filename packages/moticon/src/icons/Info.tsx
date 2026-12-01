"use client";

import { createIcon } from "../core/createIcon";

export const Info = /* @__PURE__ */ createIcon(
  "Info",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M12 16v-4" }],
    ["path", { d: "M12 8h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [12, 8],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.45,
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
