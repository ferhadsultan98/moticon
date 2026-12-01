"use client";

import { createIcon } from "../core/createIcon";

export const MailOpen = /* @__PURE__ */ createIcon(
  "MailOpen",
  [
    [
      "path",
      {
        d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
      },
    ],
    ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 10],
        to: { scaleY: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
      },
    ],
  }
);
