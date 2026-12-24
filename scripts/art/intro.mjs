// Hero banner (840x380): house credits-card style. Header bar, dot grid, accent glow behind the character, frame + studs, a few fireflies.
// Right side: who, one-line pitch, then a test-runner panel of real results (each line is checked against its repo; see PROOF).
// Frame 0 is the finished picture: the only motion is the fireflies and a cursor blink, both off under prefers-reduced-motion.
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import sharp from "sharp";
import { esc, THEMES, frame, fireflies, rect, svgDoc } from "../lib/svg.mjs";
import { measure } from "../lib/fonts.mjs";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const W = 840, H = 380, HEAD = 44, PAD = 36;
const bodyY = HEAD + 2, bodyH = H - 2 - bodyY;
const ART_H = 300, artW = Math.round((456 / 613) * ART_H), artY = H - 2 - ART_H, TX = PAD + artW + 34;
const MONO = { family: "JetBrains Mono", weight: 500, size: 16 };

/** Results shown in the panel. Sources: glass-compiler README (WebAssembly 3.0 spec testsuite), safe-regex README (differential fuzzing vs V8), mosspdf README. */
export const PROOF = [
  { text: "65,199/65,199 Wasm spec commands", by: "glass" },
  { text: "7,606,021 regex checks vs V8", by: "safe-regex" },
  { text: "30 PDF tools, 0 files uploaded", by: "mosspdf" },
];

let artUri;
async function art() {
  if (!artUri) {
    const buf = await sharp(resolve(root, "assets/brand/creator.webp")).resize({ height: ART_H * 2 }).webp({ quality: 80 }).toBuffer();
    artUri = `data:image/webp;base64,${buf.toString("base64")}`;
  }
  return artUri;
}

export default async function intro(t) {
  const c = THEMES[t];
  const ff = fireflies({ count: 5, w: W - 8, h: bodyH, seed: 11, t, id: "in" });
  const defs = `${ff.defs}
<clipPath id="in-clip"><rect x="2" y="${bodyY}" width="${W - 4}" height="${bodyH}"/></clipPath>
<pattern id="in-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.2" fill="${c.accent}" opacity=".22"/></pattern>
<radialGradient id="in-glowg" gradientUnits="userSpaceOnUse" cx="${PAD + artW / 2}" cy="${artY + ART_H / 2}" r="250"><stop offset="0" stop-color="${c.accent}" stop-opacity=".26"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient>
<linearGradient id="in-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="in-mask"><rect x="${PAD}" y="${artY}" width="${artW}" height="${ART_H}" fill="url(#in-fade)"/></mask>`;

  // Test-runner panel: "PASS" badge + mono result, one row each, then a prompt with a blinking cursor.
  const PX = TX, PY = 226, PW = W - 2 - PAD - TX, ROW = 30, PH = 18 + ROW * (PROOF.length + 1) - 6;
  const badge = await measure("PASS", { family: "JetBrains Mono", weight: 800, size: 13 });
  const rows = PROOF.map((p, i) => {
    const y = PY + 14 + i * ROW;
    return rect(PX + 14, y, Math.ceil(badge) + 12, 20, c.accent) +
      `<text x="${PX + 20}" y="${y + 15}" font-family="'JetBrains Mono'" font-weight="800" font-size="13" fill="${c.accentFg}">PASS</text>` +
      `<text x="${PX + 26 + Math.ceil(badge) + 14}" y="${y + 15}" font-family="'JetBrains Mono'" font-weight="500" font-size="16" fill="${c.fg}">${esc(p.text)}</text>`;
  }).join("");
  const py = PY + 14 + PROOF.length * ROW + 15;
  const prompt = `<text x="${PX + 14}" y="${py}" font-family="'JetBrains Mono'" font-weight="500" font-size="16" fill="${c.muted}">$ all checks pass</text>`;
  const promptW = await measure("$ all checks pass", MONO);
  const cursor = rect(Math.round(PX + 14 + promptW + 6), py - 13, 9, 16, c.accent, ' class="in-cur"');

  const body =
    frame({ x: 2, y: 2, w: W - 4, h: H - 4, t }) +
    `<rect x="2" y="${HEAD}" width="${W - 4}" height="2" fill="${c.borderStrong}"/>` +
    `<rect x="26" y="${HEAD / 2 - 2}" width="6" height="6" fill="${c.borderStrong}"/><rect x="24" y="${HEAD / 2 - 4}" width="6" height="6" fill="${c.accent}"/>` +
    `<text x="42" y="${HEAD / 2 + 7}" font-family="'Space Grotesk'" font-weight="700" font-size="22" fill="${c.fg}">Vin’s Atelier</text>` +
    `<text x="${W - 26}" y="${HEAD / 2 + 6}" text-anchor="end" font-family="'JetBrains Mono'" font-weight="500" font-size="16" fill="${c.muted}">vwesley.dev</text>` +
    `<g clip-path="url(#in-clip)">` +
    `<rect x="2" y="${bodyY}" width="${W - 4}" height="${bodyH}" fill="url(#in-glowg)"/>` +
    `<rect x="2" y="${bodyY}" width="${W - 4}" height="${bodyH}" fill="url(#in-dots)"/>` +
    `<g transform="translate(4 ${bodyY})">${ff.body}</g>` +
    `<g mask="url(#in-mask)"><image href="${await art()}" x="${PAD}" y="${artY}" width="${artW}" height="${ART_H}"/></g>` +
    `</g>` +
    `<text x="${TX}" y="112" font-family="'Space Grotesk'" font-weight="700" font-size="58" fill="${c.fg}">Hi, I’m Vin</text>` +
    `<text x="${TX}" y="150" font-family="'Inter'" font-weight="500" font-size="22" fill="${c.muted}">Software engineer · Singapore</text>` +
    `<text x="${TX}" y="196" font-family="'Space Grotesk'" font-weight="600" font-size="29" fill="${c.fg}">I build software you can see inside.</text>` +
    rect(PX - 2, PY - 2, PW + 4, PH + 4, c.borderSoft) + rect(PX, PY, PW, PH, c.bg) +
    rows + prompt + cursor;
  return svgDoc({
    w: W, h: H, id: "in", title: "Hi, I’m Vin",
    desc: `Hi, I’m Vin, a software engineer in Singapore. I build software you can see inside. Results: ${PROOF.map((p) => p.text).join("; ")}. Vin’s Atelier, vwesley.dev.`,
    defs, css: `${ff.css}@keyframes in-blink{0%,49%{opacity:1}50%,100%{opacity:0}}.in-cur{animation:in-blink 1.2s steps(1) infinite}`, body,
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { sheet } = await import("../lib/preview.mjs");
  await sheet("intro", intro, { width: 840, vw: 1300 });
}
