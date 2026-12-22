import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { mdEsc, safeUrl, replaceBlock, parseProjects, pickNow, isShown, linkOf, shotFile, shotWebp, alsoTable } from "./build.mjs";
import { PROJECTS, FEATURED, MORE, SITE } from "./projects.mjs";
import { PROOF } from "./art/intro.mjs";
import intro from "./art/intro.mjs";
import tile from "./art/tile.mjs";
import site from "./art/site.mjs";

test("mdEsc escapes markdown metacharacters", () => {
  assert.equal(mdEsc("a[b](c)<d>`e`*f*_g_|h"), "a\\[b\\]\\(c\\)\\<d\\>\\`e\\`\\*f\\*\\_g\\_\\|h");
});

test("safeUrl allow-list", () => {
  assert.ok(safeUrl("https://vincentwesley.github.io/black-hole/"));
  assert.ok(safeUrl("https://metalensvgc.pages.dev"));
  assert.ok(safeUrl("https://mosspdf.pages.dev/"));
  assert.ok(safeUrl("https://editelier.pages.dev/"));
  assert.equal(safeUrl("https://editelier.pages.dev.evil.com/"), null);
  assert.ok(safeUrl("https://devpulse.vwesley.workers.dev/x"));
  assert.ok(safeUrl("https://github.com/vincentwesley/a"));
  assert.equal(safeUrl("https://other.pages.dev"), null);
  assert.equal(safeUrl("https://x.vwesley.workers.dev"), null);
  assert.equal(safeUrl("http://vwesley.dev"), null);
  assert.equal(safeUrl("javascript:alert(1)"), null);
  assert.equal(safeUrl("https://evil.example/pages.dev"), null);
  assert.equal(safeUrl("https://vwesley.dev.evil.com/"), null);
  assert.equal(safeUrl("https://user:pw@vwesley.dev/"), null);
  assert.equal(safeUrl("not a url"), null);
});

test("replaceBlock fail-safe", () => {
  assert.equal(replaceBlock("no markers", "x", "y"), null);
  assert.equal(replaceBlock("<!-- GEN:x:END -->\n<!-- GEN:x:START -->", "x", "y"), null);
  assert.equal(replaceBlock("a\n<!-- GEN:x:START -->\nold\n<!-- GEN:x:END -->\nb", "x", "new"), "a\n<!-- GEN:x:START -->\nnew\n<!-- GEN:x:END -->\nb");
});

test("parseProjects: junk gives empty, bad entries dropped", () => {
  for (const j of [null, undefined, "x", 5, {}, [], [null, 1, "a", {}], [{ name: "../x", repo: "vincentwesley/../x" }]]) assert.deepEqual(parseProjects(j), []);
  const ok = parseProjects([
    { name: "b", repo: "vincentwesley/b", url: "http://x.com", up: true },
    { name: "a", repo: "other/a" },
    { name: "c", repo: "vincentwesley/c", url: "https://metalensvgc.pages.dev", up: "yes" },
  ]);
  assert.deepEqual(ok.map((p) => p.name), ["b", "c"]);
  assert.equal(ok[0].url, null);
  assert.equal(ok[1].up, false);
});

// Text is outlined, so no <text>/@font-face may remain, only glyph <use>s.
test("intro renders in both themes with outlined text, deterministically", async () => {
  for (const t of ["dark", "light"]) {
    const svg = await intro(t);
    assert.ok(!/<text\b/.test(svg), `${t}: <text> left`);
    assert.ok(!svg.includes("@font-face"), `${t}: @font-face left`);
    assert.ok((svg.match(/<use href="#/g) || []).length >= 120, `${t}: too few glyph <use>s`);
    assert.equal(await intro(t), svg);
  }
});

test("tile renders in both themes with outlined text and escapes junk", async () => {
  const shotHref = "data:image/webp;base64,AAAA";
  for (const t of ["dark", "light"]) {
    const svg = await tile(t, { title: "<script>alert(1)</script> & \"x\"", tag: "A tagline", shotHref });
    assert.ok(!/<text\b/.test(svg) && !svg.includes("@font-face") && !svg.includes("<script"), `${t}: text not outlined or junk unescaped`);
    assert.ok((svg.match(/<use href="#/g) || []).length >= 10, `${t}: too few glyph <use>s`);
    assert.equal((svg.match(/class="stud"/g) || []).length, 6);
    assert.equal(await tile(t, { title: "<script>alert(1)</script> & \"x\"", tag: "A tagline", shotHref }), svg);
    assert.ok(!svg.includes("Live") && !svg.includes("<circle"), `${t}: pill left`);
  }
});

test("pins: 6 in pin order, first 4 featured with captures, social for all, none shown without DevPulse", () => {
  assert.deepEqual(PROJECTS.map((p) => p.name), ["glass-compiler", "safe-regex", "mosspdf", "black-hole", "sg-time-machine", "sdf-forge"]);
  assert.deepEqual(FEATURED.map((p) => p.name), ["glass-compiler", "safe-regex", "mosspdf", "black-hole"]);
  assert.ok(PROJECTS.every((p) => p.social && p.tag.length <= 34), "social missing or tagline over 34 chars");
  for (const m of FEATURED) for (const t of ["dark", "light"]) assert.ok(existsSync(new URL(`../${shotFile(m, t)}`, import.meta.url)), `${m.name}: ${t} capture missing`);
  assert.ok(!MORE.some((m) => PROJECTS.some((p) => p.name === m.name) || m.name === "vwesley.dev"), "a project is listed twice");
  assert.equal(MORE[0].name, "editelier", "Editelier (Lead tier) opens the Also built list after the pins");
  assert.ok(PROJECTS.every((p) => !isShown(new Map(), p)));
  assert.equal(linkOf(new Map(), PROJECTS[0]), "https://github.com/vincentwesley/glass-compiler");
});

test("also table: non-featured pins then MORE, escaped cells, hidden without DevPulse", () => {
  assert.equal(alsoTable(new Map()), null);
  const all = [...PROJECTS, ...MORE].map((m) => [m.name, { name: m.name, up: false, archived: false }]);
  const md = alsoTable(new Map(all)).split("\n");
  assert.equal(md[0], "| Project | What it is |");
  assert.equal(md.length, 2 + PROJECTS.length - FEATURED.length + MORE.length);
  assert.ok(md[2].includes("SG Time Machine") && md.at(-1).includes("MetaLens VGC"));
  assert.ok(md.slice(2).every((l) => (l.match(/(?<!\\)\|/g) || []).length === 3), "an unescaped | would break a row");
  const arch = new Map(all.map(([n, v]) => [n, { ...v, archived: n === "sdf-forge" }]));
  assert.ok(!alsoTable(arch).includes("SDF Forge"));
});

test("intro proof rows are the checked figures", () => {
  assert.deepEqual(PROOF.map((p) => p.text), ["65,199/65,199 Wasm spec commands", "7,606,021 regex checks vs V8", "36 PDF tools, 0 files uploaded"]);
});

test("site section: own constant, always links to vwesley.dev, brand card renders both themes without DevPulse", async () => {
  assert.equal(SITE.link, "https://vwesley.dev");
  assert.ok(!JSON.stringify(SITE).includes("github.com"));
  for (const t of ["dark", "light"]) {
    const svg = await site(t, SITE);
    assert.ok(svg.includes('viewBox="0 0 840 340"') && !/<text\b/.test(svg), `${t}: size or text not outlined`);
    for (const hex of ["#4DE3A6", "#4FC096", "#529B85", "#548079", "#557072", "#556A6F"]) assert.ok(svg.includes(`stop-color="${hex}"`), `${t}: missing ${hex}`);
    assert.ok(!svg.includes("oklch") && !svg.includes("@property"));
    assert.ok(svg.includes(`fill:${t === "dark" ? "#ffffff" : "#333333"}`));
    assert.ok(svg.includes("<title id=\"site-t\">Vin’s Atelier · vwesley.dev</title>"));
  }
});

test("pickNow: most recent push wins; unlisted and archived repos are ignored", () => {
  const by = new Map(Object.entries({
    a: { pushed: Date.parse("2026-11-18T00:00:00Z") },
    b: { pushed: Date.parse("2026-11-19T00:00:00Z") },
    old: { pushed: Date.parse("2026-11-01T00:00:00Z") },
    arch: { pushed: Date.parse("2026-11-21T00:00:00Z"), archived: true },
    "vincentwesley": { pushed: Date.parse("2026-11-22T00:00:00Z") },
  }).map(([name, v]) => [name, { name, ...v }]));
  assert.equal(pickNow(by, [{ name: "a" }, { name: "b" }, { name: "old" }, { name: "arch" }, { name: "missing" }]).name, "b");
  assert.equal(pickNow(by, [{ name: "old" }, { name: "a" }]).name, "a");
  assert.equal(pickNow(by, [{ name: "arch" }, { name: "missing" }]), null);
  assert.equal(parseProjects([{ name: "x", repo: "vincentwesley/x", pushedAt: "2026-11-20T00:00:00Z" }])[0].pushed, Date.parse("2026-11-20T00:00:00Z"));
  assert.equal(parseProjects([{ name: "x", repo: "vincentwesley/x", pushedAt: "junk" }])[0].pushed, 0);
});

test("dark and light tiles embed different images when both captures exist", async () => {
  let n = 0;
  for (const m of FEATURED) {
    const [d, l] = ["dark", "light"].map((t) => new URL(`../${shotFile(m, t)}`, import.meta.url));
    if (!existsSync(d) || !existsSync(l)) continue;
    n++;
    assert.ok(!(await shotWebp(readFileSync(d), m.focus)).equals(await shotWebp(readFileSync(l), m.focus)), `${m.name}: same image in both themes`);
  }
  assert.ok(n > 0, "no captures found");
});
