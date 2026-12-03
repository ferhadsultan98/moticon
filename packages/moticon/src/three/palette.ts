// One glossy color family per category, plus a deeper accent for the icon's smallest part.
export const PALETTE: Record<string, { color: string; accent: string }> = {
  "Arrows & Navigation": { color: "#4f7dff", accent: "#2b54e0" },
  "Interface & Actions": { color: "#18c37a", accent: "#0b8f57" },
  Communication: { color: "#ffb21f", accent: "#ff7a1a" },
  "Media & Entertainment": { color: "#ff4f8b", accent: "#d92d6b" },
  "Devices & Tech": { color: "#6c7bff", accent: "#4b55e6" },
  "Files & Documents": { color: "#38a8ff", accent: "#1679d9" },
  "Weather & Nature": { color: "#2ec5d3", accent: "#ffb21f" },
  "Status & Alerts": { color: "#ff5a4e", accent: "#ffb21f" },
  "Commerce & Finance": { color: "#22c55e", accent: "#f5b100" },
  "Security & Access": { color: "#8b5cf6", accent: "#6d3ee8" },
  "Health & Science": { color: "#ff4d6d", accent: "#2ec5d3" },
  "Food & Drink": { color: "#ff8a3d", accent: "#e85d1a" },
  "Objects & Tools": { color: "#7c8aa5", accent: "#ffb21f" },
  "People & Body": { color: "#f59e0b", accent: "#d97706" },
  "Time & Calendar": { color: "#14b8a6", accent: "#ff7a1a" },
  "Charts & Data": { color: "#3b82f6", accent: "#18c37a" },
  Animals: { color: "#f97316", accent: "#c2410c" },
  Toggles: { color: "#0ea5e9", accent: "#18c37a" },
  Loaders: { color: "#6366f1", accent: "#22d3ee" },
  Reactions: { color: "#ff4f8b", accent: "#ffb21f" },
  Miscellaneous: { color: "#a855f7", accent: "#7e22ce" },
};

export function colorsFor(category: string) {
  return PALETTE[category] ?? PALETTE.Miscellaneous;
}
