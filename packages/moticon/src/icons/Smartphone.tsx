"use client";

import { createIcon } from "../core/createIcon";

export const Smartphone = /* @__PURE__ */ createIcon(
  "Smartphone",
  [
    ["rect", { rx: "2", ry: "2", x: "5", y: "2", width: "14", height: "20" }],
    ["path", { d: "M12 18h.01" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: "all", to: { x: [0, -1.28, 1.28, -0.88, 0.48, -0.16, 0] }, duration: 0.5 }],
  }
);
