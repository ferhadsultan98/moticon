"use client";

import { createIcon } from "../core/createIcon";

export const FileMinus = /* @__PURE__ */ createIcon(
  "FileMinus",
  [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
    ["path", { d: "M9 15h6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        origin: [12, 15],
        to: { scaleX: [1, 1.154, 0.3, 1.196, 0.93, 1] },
        duration: 0.5,
      },
    ],
  }
);
