// Favicon set from the Ganga Tiram mark (public/brand/ganga-tiram-mark.svg)
//   app/icon.svg        vector favicon for modern browsers
//   app/favicon.ico     16/32/48 px, for everything else
//   app/apple-icon.png  180 px, full-bleed: iOS rounds the corners itself
// Run: node scripts/make-brand-icons.mjs
import fs from "node:fs";
import sharp from "sharp";

const mark = fs.readFileSync("public/brand/ganga-tiram-mark.svg", "utf8");
const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 72 * (size / 100) * 4 }).resize(size, size).png().toBuffer();

fs.writeFileSync("app/icon.svg", mark);

const squared = mark.replace(/ rx="[\d.]+"/, "");
await sharp(await png(squared, 180)).flatten({ background: "#ffffff" }).toFile("app/apple-icon.png");

// ICO with PNG-encoded entries: 6-byte header, a 16-byte directory entry per
// size, then the PNGs back to back.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(mark, s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4); // colour planes
  header.writeUInt16LE(32, e + 6); // bits per pixel
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
fs.writeFileSync("app/favicon.ico", Buffer.concat([header, ...images]));

console.log("app/icon.svg\napp/favicon.ico\napp/apple-icon.png");
