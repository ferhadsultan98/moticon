"use client";

import { createIcon } from "../core/createIcon";

export const Wallet = /* @__PURE__ */ createIcon(
  "Wallet",
  [
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" }],
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      },
    ],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.6 }],
  }
);
