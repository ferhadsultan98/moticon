/**
 * The icon pages' "Lottie" download: the icon's Lottie file (built from
 * packages/lottie into /lottie) in the color and stroke width set on the page.
 */

type LottieItem = { ty?: string; it?: LottieItem[]; c?: { sid?: string; k?: unknown }; w?: { k?: unknown } };

function hexToRgba(value: string): [number, number, number, number] | null {
  const match = /^#([0-9a-f]{6})$/i.exec(value.trim());
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1].map(
    (v) => Math.round(v * 1000) / 1000
  ) as [number, number, number, number];
}

function paint(items: LottieItem[], color: number[] | null, strokeWidth: number) {
  for (const item of items) {
    if (item.ty === "gr" && item.it) paint(item.it, color, strokeWidth);
    if (item.ty === "st" && item.w) item.w.k = strokeWidth;
    if (color && (item.ty === "st" || item.ty === "fl") && item.c?.sid === "color") item.c.k = color;
  }
}

export async function downloadLottie(name: string, { color, strokeWidth }: { color: string; strokeWidth: number }) {
  const response = await fetch(`/lottie/${name}.json`);
  if (!response.ok) throw new Error(`No Lottie file for ${name}`);
  const animation = await response.json();
  const rgba = hexToRgba(color);
  for (const layer of animation.layers ?? []) paint(layer.shapes ?? [], rgba, strokeWidth);
  // Players that read slots get the same color through the "color" slot.
  if (rgba && animation.slots?.color) animation.slots.color.p.k = rgba;

  const url = URL.createObjectURL(new Blob([JSON.stringify(animation)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
