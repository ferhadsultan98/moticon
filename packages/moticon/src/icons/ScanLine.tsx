"use client";

import { createIcon } from "../core/createIcon";

export const ScanLine = /* @__PURE__ */ createIcon(
  "ScanLine",
  [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M7 12h10" }],
  ],
  { mode: "once", parts: [{ nodes: [4], to: { y: [0, -6.4, 6.4, 0] }, duration: 1 }] }
);
