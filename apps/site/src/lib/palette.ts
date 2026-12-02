"use client";

import { PALETTE } from "@moticon/react/3d";

export { PALETTE };

/** The 3D set's colors for a category: the same defaults each 3D icon ships with. */
export function colorsFor(category: string) {
  return PALETTE[category] ?? PALETTE.Miscellaneous;
}
