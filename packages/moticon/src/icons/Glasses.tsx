"use client";

import { createIcon } from "../core/createIcon";

export const Glasses = /* @__PURE__ */ createIcon(
  "Glasses",
  [
    ["path", { d: "M2.5 13 5 7c.7-1.3 1.4-2 3-2" }],
    ["path", { d: "M21.5 13 19 7c-.7-1.3-1.5-2-3-2" }],
    ["path", { d: "M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" }],
    ["circle", { cx: "6", cy: "15", r: "4" }],
    ["circle", { cx: "18", cy: "15", r: "4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: "all", to: { y: [0, 0.422, -1.92, 0.538, -0.192, 0] }, duration: 0.6 }],
  }
);
