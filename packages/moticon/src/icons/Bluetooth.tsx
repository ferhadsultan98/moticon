"use client";

import { createIcon } from "../core/createIcon";

export const Bluetooth = /* @__PURE__ */ createIcon(
  "Bluetooth",
  [["path", { d: "m7 7 10 10-5 5V2l5 5L7 17" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.8,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
