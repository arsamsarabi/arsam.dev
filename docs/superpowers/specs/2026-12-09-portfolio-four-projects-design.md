# Portfolio four-projects refresh

Date: 2026-12-09  
Status: approved for planning (pending written-spec review)

## Goal

Make Arsam’s public surfaces talk about four products consistently:

1. **Linkdean** — self-hostable bookmarks (`linkdean.app`)
2. **Homa** — self-hostable calendar (`homa.day`)
3. **Tanoor** — self-hostable recipe / cooking companion (`tanoor.app`)
4. **Ashare Mandegar (اشعار ماندگار)** — Persian poetry site (`asharemandegar.com`)

Surfaces to update: **arsam.dev**, **arsamsarabi** (GitHub profile README), **arsam-cli**, and each project’s **README**. Screenshots first, then copy and layout.

## Non-goals

- No new product features in the four apps beyond what is needed to seed realistic screenshots.
- No cross-promotion between Ashare Mandegar and the Linkdean / Homa / Tanoor trio (either direction).
- No changes to npm package cards on arsam.dev beyond Typewriter flavour lines.
- No force-push, release, or deploy as part of this work unless asked later.

## Decisions (locked)

| Topic | Choice |
| --- | --- |
| Surfaces | arsam.dev + arsamsarabi + arsam-cli (+ four READMEs) |
| Screenshot sources | Local seeded stacks for Linkdean, Homa, Tanoor; **live** public site for Ashare Mandegar |
| Shot types | Landing **and** in-app (or public content pages for Ashare); light + dark where themes exist |
| Profile + CLI | Featured projects with blurbs/links/screenshots on profile; new **Projects** section in CLI |
| Cross-links | Linkdean ↔ Homa ↔ Tanoor in “Also by Arsam”; Ashare stands alone |
| Approach | Screenshot-first, then copy |

## Capture plan

### Environments

| Project | How | Notes |
| --- | --- | --- |
| Linkdean | `make dev` → http://localhost:5173 | First API compile is slow; complete first-run / seed enough library data |
| Homa | `bun run dev` → http://localhost:5180 | Seed calendars/events; capture week/month and one settings view |
| Tanoor | `bun run dev` → http://localhost:5190 | Complete onboarding; seed a few recipes; capture library + cooking/recipe view if available |
| Ashare Mandegar | https://asharemandegar.com (and/or https://ashare-mandegar.arsam.app) | Public pages only — home, poem/browse. No admin |

Port conflicts: something may already hold `:3000`; cronhub may hold Docker Postgres on `:5432`. Sequence stacks or remap ports rather than fighting cronhub.

### Asset destinations

| Consumer | Path pattern |
| --- | --- |
| Project READMEs | `{project}/docs/media/screenshots/*-{light\|dark}.webp` (create dirs for Tanoor / Ashare as needed) |
| arsam.dev app cards | `arsam.dev/public/images/apps/{slug}-{light\|dark}.webp` for `homa`, `linkdean`, `tanoor`, `ashare-mandegar` |
| Promo / hero (optional) | Reuse existing promo patterns for Linkdean/Homa; add Tanoor gallery only — no new promo video required in this pass |

Minimum in-app set (illustrative; adjust to what the UI actually offers after seed):

- **Linkdean:** library grid, search or explorer, vault or shared folder (match existing gallery coverage; refresh stale frames)
- **Homa:** week view, Jalali/month or agenda, calendars filter/settings
- **Tanoor:** recipe list/home after login, one recipe detail (and cooking mode if shipped)
- **Ashare:** landing, one poem / collection view

Landing shots: each product’s public marketing URL (local marketing page if the monorepo serves one; otherwise production marketing site is fine for landing only — in-app remains local for the three apps).

## Per-surface design

### arsam.dev

- Extend `MY_APPS` in `src/constants/projects.ts` to four entries with title, description, link, light/dark screenshot paths, and status (`development` \| `beta` \| `production` \| `maintenance`).
- Reflow `HomePage.tsx`: stop hard-coding exactly two `AppRow`s; support four apps without breaking the bento layout (extra rows after the existing package/see-more pattern is acceptable).
- Add Typewriter commands that mention Tanoor and Ashare Mandegar lightly (keep the playful tone).
- Refresh Homa/Linkdean descriptions only if current copy is stale vs README reality.

### arsamsarabi

- Add a **Featured projects** (or equivalent) section to the profile README with all four products: name, one–two sentence blurb, primary URL + GitHub link, and screenshot(s) or linked images from the project repos / raw.githubusercontent.
- Keep existing stats / snake / books / socials unless they collide with the new section; place Featured projects above or below Tools in a way that reads as portfolio-first.

### arsam-cli

- Add a **Projects** résumé section (extend `SectionTitles`, `resume` data, menu wiring).
- Content: one short blurb + URL per project for all four.
- Bump `APP_CONFIG.lastUpdated` to Dec 2026 (or the ship date).
- Align About / employment voice with Staff title if the profile already says Staff and the CLI still says senior — only if a one-line consistency fix is obvious; do not rewrite the whole résumé.

### Project READMEs

| Project | Updates |
| --- | --- |
| **Linkdean** | Refresh screenshot assets if UI drifted; expand “Also by Arsam” to include **Homa** and **Tanoor** (not Ashare). Soft-touch copy if features table is outdated. |
| **Homa** | Same: refresh screenshots as needed; “Also by” → Linkdean + Tanoor. |
| **Tanoor** | Bring Overview / Features / Roadmap in line with what is actually on `main` (auth, recipes, etc. — README currently understates). Add Screenshots gallery. Add “Also by Arsam” with Linkdean + Homa. |
| **Ashare Mandegar** | Replace the one-line README with a proper project README (what it is, stack highlights, live URL, screenshots). **No** “Also by” links to Linkdean/Homa/Tanoor. |

## Consistency rules

- Ashare Mandegar never appears in Linkdean/Homa/Tanoor READMEs’ “Also by”; those three never appear in Ashare’s README.
- On arsam.dev / profile / CLI, all four appear together — isolation applies only to project-README cross-promotion.
- Prefer existing screenshot naming (`*-light.webp` / `*-dark.webp`) and `<picture>` dark-mode patterns already used in Linkdean/Homa READMEs.
- Copy stays concrete and product-true; no fake “production” status for early apps.

## Verification

- Open each local app (and Ashare live) and confirm captured images match current UI.
- Visually check arsam.dev home with four apps in light and dark.
- Render arsamsarabi README preview (GitHub or local markdown preview).
- Run `arsam-cli` and open the new Projects section.
- Grep READMEs: Ashare must not appear in the trio’s “Also by”; trio must not appear in Ashare’s README.

## Out of scope follow-ups (explicit)

- Promo videos for Tanoor / Ashare
- Publishing new npm version of `arsam` unless requested
- Deploying arsam.dev / restarting production demos

## Product framing

- **Tanoor** is very early development: copy must say so wherever Tanoor is presented (arsam.dev, profile, CLI, its README, and “Also by” blurbs). Do not imply a polished UI.
