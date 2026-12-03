"use client";

import { createIcon } from "../core/createIcon";

export const BookmarkToggle = /* @__PURE__ */ createIcon(
  "BookmarkToggle",
  [
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
      },
    ],
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
        fill: "currentColor",
      },
    ],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.86, 1.08, 1] },
        duration: 0.42,
        times: [0, 0.3, 0.7, 1],
      },
      {
        nodes: [1],
        origin: [12, 12],
        from: { scale: 0, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
