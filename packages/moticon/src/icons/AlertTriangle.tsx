"use client";

import { createIcon } from "../core/createIcon";

export const AlertTriangle = /* @__PURE__ */ createIcon(
  "AlertTriangle",
  [
    [
      "path",
      { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" },
    ],
    ["path", { d: "M12 9v4" }],
    ["path", { d: "M12 17h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 20],
        to: { rotate: [0, -6, 5.2, -3.6, 1.8, -0.6, 0] },
        duration: 0.6,
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.4,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        origin: [12, 17],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.45,
        delay: 0.4,
      },
    ],
  }
);
