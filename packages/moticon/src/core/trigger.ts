/** The controls an icon listens to: hovering or focusing any of them plays the icons inside. */
export const TRIGGER_SELECTOR = [
  "a[href]",
  "button",
  "label",
  "summary",
  '[role="button"]',
  '[role="link"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="tab"]',
  '[role="option"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  "[data-moticon-trigger]",
].join(",");
