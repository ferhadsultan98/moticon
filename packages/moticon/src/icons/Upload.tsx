"use client";

import { createIcon } from "../core/createIcon";

export const Upload = /* @__PURE__ */ createIcon(
  "Upload",
  [
    ["path", { d: "M12 3v12" }],
    ["path", { d: "m17 8-5-5-5 5" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [0, 1], to: { y: [0, 0.704, -3.2, 0.896, -0.32, 0] }, duration: 0.6 }],
  }
);
