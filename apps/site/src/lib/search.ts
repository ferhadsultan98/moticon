import type { IconMeta } from "@/lib/icons";

/**
 * Icon search for the catalog and the Ctrl+K palette. It understands the
 * words people type for a UI action even when the icon is named for the
 * object ("delete" finds Trash, "gear" finds Settings), and forgives one
 * typo in longer words ("calender", "notifcation").
 */

/** Everyday words for an action, mapped to the words icons are tagged with. */
const SYNONYMS: Record<string, string[]> = {
  delete: ["trash", "remove", "bin"],
  remove: ["trash", "minus", "x", "delete"],
  bin: ["trash"],
  gear: ["settings", "cog"],
  cog: ["settings"],
  preferences: ["settings", "sliders"],
  options: ["settings", "sliders", "ellipsis"],
  house: ["home"],
  profile: ["user", "account"],
  account: ["user"],
  person: ["user"],
  people: ["users"],
  close: ["x", "cancel"],
  cancel: ["x", "close"],
  add: ["plus", "new", "create"],
  new: ["plus", "add", "sparkle"],
  create: ["plus", "pencil"],
  edit: ["pencil", "pen"],
  write: ["pencil", "pen"],
  find: ["search"],
  magnifier: ["search"],
  email: ["mail"],
  envelope: ["mail"],
  inbox: ["mail", "inbox"],
  notification: ["bell", "badge"],
  notifications: ["bell"],
  alert: ["bell", "triangle", "warning"],
  warning: ["alert", "triangle"],
  error: ["x", "alert", "circle"],
  success: ["check", "badge-check"],
  done: ["check"],
  ok: ["check"],
  tick: ["check"],
  like: ["heart", "thumbs up"],
  love: ["heart"],
  favorite: ["heart", "star", "bookmark"],
  favourite: ["heart", "star", "bookmark"],
  save: ["bookmark", "download", "save"],
  loading: ["loader", "spinner"],
  spinner: ["loader"],
  wait: ["loader", "hourglass", "clock"],
  reload: ["refresh", "rotate"],
  sync: ["refresh", "cloud"],
  photo: ["camera", "image"],
  picture: ["image", "camera"],
  time: ["clock", "timer"],
  date: ["calendar"],
  event: ["calendar"],
  schedule: ["calendar", "clock"],
  money: ["dollar", "coins", "wallet", "banknote"],
  payment: ["credit card", "wallet", "dollar"],
  pay: ["credit card", "wallet"],
  cart: ["shopping"],
  shop: ["shopping", "store"],
  basket: ["shopping"],
  logout: ["log out"],
  "sign out": ["log out"],
  login: ["log in"],
  "sign in": ["log in"],
  hamburger: ["menu"],
  visible: ["eye"],
  show: ["eye"],
  hide: ["eye off", "eye"],
  password: ["eye", "lock", "key"],
  mute: ["volume", "mic"],
  sound: ["volume", "music"],
  audio: ["volume", "music", "headphones"],
  location: ["map pin", "map", "navigation"],
  place: ["map pin"],
  gps: ["map pin", "navigation", "locate"],
  call: ["phone"],
  chat: ["message"],
  comment: ["message"],
  reply: ["message", "corner"],
  "dark mode": ["moon", "theme"],
  dark: ["moon", "theme"],
  light: ["sun", "lightbulb", "theme"],
  theme: ["sun", "moon"],
  rate: ["star"],
  rating: ["star"],
  secure: ["lock", "shield"],
  security: ["lock", "shield"],
  internet: ["wifi", "globe"],
  network: ["wifi", "signal"],
  directory: ["folder"],
  document: ["file"],
  url: ["link"],
  chain: ["link"],
  duplicate: ["copy"],
  clipboard: ["copy", "clipboard"],
  submit: ["send"],
  ai: ["sparkles", "sparkle", "bot", "brain"],
  robot: ["bot"],
  magic: ["sparkles", "sparkle"],
  celebrate: ["party"],
  confetti: ["party"],
  emoji: ["smile", "laugh", "face"],
  happy: ["smile", "laugh"],
  sad: ["frown"],
  fullscreen: ["fullscreen", "expand"],
  sidebar: ["sidebar", "panel"],
  grid: ["layout grid", "view"],
  list: ["list", "view"],
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim();

/** "HeartToggle" -> "heart toggle". */
const words = (name: string) => normalize(name.replace(/([a-z0-9])([A-Z])/g, "$1 $2"));

/** True when a and b differ by at most one edit (insert, delete, change or swap). */
function oneEdit(a: string, b: string) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    const swapped = a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
    return swapped || a.slice(i + 1) === b.slice(i + 1);
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

interface Indexed {
  meta: IconMeta;
  name: string;
  terms: string[];
}

const cache = new WeakMap<IconMeta[], Indexed[]>();

function index(icons: IconMeta[]) {
  let built = cache.get(icons);
  if (!built) {
    built = icons.map((meta) => ({
      meta,
      name: words(meta.name),
      terms: [
        ...meta.tags.map(normalize),
        ...(meta.aliases ?? []).map(words),
        normalize(meta.mechanic),
        normalize(meta.category),
      ],
    }));
    cache.set(icons, built);
  }
  return built;
}

/**
 * How well one icon matches one query word; 0 is no match. `strict` (for
 * synonyms) only counts whole words, so "bin" doesn't find Binoculars.
 */
function scoreWord(entry: Indexed, word: string, strict = false) {
  if (entry.name === word) return 100;
  if (entry.name.split(" ").includes(word)) return 70;
  if (entry.terms.includes(word)) return 40;
  if (strict) return entry.terms.some((t) => t.split(" ").includes(word)) ? 25 : 0;
  if (entry.name.replace(/ /g, "").startsWith(word)) return 60;
  if (word.length >= 3 && entry.name.includes(word)) return 45;
  if (entry.terms.some((t) => t.startsWith(word))) return 30;
  if (word.length >= 3 && entry.terms.some((t) => t.includes(word))) return 20;
  if (word.length >= 4) {
    const tokens = [...entry.name.split(" "), ...entry.terms.flatMap((t) => t.split(" "))];
    if (tokens.some((t) => t.length >= 4 && oneEdit(t, word))) return 15;
  }
  return 0;
}

function scoreQuery(entry: Indexed, query: string) {
  const parts = query.split(/\s+/).filter(Boolean);
  // A whole phrase that is itself a synonym ("sign out", "dark mode").
  let phrase = 0;
  for (const alt of SYNONYMS[query] ?? []) phrase = Math.max(phrase, scoreWord(entry, alt, true) * 0.8 * parts.length);
  let total = 0;
  for (const part of parts) {
    let best = scoreWord(entry, part);
    for (const alt of SYNONYMS[part] ?? []) best = Math.max(best, scoreWord(entry, alt, true) * 0.8);
    if (!best) return phrase;
    total += best;
  }
  return Math.max(total, phrase);
}

/** Icons matching the query, best first. An empty query returns every icon in order. */
export function searchIcons(icons: IconMeta[], query: string): IconMeta[] {
  const q = normalize(query);
  if (!q) return icons;
  return index(icons)
    .map((entry) => ({ meta: entry.meta, score: scoreQuery(entry, q) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.meta.name.localeCompare(b.meta.name))
    .map((r) => r.meta);
}
