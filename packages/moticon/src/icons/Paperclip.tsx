"use client";

import { createIcon } from "../core/createIcon";

export const Paperclip = /* @__PURE__ */ createIcon(
  "Paperclip",
  [
    [
      "path",
      {
        d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -12, 10.4, -7.2, 3.6, -1.2, 0] },
        duration: 0.7,
      },
    ],
  }
);
