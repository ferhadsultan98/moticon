"use client";

import { createIcon } from "../core/createIcon";

export const Minus = /* @__PURE__ */ createIcon(
  "Minus",
  [["path", { d: "M5 12h14" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleX: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.5,
      },
    ],
  }
);
