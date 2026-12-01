"use client";

import { createIcon } from "../core/createIcon";

export const Sword = /* @__PURE__ */ createIcon(
  "Sword",
  [
    ["path", { d: "m11 19-6-6" }],
    ["path", { d: "m5 21-2-2" }],
    ["path", { d: "m8 16-4 4" }],
    ["path", { d: "M9.5 17.5 21 6V3h-3L6.5 14.5" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: "all", origin: [4, 20], to: { rotate: [0, -18, 9, 0] }, duration: 0.7 }],
  }
);
