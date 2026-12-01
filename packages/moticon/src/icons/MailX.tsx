"use client";

import { createIcon } from "../core/createIcon";

export const MailX = /* @__PURE__ */ createIcon(
  "MailX",
  [
    ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }],
    ["path", { d: "m17 17 4 4" }],
    ["path", { d: "m21 17-4 4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 7],
        to: { scaleY: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
      },
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.3,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.3,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.25,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
