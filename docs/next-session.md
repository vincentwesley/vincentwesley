## Status
- Status: In review
- Updated: 2026-12-25
- This session (24 Dec, builder): the open PRs (#4 and #6 profile redo, #5 weekly build's permissions) are now one draft, so Vin merges once; #2 and #3 are inside #4 and get closed. Also (25 Dec): the projects listed now come from Vin Context (scripts/from-context.mjs, P29), Little SQL joined 'Also built', MossPDF's count is 30 tools, Dependabot follows house's preset.
- Earlier (23 Dec, draft into the redo's branch): Editelier added first in `MORE` (Vin's tracker tier 1 Lead; v0.5.0 released, landing page live), `editelier.pages.dev` on the link allow-list (P28). Until DevPulse has its live URL the row links the repo.
- Earlier session (14 Dec): full redo on Vin's ask (P27): proof hero, 4 featured tiles, "Also built" table, "How I work", site card moved to the end; MossPDF captures; avatar option `assets/avatar-art.png`
- Next step: after merge, check the Monday build kept the README stable; when vin-context's projects.yaml changes, run `node scripts/from-context.mjs ../vin-context/projects.yaml`, then `node scripts/build.mjs --offline`
- Waiting on Vin: review and merge the redo PR (it supersedes the MossPDF and AccessEase PRs); owner steps (pins, bio, avatar) are in the PR

> Update at the end of any session that changed state. Keep it lean.

Continue work on the **GitHub profile** (repo `vincentwesley/vincentwesley`, folder `vincentwesley-profile`, shows at github.com/vincentwesley once the repo is public).
Handover 2026-11-20. The rebuild is done and pushed to main. Tests pass (14), two builds in a row are byte-identical, and the pre-public check passes. The repo is **public** and the profile renders live; the dark/light swap is verified on github.com.
Profile fields: on 2026-11-20 the owner kept the name, bio and avatar. On 2026-12-14 he said he doesn't like the profile, so the redo PR offers a new bio and an avatar option; both stay his choice (P27).

## Before anything
1. `git pull`. The weekly Action commits `chore: refresh profile data [skip ci]`.
2. Read `docs/DECISIONS.md` (P1–P29) and skim `docs/RESEARCH.md`.
3. Never edit `assets/brand/*`. They are byte-exact copies of `_house/brand/svg`, all rights reserved (`NOTICE.md`).

## How to work here
- `npm test` runs unit tests. `node scripts/build.mjs` regenerates `assets/intro-*.svg`, `assets/site-*.svg`, `assets/tiles/*.svg` (featured only), and the README GEN blocks (intro, now, built, also, site). It only calls DevPulse (live/up, links), so it needs no token. Tile screenshots are committed captures, not downloaded.
- **Refresh screenshots** (manual, local, never CI): `node scripts/art/capture.mjs [name ...]` captures each project's live site in dark and light at 1600x900 into `assets/shots-src/<name>-{dark,light}.webp` (per-site theme keys and dialog dismissals are in its `TARGETS`; Black Hole's scene is dark by nature, only its UI turns light). Then run `node scripts/build.mjs`.
- `node scripts/qa.mjs` renders through GitHub's markdown API (needs `gh` auth) and saves headless screenshots to `qa-output/{dark,light}-{1280,375}.png`. Add `--links` to check links.
- Art lives in `scripts/art/*.mjs`: `intro.mjs` (hero with the PASS panel; its `PROOF` rows must match the projects' READMEs), `avatar-art.mjs` (500x500 profile picture option from the creator art, sharp only, run by hand), `tile.mjs` (gallery tile), `site.mjs` (vwesley.dev brand card) and `social.mjs` (renders `assets/social/*.png` from `assets/shots-src`; not part of the build; uses the dark captures).
- Project copy lives in `scripts/projects.mjs`; which projects are public comes from Vin Context (`scripts/context.json`, P29). Live data comes from DevPulse `/api/projects`.
- All text in the SVGs is outlined to paths, so no fonts load at view time. Static frames are the final state, which covers reduced motion.
- `.gitattributes` forces LF. Keep it, or the embedded logo bytes drift between machines.
- Workflow `build-profile.yml` runs on Mondays, on manual dispatch, and on pushes to `scripts/**`. Actions are free once the repo is public.

## Current state
- Sections (P27): hero banner (who, pitch, PASS panel of checked results), nav row (5 links), intro sentence, "Now" line (GEN:now), "Featured" (GEN:built, the first 4 pins as 2x2 tiles), "Also built" (GEN:also, markdown table: the other 2 pins, then `MORE`), "How I work" (3 bullets + toolbox), "More on my website" (GEN:site brand card), small print.
- Pins (owner step): glass-compiler, safe-regex, mosspdf, black-hole, sg-time-machine, sdf-forge, the same order as `PROJECTS`.
- Repo descriptions, topics and homepages are set on 16 public repos (`docs/repo-surface.md`).
- The owner uploads social previews (`assets/social/`) by hand. MossPDF has none yet: run `node scripts/art/social.mjs` locally (needs Playwright's Chromium).
- Clearslip left the list (P27): its store listing is being withdrawn and the repo may go private.

## Known gaps / ideas
1. llm-microscope belongs in the pins and list once its Pages site is deployed (add to `PROJECTS`; add its host to the allow-list in `build.mjs`).
2. The GitHub mobile app may always show the light variant (unverified).
3. Editelier (scaffold, site editelier.pages.dev) and little-sql (README has no description yet) are left out until they ship (P26). When they do, add them to `MORE`, with `editelier.pages.dev` in the `HOSTS` allow-list in `build.mjs`, and take each line from its README.
4. Squeeze and MossPDF link to their live sites only if DevPulse reports a homepage that is up; otherwise the build links the repo. Squeeze's repo homepage was unset in Nov (`repo-surface.md`).

Report outcomes only. Owner steps go last.
