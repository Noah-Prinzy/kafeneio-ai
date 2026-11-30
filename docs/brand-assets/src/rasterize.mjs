// Rasterize favicon SVGs to PNG and ICO.
// Usage: node rasterize.mjs <path to docs/brand-assets>     (needs the `sharp` package)
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2];
const fav = (f) => join(root, "favicon", f);
const png = (src, size, out) =>
  sharp(readFileSync(fav(src)), { density: 72 * (size / 64) * 4 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(fav(out));

await png("favicon-small.svg", 16, "favicon-16.png");
await png("favicon-small.svg", 32, "favicon-32.png");
await png("favicon.svg", 48, "favicon-48.png");
await png("icon-square.svg", 180, "apple-touch-icon.png");
await png("favicon.svg", 192, "icon-192.png");
await png("favicon.svg", 512, "icon-512.png");
await png("icon-maskable.svg", 512, "icon-maskable-512.png");

// favicon.ico holding the 16, 32 and 48 px PNGs
const imgs = [16, 32, 48].map((s) => ({ s, b: readFileSync(fav(`favicon-${s}.png`)) }));
const head = Buffer.alloc(6 + 16 * imgs.length);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(imgs.length, 4);
let offset = head.length;
imgs.forEach(({ s, b }, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e);
  head.writeUInt8(s, e + 1);
  head.writeUInt16LE(1, e + 4);
  head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(b.length, e + 8);
  head.writeUInt32LE(offset, e + 12);
  offset += b.length;
});
writeFileSync(fav("favicon.ico"), Buffer.concat([head, ...imgs.map((i) => i.b)]));
console.log("rasterized");
