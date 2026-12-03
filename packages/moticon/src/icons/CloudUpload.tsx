"use client";

import { createIcon } from "../core/createIcon";

export const CloudUpload = /* @__PURE__ */ createIcon(
  "CloudUpload",
  [
    ["path", { d: "M12 13v8" }],
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }],
    ["path", { d: "m8 17 4-4 4 4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 2],
        to: { y: [0, -3.5, -3.5, 2.5, 0], opacity: [1, 0, 0, 0, 1] },
        duration: 1,
        times: [0, 0.4, 0.45, 0.5, 1],
      },
      {
        nodes: [1],
        origin: [12, 12],
        to: { scale: [1, 1, 1.04, 1] },
        duration: 0.7,
        times: [0, 0.4, 0.6, 1],
      },
    ],
  }
);
