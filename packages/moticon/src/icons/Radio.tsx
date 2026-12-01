"use client";

import { createIcon } from "../core/createIcon";

export const Radio = /* @__PURE__ */ createIcon(
  "Radio",
  [
    ["circle", { cx: "12", cy: "12", r: "2" }],
    ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478" }],
    ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134" }],
    ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134" }],
    ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.874, 1.36, 0.91, 1.036, 1] },
        duration: 0.6,
      },
      {
        nodes: [1],
        origin: [12, 12],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0,
      },
      {
        nodes: [4],
        origin: [12, 12],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.09,
      },
      {
        nodes: [2],
        origin: [12, 12],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.15,
      },
      {
        nodes: [3],
        origin: [12, 12],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.15,
      },
    ],
  }
);
