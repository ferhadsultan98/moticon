"use client";

import { createIcon } from "../core/createIcon";

export const Droplet = /* @__PURE__ */ createIcon(
  "Droplet",
  [
    [
      "path",
      {
        d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { scaleY: [1, 0.82, 1.09, 1], scaleX: [1, 1.108, 0.946, 1] },
        duration: 0.8,
      },
    ],
  }
);
