"use client";

import { createIcon } from "../core/createIcon";

export const PlusMinusToggle = /* @__PURE__ */ createIcon(
  "PlusMinusToggle",
  [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]],
  {
    mode: "hold",
    toggle: true,
    parts: [{ nodes: [1], origin: [12, 12], to: { rotate: 90 } }],
  }
);
