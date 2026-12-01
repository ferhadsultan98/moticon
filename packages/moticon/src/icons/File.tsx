"use client";

import { createIcon } from "../core/createIcon";

export const File = /* @__PURE__ */ createIcon(
  "File",
  [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { rotate: [0, 1.32, -6, 1.68, -0.6, 0], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.7,
      },
    ],
  }
);
