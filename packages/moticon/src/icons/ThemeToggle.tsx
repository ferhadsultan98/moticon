"use client";

import { createIcon } from "../core/createIcon";

export const ThemeToggle = /* @__PURE__ */ createIcon(
  "ThemeToggle",
  [
    ["circle", { cx: "12", cy: "12", r: "4" }],
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M12 20v2" }],
    ["path", { d: "m4.93 4.93 1.41 1.41" }],
    ["path", { d: "m17.66 17.66 1.41 1.41" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "m6.34 17.66-1.41 1.41" }],
    ["path", { d: "m19.07 4.93-1.41 1.41" }],
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
      },
    ],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [1, 2, 3, 4, 5, 6, 7, 8],
        origin: [12, 12],
        to: { scale: 0.3, opacity: 0, rotate: 45 },
      },
      { nodes: [0], origin: [12, 12], to: { scale: 0.5, opacity: 0 } },
      {
        nodes: [9],
        origin: [12, 12],
        from: { opacity: 0, rotate: -90, scale: 0.5 },
        to: { opacity: 1, rotate: 0, scale: 1 },
      },
    ],
  }
);
