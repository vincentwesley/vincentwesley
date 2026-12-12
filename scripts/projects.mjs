// Hand-curated copy. Live data (url, up) comes from DevPulse at build time.
export const OWNER = "vincentwesley";

// vwesley.dev has its own full-width section (not in DevPulse: always shown, always links to `link`, never a repo).
export const SITE = { name: "site", link: "https://vwesley.dev", title: "vwesley.dev", tag: "Projects, experience, résumé and contact, all in one place", alt: "Vin’s Atelier: visit vwesley.dev for projects, experience, résumé and contact" };

// Gallery order (3 rows of 2, the 6 pinned projects). `tag`: tile tagline (<= 34 chars). `focus`: sharp gravity for the 16:9 crop (default centre).
// README list order. `social` and `note` feed only scripts/art/social.mjs. Screenshots: assets/shots-src/<name>-{dark,light}.webp (scripts/art/capture.mjs).
export const PROJECTS = [
  { name: "black-hole", title: "Black Hole", focus: "south", tag: "Fly around a black hole", line: "fly around a real-time black hole in your browser", social: { line: "A black hole you can fly around in the browser. Every pixel is a traced ray of light.", chips: ["WebGL2", "GLSL", "Ray tracing"] } },
  { name: "sdf-forge", title: "SDF Forge", tag: "3D shapes from nodes", line: "build 3D shapes from nodes, then 3D-print them", social: { line: "Build 3D shapes in the browser by connecting nodes, then 3D-print them.", chips: ["React", "WebGL", "3D printing"] } },
  {
    name: "MetaLensVGC", title: "MetaLens VGC", tag: "VGC metagame from real data", line: "Pokémon VGC metagame stats from real tournament data",
    social: { line: "A metagame dashboard for Pokémon Champions VGC, built from real tournament data.", chips: ["Dashboard", "Cross-filter", "VGC 2026"] },
    note: "Fan project, not affiliated with Nintendo, Game Freak or The Pokémon Company.",
  },
  { name: "safe-regex", title: "safe-regex", tag: "A regex engine that can’t hang", line: "a JavaScript regex engine that can’t hang", social: { line: "A JavaScript-compatible regex engine that runs in linear time, so ReDoS can't happen.", chips: ["TypeScript", "Zero deps", "Linear time"] } },
  { name: "glass-compiler", title: "Glass Compiler", focus: "south", tag: "A compiler you can see through", line: "a compiler you can see through, stage by stage", social: { line: "A compiler you can see through: tokens, syntax tree, bytecode and a stepping VM, all linked.", chips: ["Compiler", "VM", "TypeScript"] } },
  { name: "sg-time-machine", title: "SG Time Machine", tag: "Singapore’s data on a time slider", line: "Singapore’s live open data, archived on a time slider", social: { line: "A growing archive of Singapore's live open-data feeds, browsable on a time-slider map.", chips: ["Open data", "MapLibre", "Singapore"] } },
];

// Short list under the gallery, one line each (live link if up, else the repo). `line` also feeds the "Now" sentence.
export const MORE = [
  { name: "koi-pond", title: "Koi Pond", line: "a WebGL koi pond with ripples you make yourself" },
  { name: "llm-microscope", title: "LLM Microscope", line: "GPT-2 running in your browser, with its attention on show" },
  { name: "devpulse", title: "DevPulse", line: "a live status board for all my projects" },
  { name: "tldr-panel", title: "TL;DR Panel", line: "a Chrome extension that summarises any page on your device" },
  { name: "clearslip", title: "Clearslip", line: "a Chrome ad blocker that shows you what it blocked" },
  { name: "mosspdf", title: "MossPDF", line: "private PDF tools that run entirely in your browser" },
  { name: "squeeze", title: "Squeeze", line: "DEFLATE, zlib, gzip and PNG written from scratch in TypeScript" },
];
