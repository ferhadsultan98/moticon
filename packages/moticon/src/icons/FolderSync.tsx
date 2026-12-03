"use client";

import { createIcon } from "../core/createIcon";

export const FolderSync = /* @__PURE__ */ createIcon(
  "FolderSync",
  [
    [
      "path",
      {
        d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",
      },
    ],
    ["path", { d: "M12 10v4h4" }],
    ["path", { d: "m12 14 1.535-1.605a5 5 0 0 1 8 1.5" }],
    ["path", { d: "M22 22v-4h-4" }],
    ["path", { d: "m22 18-1.535 1.605a5 5 0 0 1-8-1.5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2, 3, 4],
        origin: [17, 16],
        to: { rotate: [0, 180] },
        duration: 0.8,
        ease: [0.65, 0, 0.35, 1],
      },
    ],
  }
);
