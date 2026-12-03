// Registers every icon: `import "@moticon/web/all"`, or one <script type="module"> from a CDN.
// The icon data comes from one module, so a browser loading this from a CDN makes a few requests, not hundreds.
import { ALL_ICONS } from "./icons/all-data.js";
import { register } from "./element.js";

register(...ALL_ICONS);

export { MoticonIconElement, register, TRIGGER_SELECTOR } from "./element.js";
export type { Easing, IconLevels, IconMotion, IconNode, IconPart, MoticonData } from "./types.js";
