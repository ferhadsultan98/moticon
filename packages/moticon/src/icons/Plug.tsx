"use client";

import { createIcon } from "../core/createIcon";

export const Plug = /* @__PURE__ */ createIcon(
  "Plug",
  [
    ["path", { d: "M15 8V2" }],
    ["path", { d: "M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" }],
    ["path", { d: "M9 8V2" }],
    ["path", { d: "M12 22v-5" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [0, 1, 2], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6 }],
  }
);
