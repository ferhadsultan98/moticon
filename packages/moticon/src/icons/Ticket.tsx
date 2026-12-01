"use client";

import { createIcon } from "../core/createIcon";

export const Ticket = /* @__PURE__ */ createIcon(
  "Ticket",
  [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
      },
    ],
    ["path", { d: "M13 5v2" }],
    ["path", { d: "M13 11v2" }],
    ["path", { d: "M13 17v2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
      { nodes: [1], to: { opacity: [1, 0.05, 1] }, duration: 0.4, delay: 0 },
      { nodes: [2], to: { opacity: [1, 0.05, 1] }, duration: 0.4, delay: 0.08 },
      { nodes: [3], to: { opacity: [1, 0.05, 1] }, duration: 0.4, delay: 0.16 },
    ],
  }
);
