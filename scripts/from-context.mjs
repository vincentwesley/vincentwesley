// Vin Context (private repo) -> scripts/context.json (committed): the facts the profile build needs about each PUBLIC project.
// Run after projects.yaml changes: node scripts/from-context.mjs ../vin-context/projects.yaml
// Then the README: node scripts/build.mjs --offline (or let the weekly build do it).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const REPO = /^https:\/\/github\.com\/vincentwesley\/([A-Za-z0-9._-]{1,100})$/;

/** Reads the one flat shape projects.yaml uses (a list of `key: value` maps). Anything else is an error, never a guess. */
export function readContext(yaml) {
  const items = [];
  let started = false;
  for (const [i, line] of yaml.split(/\r?\n/).entries()) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    if (line === "projects:") { started = true; continue; }
    const m = started && /^(?: {2}(- )| {4})([a-z_]+):(?: (.*))?$/.exec(line);
    if (!m || (!m[1] && !items.length)) throw new Error(`projects.yaml line ${i + 1}: unexpected shape`);
    if (m[1]) items.push({});
    const v = (m[3] ?? "").trim().replace(/^(["'])(.*)\1$/, "$2");
    items.at(-1)[m[2]] = v === "" || v === "null" ? null : v;
  }
  return items;
}

/** Public projects only, and only these fields: names of private projects must never reach this public repo. */
export function publicFacts(items) {
  return items
    .filter((p) => p.visibility === "public" && REPO.test(p.repo ?? ""))
    .map((p) => ({ name: REPO.exec(p.repo)[1], status: p.status, live: p.live }))
    .filter((p) => p.name !== "vincentwesley");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) { console.error("usage: node scripts/from-context.mjs <path to vin-context/projects.yaml>"); process.exit(1); }
  const facts = publicFacts(readContext(readFileSync(file, "utf8")));
  if (!facts.length) throw new Error("no public projects found; nothing written");
  writeFileSync(new URL("./context.json", import.meta.url), `[\n${facts.map((f) => `  ${JSON.stringify(f)}`).join(",\n")}\n]\n`);
  console.log(`context.json: ${facts.length} public projects`);
}
