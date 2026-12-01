"use client";

import { createIcon } from "../core/createIcon";

export const ListChecks = /* @__PURE__ */ createIcon(
  "ListChecks",
  [
    ["path", { d: "M13 5h8" }],
    ["path", { d: "M13 12h8" }],
    ["path", { d: "M13 19h8" }],
    ["path", { d: "m3 7 2 2 4-4" }],
    ["path", { d: "m3 17 2 2 4-4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [4],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.2,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [0],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [1],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.18,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.26,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
