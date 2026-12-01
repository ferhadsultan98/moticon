"use client";

import { createIcon } from "../core/createIcon";

export const Check = /* @__PURE__ */ createIcon(
  "Check",
  [["path", { d: "M20 6 9 17l-5-5" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.5,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
