import { iconRegistry, type MoticonIconMeta } from "@moticon/react/registry";
import * as MoticonIcons from "@moticon/react";
import type { MoticonIcon } from "@moticon/react";

/** Per-icon metadata straight from the package's server-safe registry. */
export type IconMeta = MoticonIconMeta;

export const iconMeta: IconMeta[] = iconRegistry;

/** Only use from client components: on the server these are client references. */
export const iconComponents = MoticonIcons as unknown as Record<string, MoticonIcon>;

export function getIconComponent(name: string) {
  return iconComponents[name];
}
