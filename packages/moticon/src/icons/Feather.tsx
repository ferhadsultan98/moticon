"use client";

import { createIcon } from "../core/createIcon";

export const Feather = /* @__PURE__ */ createIcon(
  "Feather",
  [
    [
      "path",
      {
        d: "M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z",
      },
    ],
    ["path", { d: "M16 8 2 22" }],
    ["path", { d: "M17.488 15H9" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -12, 9, 0], y: [0, -1.6, 0, 0] },
        duration: 1.1,
      },
    ],
  }
);
