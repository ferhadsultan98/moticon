"use client";

import { createIcon } from "../core/createIcon";

export const Command = /* @__PURE__ */ createIcon(
  "Command",
  [
    ["path", { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.8,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
