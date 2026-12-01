"use client";

import { createIcon } from "../core/createIcon";

export const Download = /* @__PURE__ */ createIcon(
  "Download",
  [
    ["path", { d: "M12 15V3" }],
    ["path", { d: "m7 10 5 5 5-5" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [0, 1], to: { y: [0, -0.704, 3.2, -0.896, 0.32, 0] }, duration: 0.6 }],
  }
);
