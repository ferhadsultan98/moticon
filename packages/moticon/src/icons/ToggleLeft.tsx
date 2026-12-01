"use client";

import { createIcon } from "../core/createIcon";

export const ToggleLeft = /* @__PURE__ */ createIcon(
  "ToggleLeft",
  [
    ["rect", { rx: "7", x: "2", y: "5", width: "20", height: "14" }],
    ["circle", { cx: "9", cy: "12", r: "3" }],
  ],
  { mode: "hold", parts: [{ nodes: [1], to: { cx: 15 } }] }
);
