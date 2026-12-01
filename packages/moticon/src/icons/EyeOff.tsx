"use client";

import { createIcon } from "../core/createIcon";

export const EyeOff = /* @__PURE__ */ createIcon(
  "EyeOff",
  [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      },
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      },
    ],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 2],
        origin: [12, 12],
        to: { scaleY: [1, 0.05, 1.1, 1] },
        duration: 0.4,
        times: [0, 0.4, 0.75, 1],
      },
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
