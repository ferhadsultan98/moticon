"use client";

import { createIcon } from "../core/createIcon";

export const LoaderCircle = /* @__PURE__ */ createIcon(
  "LoaderCircle",
  [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, 360] },
        duration: 0.8,
        ease: "linear",
      },
    ],
  }
);
