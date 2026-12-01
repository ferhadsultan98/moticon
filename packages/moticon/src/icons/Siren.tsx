"use client";

import { createIcon } from "../core/createIcon";

export const Siren = /* @__PURE__ */ createIcon(
  "Siren",
  [
    ["path", { d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" }],
    ["path", { d: "M12 12v6" }],
    ["path", { d: "M21 12h1" }],
    ["path", { d: "M18.5 4.5 18 5" }],
    ["path", { d: "M2 12h1" }],
    ["path", { d: "M12 2v1" }],
    ["path", { d: "m4.929 4.929.707.707" }],
    ["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2, 3, 4, 5, 6], to: { opacity: [1, 0.15, 1, 0.15, 1] }, duration: 0.9 },
      {
        nodes: [7],
        origin: [12, 18],
        to: { scale: [1, 0.984, 1.072, 0.98, 1.007, 1] },
        duration: 0.45,
      },
    ],
  }
);
