"use client";

import { createIcon } from "../core/createIcon";

export const Presentation = /* @__PURE__ */ createIcon(
  "Presentation",
  [
    ["path", { d: "M2 3h20" }],
    ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" }],
    ["path", { d: "m7 21 5-5 5 5" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [0, 1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.6 }],
  }
);
