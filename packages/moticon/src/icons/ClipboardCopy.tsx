"use client";

import { createIcon } from "../core/createIcon";

export const ClipboardCopy = /* @__PURE__ */ createIcon(
  "ClipboardCopy",
  [
    ["rect", { rx: "1", ry: "1", x: "8", y: "2", width: "8", height: "4" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v4" }],
    ["path", { d: "M21 14H11" }],
    ["path", { d: "m15 10-4 4 4 4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [2, 3, 4], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.6 }],
  }
);
