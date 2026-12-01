"use client";

import { createIcon } from "../core/createIcon";

export const MicOff = /* @__PURE__ */ createIcon(
  "MicOff",
  [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }],
    ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2" }],
    ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2" }],
    ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [5],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
