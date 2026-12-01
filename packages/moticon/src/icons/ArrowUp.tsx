"use client";

import { createIcon } from "../core/createIcon";

export const ArrowUp = /* @__PURE__ */ createIcon(
  "ArrowUp",
  [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]],
  { mode: "hold", parts: [{ nodes: "all", to: { y: -3.2 } }] }
);
