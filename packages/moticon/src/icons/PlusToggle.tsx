"use client";

import { createIcon } from "../core/createIcon";

export const PlusToggle = /* @__PURE__ */ createIcon(
  "PlusToggle",
  [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]],
  {
    mode: "hold",
    toggle: true,
    parts: [{ nodes: "all", origin: [12, 12], to: { rotate: 135 } }],
  }
);
