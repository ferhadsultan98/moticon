"use client";

import { createIcon } from "../core/createIcon";

export const Baby = /* @__PURE__ */ createIcon(
  "Baby",
  [
    [
      "path",
      {
        d: "M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
      },
    ],
    ["path", { d: "M15 12h.01" }],
    ["path", { d: "M9 12h.01" }],
    ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 20],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.8,
      },
      {
        nodes: [3],
        origin: [12, 16.2],
        to: { scale: [1, 0.843, 1.45, 0.888, 1.045, 1] },
        duration: 0.6,
        delay: 0.15,
      },
    ],
  }
);
