"use client";

import { createIcon } from "../core/createIcon";

export const Pill = /* @__PURE__ */ createIcon(
  "Pill",
  [
    ["path", { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" }],
    ["path", { d: "m8.5 8.5 7 7" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 0.85,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
