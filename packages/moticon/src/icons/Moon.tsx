"use client";

import { createIcon } from "../core/createIcon";

export const Moon = /* @__PURE__ */ createIcon(
  "Moon",
  [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, 4.95, -22.5, 6.3, -2.25, 0] },
        duration: 1,
      },
    ],
  }
);
