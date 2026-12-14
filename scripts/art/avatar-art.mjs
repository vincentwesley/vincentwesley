// Profile picture option made from Vin's own character art (assets/brand/creator.webp, all rights reserved; read, never edited).
// 500x500 PNG: head-and-shoulders crop on a soft mint ground with the house dot grid, safe inside GitHub's circle mask.
// Owner step: upload by hand at github.com/settings/profile (the gh token has no user scope). Run: node scripts/art/avatar-art.mjs
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const S = 500, GROUND = "#dcefe3", DOT = "#14673a";

export default async function avatarArt() {
  const crop = await sharp(resolve(root, "assets/brand/creator.webp"))
    .extract({ left: 120, top: 0, width: 336, height: 336 }) // hair, glasses and smile; source is 456x613
    .resize(430, 430)
    .png().toBuffer();
  const dots = Array.from({ length: 36 * 36 }, (_, i) => `<circle cx="${(i % 36) * 14 + 7}" cy="${Math.floor(i / 36) * 14 + 7}" r="1.2"/>`).join("");
  const ground = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><rect width="${S}" height="${S}" fill="${GROUND}"/>` +
    `<radialGradient id="g" cx=".55" cy=".45" r=".6"><stop offset="0" stop-color="#4fe0a0" stop-opacity=".35"/><stop offset="1" stop-color="#4fe0a0" stop-opacity="0"/></radialGradient>` +
    `<rect width="${S}" height="${S}" fill="url(#g)"/><g fill="${DOT}" opacity=".14">${dots}</g></svg>`,
  );
  return sharp(ground).composite([{ input: crop, left: 40, top: 62 }]).png({ compressionLevel: 9 }).toBuffer();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(resolve(root, "assets/avatar-art.png"), await avatarArt());
  console.log("wrote assets/avatar-art.png");
}
