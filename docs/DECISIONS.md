# Decisions

Newest at the bottom. Each entry is the decision, then the reason.

**P1. The profile is rebuilt from scratch as the front door of Vin's Atelier.**
The old README was a 5-link list. Nothing from it is worth keeping.

**P2. The README is dark-first, uses `<picture>` per image, and the fallback `<img>` is the dark variant.**
The house default is dark. Every SVG paints its own background, so the fallback still reads on GitHub light.

**P3. Every image is a self-contained SVG: inline `<style>`, base64 woff2 subsets, and data-URI images.**
SVG loaded as an image can't fetch anything (RESEARCH §3–4). Subsetting keeps each font to a few KB.

**P4. The logo is embedded as a nested `<image href="data:image/svg+xml;base64,…">` of the untouched `_house/brand/svg` file.**
This keeps the logo byte-exact: never recoloured or redrawn. It also avoids the generic `SVGID_*` gradient-id clash. The variants are `name-b` and `atelier-b` on dark, and `name-a` and `atelier-a` on light. The avatar is `mark-b` on `#11150e`.

**P5. Logo licence in a public repo.**
`_house/brand/PROVENANCE.md` allows the logo in Vin's Atelier projects, all rights reserved. It requires the artist credit and never the `.ai`/`.pdf` source files. So `assets/brand/` is excluded from MIT in `NOTICE.md`, generated SVGs that embed it inherit that restriction, and the README credits Portus Workstation (@portus_workstation / @wason25_pz). `source/` is never copied.

**P6. No third-party runtime image hosts, and that includes DevPulse's `/card` and `/shot` URLs.**
Those URLs are our own, but they would put a live dependency and a Camo fetch on every view. The workflow downloads the data and screenshots and commits static files instead.

**P7. Data comes from DevPulse `/api/projects` (uptime, live URL, screenshot, commits) plus the GitHub REST API (public repos, recent commits).**
Both are real and already aggregated. Only public repos ever appear.

**P8. The weekly schedule is re-enabled, alongside `workflow_dispatch` and push-on-`scripts/**`.**
The data is now real (DevPulse), not placeholders. The owner explicitly asked for the workflow. Actions are free on a public repo. Output is deterministic, so unchanged data makes no commit.

**P9. Featured cards: black-hole, sdf-forge, MetaLensVGC, safe-regex.**
Each is live with 100% 30-day uptime, polished, and visually or technically striking. Together they cover graphics, tools, data and security.

**P10. "More from the atelier" lists glass-compiler, sg-time-machine, koi-pond, devpulse and the Chrome extensions.**
These are real, public projects that are either live or released. Pagehold ("coming soon") and little-sql (a stub) are left out until they're finished.
Synthwave Drive was removed from the profile at the owner's request on 11 Dec 2026.
sg-rail, AccessEase and gfx-kit were scrapped by the owner on 12 Dec 2026; AccessEase was dropped from repo-surface.md (the other two were never listed).

**P11. Pins, in order: black-hole, sdf-forge, MetaLensVGC, safe-regex, glass-compiler, sg-time-machine.**
Skimmers read pins first (RESEARCH §7). This order leads with the strongest visual and ends with data. llm-microscope would qualify, but its Pages site is down.

**P12. No star counts or contribution-streak cards.**
Every repo has 0 stars, so the numbers would undersell the work. Uptime, live-site count and commits are real and flattering.

**P13. Fandom stays off the profile, apart from MetaLens VGC.**
MetaLens is an engineering showcase (a data pipeline and a dashboard), so it stays, with a one-line non-affiliation note.

**P15. Repo surface.**
- Every public repo that gets promoted carries a plain one-sentence description in the house voice, a homepage set to its live URL when one exists, and 4–7 accurate topics. I set these with `gh repo edit`, which is allowed.
- Pagehold and little-sql are left as they are, because they aren't finished.
- Existing good descriptions stay as they are.
- The exact values are in `docs/repo-surface.md`.

**P16. Social previews.**
- Each pinned repo gets a 1280×640 house-style PNG under 1 MB: the screenshot, the title, a one-line description and the `mark-b` logo.
- They live in `assets/social/`.
- They're uploaded by hand, because GitHub has no API for this.

**P17. Profile fields.**
- The gh token has no `user` scope, so the name, bio, location and website are owner steps.
- The values are in `docs/next-session.md`. The owner chose to keep the legal name `Vincent Wesley` as the display name, with the bio `Software Engineer` and no company field (2026-11-20). That overrides the "Vin" suggestion.

**P14. Email.**
The approved public address belongs to the personal side, so there's no email button. Contact goes through vwesley.dev.

**P18. Redesign for clarity (owner feedback 2026-11-20): intro card replaces the header; simpler image-first project cards with text in markdown; workbench and jar collapsed; footer credits.**
The credits-card look now introduces Vin. Each featured card is a screenshot with a title band and a Live pill, with the description and links as real text underneath. This supersedes the P9 card style (chips, copy and uptime inside the image); the P9 project choice stands.

**P19. Minimal redesign (owner, 2026-11-20): the earlier card and panel layout felt busy. Now one calm banner, plain text and a link list; pins carry the visuals. Supersedes P9, P10 and P18 layout parts.**
The README is the banner, one sentence, one h3 with eight links and a footer. Only DevPulse is fetched (live URL and up). The URL allow-list is exact hosts.

**P20. Middle ground (owner, 2026-11-20): credits-card banner and a 6-tile screenshot gallery; P19 felt underwhelming.**
Banner: header bar, dot grid, glow, frame, few fireflies (no logo; the bar names the studio). Gallery: `scripts/art/tile.mjs` (screenshot 16:9, title and tagline band, live dot), three rows of two, plus an "Also:" text line. Screenshots: DevPulse download (image/*, <3 MB) or `shotFile`, sharp-cropped to 800x450 webp in `assets/shots/` (kept if the download fails). Supersedes the P19 list; fail-safe, host allow-list and `?v=` hashes unchanged.

**P21. Design review (owner, 2026-11-20): navigation row, sharper intro, generated Now line, image-forward tiles with a Live pill, logo footer.**
The "Now" line is the most recently pushed project among PROJECTS and MORE (`pickNow`). Tiles are 400x289 (64px band, 28px title, Live pill only when up). The "More on vwesley.dev" line was dropped because the nav row covers it.

**P22. vwesley.dev gets its own section; gallery = the 6 pinned projects (owner, 2026-11-20).**
`### My website` sits between the Now line and the gallery: one full-width card (`tile.mjs` `wide`: 840x442, same frame and 64px band) linking to https://vwesley.dev, configured in `SITE` (not in DevPulse, always shown, no repo). The gallery is Black Hole, SDF Forge, MetaLens VGC, safe-regex, Glass Compiler, SG Time Machine (3 rows x 2), matching the pins; the nav row keeps "Website". Supersedes the P21 site tile.

**P24. One logo on the page.**
The vwesley.dev brand card carries the </Atelier> logo, so the footer logo is removed. The small print keeps the artist credit.

**P25. Theme-matched screenshots, captured locally; DevPulse screenshots dropped.**
The dark tile embeds a dark-mode capture and the light tile a light-mode one (`assets/shots-src/<name>-{dark,light}.webp`, 1600x900). They are made by hand with `node scripts/art/capture.mjs` (playwright, local only, never CI) by forcing each site's own theme key, then sharp-cropped to 800x450 by the build. DevPulse stays for live/up and links only; its screenshot download, `shotFile` and `assets/shots/` are gone. `social.mjs` uses the dark captures.

**P26. MossPDF and Squeeze join "More projects"; Editelier and little-sql wait until they ship (2026-12-12).**
The tracker asked for MossPDF, Squeeze, Little SQL and Editelier. MossPDF (live at mosspdf.pages.dev) and Squeeze (live at vincentwesley.github.io/squeeze) are shipped, so they are added to `MORE` with lines taken from their own READMEs, and `mosspdf.pages.dev` joins the link allow-list. Editelier is an early scaffold (its README says "Status: early scaffold (M0)") and little-sql's README has no description yet, so listing them would claim work that isn't there; per "Done when" (shipped projects only) they are left out until each ships.

**P27. Full redo around proof (owner, 2026-12-14: "i dont really like my current github profile").**
- Pitch: "I build software you can see inside." The hero keeps the credits-card frame and the creator art and adds a test-runner panel with three checked results (Glass 65,199/65,199 WebAssembly spec commands, safe-regex 7,606,021 differential checks vs V8, MossPDF 36 tools with no uploads). Each figure is copied from that project's README; change `PROOF` in `intro.mjs` only when the README changes.
- Pins and order: glass-compiler, safe-regex, mosspdf, black-hole, sg-time-machine, sdf-forge. The first four are tiles (2x2, shorter phone scroll than 3x2); the rest and `MORE` share one "Also built" table. MetaLens VGC moves from tile to table (fandom on the first screen, P13); its disclaimer stays in the small print.
- The vwesley.dev brand card moves from the top to the end ("More on my website"); the nav row already links the site first. Nav drops Experience and Contact (both on vwesley.dev) and adds LinkedIn.
- Employer is not named on the profile (privacy); the intro names no company.
- Clearslip is off the list: the owner is withdrawing its store listing and may make the repo private.
- `assets/avatar-art.png` is an optional profile picture made from the creator art (`scripts/art/avatar-art.mjs`). Uploading it is an owner step. Supersedes P20–P23 layout parts; fail-safe, host allow-list, outlined text and `?v=` hashes unchanged.

**P28. Editelier joins the "Also built" table, first after the pins (23 Dec 2026).**
Vin's project tracker now ranks Editelier tier 1 (Lead), and it has shipped: v0.5.0 is released on GitHub and editelier.pages.dev is its live landing page. P26's reason for leaving it out (an M0 scaffold) no longer holds. It gets a table row, not a tile, because a tile needs new dark and light captures of a live site, which the weekly build doesn't take. `editelier.pages.dev` joins the host allow-list; until DevPulse reports the live URL, the row links the repo.

**P29. The list comes from Vin Context (25 Dec 2026).**
`scripts/from-context.mjs` reads vin-context's `projects.yaml` and writes `scripts/context.json`: name, status and address of the public projects only (vin-context is private, so nothing about a private project may land here). The build shows a project only if it is in that file, and uses its address when DevPulse has none, so Editelier's row now opens its landing page. The one-line descriptions and the order stay in `projects.mjs`, because Vin Context holds facts only. Tests fail when a listed project isn't public there, when a shipped public one has no line, or when the README differs from what the scripts make. `node scripts/build.mjs --offline` rebuilds without the network. Little SQL joined the table; MossPDF's count is 30 tools (v3 folded several of the old 36 into one another), as in its README.
