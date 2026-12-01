"use client";

import { createIcon } from "../core/createIcon";

export const FileText = /* @__PURE__ */ createIcon(
  "FileText",
  [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
    ["path", { d: "M10 9H8" }],
    ["path", { d: "M16 13H8" }],
    ["path", { d: "M16 17H8" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.12,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [4],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.24,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
