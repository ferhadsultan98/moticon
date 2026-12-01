"use client";

import { createIcon } from "../core/createIcon";

export const MailPlus = /* @__PURE__ */ createIcon(
  "MailPlus",
  [
    ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }],
    ["path", { d: "M19 16v6" }],
    ["path", { d: "M16 19h6" }],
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
        nodes: [2, 3],
        origin: [19, 19],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
