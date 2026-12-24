// Hand-curated copy and order. Which projects are public comes from Vin Context (context.json); live data (url, up) from DevPulse at build time.
export const OWNER = "vincentwesley";

// vwesley.dev closes the page as its own full-width card (not in DevPulse: always shown, always links to `link`, never a repo).
export const SITE = { name: "site", link: "https://vwesley.dev", title: "vwesley.dev", tag: "Projects, experience, résumé and contact, all in one place", alt: "Vin’s Atelier: visit vwesley.dev for projects, experience, résumé and contact" };

// The 6 pinned repos, in pin order. The first FEATURED_COUNT get a screenshot tile (2 rows of 2); the rest join the "Also built" table.
// `tag`: tile tagline (<= 34 chars, states the proof). `focus`: sharp gravity for the 16:9 crop (default centre).
// `social` feeds only scripts/art/social.mjs. Screenshots: assets/shots-src/<name>-{dark,light}.webp.
export const FEATURED_COUNT = 4;
export const PROJECTS = [
  { name: "glass-compiler", title: "Glass Compiler", focus: "south", tag: "Passes all 65,199 Wasm spec checks", line: "a compiler and WebAssembly VM you can see through, stage by stage", social: { line: "A compiler you can see through: tokens, syntax tree, bytecode and a stepping VM, all linked.", chips: ["Compiler", "VM", "TypeScript"] } },
  { name: "safe-regex", title: "safe-regex", tag: "A regex engine that can’t hang", line: "a JavaScript regex engine that runs in linear time, fuzzed 7.6M times against V8", social: { line: "A JavaScript-compatible regex engine that runs in linear time, so ReDoS can't happen.", chips: ["TypeScript", "Zero deps", "Linear time"] } },
  { name: "mosspdf", title: "MossPDF", tag: "30 PDF tools, nothing uploaded", line: "30 PDF tools that run entirely on your device and prove it", social: { line: "30 PDF tools that run entirely in your browser. Your files never leave your device.", chips: ["TypeScript", "Offline", "Private"] } },
  { name: "black-hole", title: "Black Hole", focus: "south", tag: "Fly around a black hole", line: "a real-time black hole you can fly around, lit by 9,096 real stars", social: { line: "A black hole you can fly around in the browser. Every pixel is a traced ray of light.", chips: ["WebGL2", "GLSL", "Ray tracing"] } },
  { name: "sg-time-machine", title: "SG Time Machine", tag: "Singapore’s data on a time slider", line: "Singapore’s live open data, archived on a time slider", social: { line: "A growing archive of Singapore's live open-data feeds, browsable on a time-slider map.", chips: ["Open data", "MapLibre", "Singapore"] } },
  { name: "sdf-forge", title: "SDF Forge", tag: "3D shapes from nodes", line: "build 3D shapes from nodes, then 3D-print them", social: { line: "Build 3D shapes in the browser by connecting nodes, then 3D-print them.", chips: ["React", "WebGL", "3D printing"] } },
];
export const FEATURED = PROJECTS.slice(0, FEATURED_COUNT);

// Rest of the "Also built" table, after the non-featured pins (live link if up, else the repo). `line` also feeds the "Now" sentence.
export const MORE = [
  { name: "editelier", title: "Editelier", line: "a free Windows video and photo editor that runs on your device, with no account and no watermark" },
  { name: "llm-microscope", title: "LLM Microscope", line: "GPT-2 running in your browser, with its attention on show" },
  { name: "little-sql", title: "Little SQL", line: "a SQL database engine written from scratch in Rust that opens real SQLite files" },
  { name: "squeeze", title: "Squeeze", line: "DEFLATE, zlib, gzip and PNG written from scratch in TypeScript" },
  { name: "koi-pond", title: "Koi Pond", line: "a WebGL koi pond with ripples you make yourself" },
  { name: "tldr-panel", title: "TL;DR Panel", line: "a Chrome extension that summarises any page on your device" },
  { name: "devpulse", title: "DevPulse", line: "a live status board for all my projects" },
  {
    name: "MetaLensVGC", title: "MetaLens VGC", line: "Pokémon VGC metagame stats from real tournament data",
    note: "Fan project, not affiliated with Nintendo, Game Freak or The Pokémon Company.",
  },
];
