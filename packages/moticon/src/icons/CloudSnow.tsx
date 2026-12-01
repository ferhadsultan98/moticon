"use client";

import { createIcon } from "../core/createIcon";

export const CloudSnow = /* @__PURE__ */ createIcon(
  "CloudSnow",
  [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }],
    ["path", { d: "M8 15h.01" }],
    ["path", { d: "M8 19h.01" }],
    ["path", { d: "M12 17h.01" }],
    ["path", { d: "M12 21h.01" }],
    ["path", { d: "M16 15h.01" }],
    ["path", { d: "M16 19h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0,
      },
      {
        nodes: [3],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0.08,
      },
      {
        nodes: [5],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0.16,
      },
      {
        nodes: [2],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0.24,
      },
      {
        nodes: [4],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0.32,
      },
      {
        nodes: [6],
        to: { y: [0, 2.8, -1.8, 0], opacity: [1, 0, 0, 1] },
        duration: 1.1,
        times: [0, 0.45, 0.5, 1],
        delay: 0.4,
      },
    ],
  }
);
