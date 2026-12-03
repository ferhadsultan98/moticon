"use client";

import { createIcon } from "../core/createIcon";

export const FolderToggle = /* @__PURE__ */ createIcon(
  "FolderToggle",
  [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      },
    ],
    [
      "path",
      {
        d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      },
    ],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [12, 12], to: { scale: 0.5, opacity: 0 } },
      {
        nodes: [1],
        origin: [12, 12],
        from: { scale: 0.5, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
