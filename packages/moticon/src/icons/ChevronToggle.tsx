"use client";

import { createIcon } from "../core/createIcon";

export const ChevronToggle = /* @__PURE__ */ createIcon(
  "ChevronToggle",
  [["path", { d: "m6 9 6 6 6-6" }]],
  {
    mode: "hold",
    toggle: true,
    parts: [{ nodes: "all", origin: [12, 12], to: { rotate: 180 } }],
  }
);
