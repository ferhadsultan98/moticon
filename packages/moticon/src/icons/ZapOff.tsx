"use client";

import { createIcon } from "../core/createIcon";

export const ZapOff = /* @__PURE__ */ createIcon(
  "ZapOff",
  [
    ["path", { d: "M10.768 5.111 13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625" }],
    ["path", { d: "m18.889 13.232.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844" }],
    [
      "path",
      {
        d: "m7.94 7.94-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5",
      },
    ],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
