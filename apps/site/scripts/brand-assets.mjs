// Builds the logo files from public/brand/*.svg: transparent PNGs, the favicon
// and the Apple touch icon. Run with `node scripts/brand-assets.mjs`.
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";

const mark = readFileSync("public/brand/moticon-mark.svg");
const symbol = readFileSync("public/brand/moticon-symbol.svg");
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const png = (src, size, background = clear) =>
  sharp(src, { density: 3000 }).resize(size, size, { fit: "contain", background }).flatten(background.alpha ? { background } : false).png().toBuffer();

writeFileSync("public/brand/moticon-mark-512.png", await png(mark, 512));
writeFileSync("public/brand/moticon-mark-1024.png", await png(mark, 1024));
writeFileSync("public/brand/moticon-symbol-1024.png", await sharp(symbol, { density: 3000 }).resize({ width: 1024 }).png().toBuffer());

// iOS draws a transparent touch icon on black, so this one alone sits on white.
const white = { r: 255, g: 255, b: 255, alpha: 1 };
const padded = await sharp(mark, { density: 3000 }).resize(132, 132, { fit: "contain", background: clear }).png().toBuffer();
writeFileSync(
  "src/app/apple-icon.png",
  await sharp({ create: { width: 180, height: 180, channels: 4, background: white } }).composite([{ input: padded, gravity: "center" }]).png().toBuffer()
);

// favicon.ico: transparent 16, 32 and 48 px frames.
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map((s) => png(mark, s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(frames[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += frames[i].length;
  return e;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...entries, ...frames]));
console.log("brand assets written");
