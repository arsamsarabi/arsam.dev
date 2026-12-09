# Portfolio Four Projects Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Capture fresh screenshots and update arsam.dev, arsamsarabi, arsam-cli, and the four project READMEs so Linkdean, Homa, Tanoor, and Ashare Mandegar are presented consistently.

**Architecture:** Screenshot-first. Local seeded stacks for Linkdean/Homa/Tanoor; live public site for Ashare. Assets land in each project’s `docs/media/screenshots/` and `arsam.dev/public/images/apps/`. Then copy/layout updates. Cross-promote only Linkdean↔Homa↔Tanoor in project READMEs; Ashare stays isolated there. All four appear together on site/profile/CLI.

**Tech Stack:** Docker/Bun/Make for local apps; Cursor browser / Playwright-style capture for screenshots; Next.js (arsam.dev), Markdown READMEs, TypeScript CLI (arsam-cli).

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-four-projects-design.md`

## Global Constraints

- Ashare Mandegar must not appear in Linkdean/Homa/Tanoor “Also by”; those three must not appear in Ashare’s README.
- Local for Linkdean/Homa/Tanoor in-app shots; live for Ashare public pages.
- Prefer `*-light.webp` / `*-dark.webp` and existing `<picture>` patterns.
- Do not commit unless the user asks (user git rule); plan “Commit” steps mean stage-ready only unless told otherwise.
- Do not fight cronhub on host `:5432` — use each project’s published dev ports / compose networks.

## Review Focus

- Empty or first-run UI captured as “product” → seed before shooting.
- `HomePage` still hard-coded to two apps after `MY_APPS` grows → reflow must render four.
- CLI `SectionTitles` union out of sync with `resume` keys → TypeScript must pass.
- Ashare leaks into trio READMEs (or reverse) via copy-paste → grep gate.
- Dark/light screenshots swapped or wrong theme → verify filenames match theme.

## File map

| Area | Create / modify |
| --- | --- |
| Screenshots | `{linkdean,homa,tanoor,ashare-mandegar}/docs/media/screenshots/*` |
| arsam.dev cards | `public/images/apps/{homa,linkdean,tanoor,ashare-mandegar}-{light,dark}.webp` |
| arsam.dev data | `src/constants/projects.ts`, `src/components/home/HomePage.tsx`, `src/components/home/Typewriter.tsx` |
| Profile | `arsamsarabi/README.md` (+ optional `assets/images/`) |
| CLI | `arsam-cli/src/types.ts`, `src/data/resume.ts`, `src/config/constants.ts` (lastUpdated) |
| READMEs | `linkdean/README.md`, `homa/README.md`, `tanoor/README.md`, `ashare-mandegar/README.md` |

---

### Task 1: Capture screenshots (local trio + live Ashare)

**Files:**
- Create/overwrite: screenshot webps under each project `docs/media/screenshots/`
- Create/overwrite: `arsam.dev/public/images/apps/{slug}-{light,dark}.webp`

**Interfaces:**
- Produces: named assets consumed by Tasks 2–5:
  - Card heroes: `homa-light.webp`, `homa-dark.webp`, `linkdean-light.webp`, `linkdean-dark.webp`, `tanoor-light.webp`, `tanoor-dark.webp`, `ashare-mandegar-light.webp`, `ashare-mandegar-dark.webp` in arsam.dev
  - README gallery frames for each product (reuse Linkdean/Homa naming where refreshing; for Tanoor e.g. `recipes-light.webp` / `recipes-dark.webp`, `recipe-detail-light.webp` / `recipe-detail-dark.webp`; for Ashare e.g. `home-light.webp`, `poem-light.webp` — dark variants if the live site has a theme toggle, else single theme is OK and document in README)

- [ ] **Step 1: Start Linkdean local** — `cd /Volumes/Arsam/Code/Sandbox/linkdean && make dev` (or `make dev-d`). Wait until http://127.0.0.1:5173 serves. Complete first-run / sign-in; seed enough bookmarks for library/search shots.

- [ ] **Step 2: Capture Linkdean** — landing (linkdean.app or local marketing if available) + in-app library, explorer/search, vault or shared (light+dark). Write under `linkdean/docs/media/screenshots/` and copy best hero pair to `arsam.dev/public/images/apps/linkdean-{light,dark}.webp`.

- [ ] **Step 3: Start Homa local** — `cd /Volumes/Arsam/Code/Sandbox/homa && bun run dev`. Open http://localhost:5180. First-run + seed events/calendars.

- [ ] **Step 4: Capture Homa** — landing (homa.day OK) + week, one month/Jalali or agenda, calendars settings/filter. Refresh `homa/docs/media/screenshots/` and `arsam.dev/public/images/apps/homa-{light,dark}.webp`.

- [ ] **Step 5: Start Tanoor local** — `cd /Volumes/Arsam/Code/Sandbox/tanoor && bun run dev`. Open http://localhost:5190. Onboard with setup code if required; add sample recipes.

- [ ] **Step 6: Capture Tanoor** — landing (tanoor.app OK) + recipe list + recipe detail (light+dark). Create `tanoor/docs/media/screenshots/` and `arsam.dev/public/images/apps/tanoor-{light,dark}.webp`.

- [ ] **Step 7: Capture Ashare Mandegar live** — https://asharemandegar.com home + one poem/poet page. Create `ashare-mandegar/docs/media/screenshots/` and `arsam.dev/public/images/apps/ashare-mandegar-{light,dark}.webp` (if no dark theme, duplicate or shoot system dark carefully and note).

- [ ] **Step 8: Verify** — open each webp; confirm non-empty UI and correct light/dark naming.

---

### Task 2: Update arsam.dev

**Files:**
- Modify: `arsam.dev/src/constants/projects.ts`
- Modify: `arsam.dev/src/components/home/HomePage.tsx`
- Modify: `arsam.dev/src/components/home/Typewriter.tsx`

**Interfaces:**
- Consumes: Task 1 card assets under `/images/apps/…`
- Produces: `MY_APPS` length 4; HomePage maps all apps

- [ ] **Step 1: Extend `MY_APPS`** — keep Homa + Linkdean; add Tanoor (`https://tanoor.app`, status `development`) and Ashare Mandegar (`https://asharemandegar.com`, status `production` or `maintenance` as accurate). Descriptions: one sentence each, product-true.

- [ ] **Step 2: Reflow `HomePage`** — render all `MY_APPS` via `AppRow` (loop or explicit four rows). Keep packages / SeeMore / Contact; do not drop existing cards.

- [ ] **Step 3: Typewriter** — add at least one line each for Tanoor and Ashare (Persian poetry / recipes tone).

- [ ] **Step 4: Verify** — `cd arsam.dev && bun run typecheck` (or project’s check script). Manually open home light+dark and confirm four app rows and images load.

---

### Task 3: Update arsamsarabi profile README

**Files:**
- Modify: `arsamsarabi/README.md`
- Optional create: `arsamsarabi/assets/images/*` or hotlink raw.githubusercontent screenshot URLs from the four repos

- [ ] **Step 1: Add Featured projects section** — four entries: name, 1–2 sentence blurb, live URL, GitHub link, screenshot(s).

- [ ] **Step 2: Place section** — portfolio-readable (typically after intro / before or after Tools).

- [ ] **Step 3: Verify** — markdown preview; all four present; no broken image links.

---

### Task 4: Update arsam-cli Projects section

**Files:**
- Modify: `arsam-cli/src/types.ts` — extend `SectionTitles` with `'Projects'`
- Modify: `arsam-cli/src/data/resume.ts` — add `Projects` content for all four; optionally tweak About Staff line if one-liner
- Modify: `arsam-cli/src/config/constants.ts` — `lastUpdated: 'Dec 2026'`

**Interfaces:**
- `SectionTitles` must include every key of `resume`
- Menu derives from `Object.keys(resume)` via `ResumeService.getSectionTitles()` — no separate menu list to edit

- [ ] **Step 1: Extend types + resume Projects** — four project blurbs + URLs (linkdean.app, homa.day, tanoor.app, asharemandegar.com).

- [ ] **Step 2: Bump lastUpdated**

- [ ] **Step 3: Verify** — `cd arsam-cli && bun run typecheck`; `bun dev` / `npx .` and open Projects.

---

### Task 5: Refresh project READMEs + cross-links

**Files:**
- Modify: `linkdean/README.md` — Also by → Homa + Tanoor; refresh screenshot refs if filenames changed
- Modify: `homa/README.md` — Also by → Linkdean + Tanoor
- Modify: `tanoor/README.md` — Overview/Features/Screenshots/Also by (Linkdean + Homa); match shipped auth/recipes
- Modify: `ashare-mandegar/README.md` — full project README + screenshots; **no** trio Also by

- [ ] **Step 1: Tanoor README** — rewrite Features from actual `apps/web` capabilities; wire screenshot gallery; add Also by table mirroring Homa/Linkdean style.

- [ ] **Step 2: Ashare README** — EN (+ optional FA name): what it is, live URL, stack highlights, screenshots.

- [ ] **Step 3: Linkdean + Homa Also by** — two-column or stacked cards for the other two of the trio; remove any Ashare mention if present.

- [ ] **Step 4: Grep gate**

```bash
rg -n 'ashare|اشعار' /Volumes/Arsam/Code/Sandbox/{linkdean,homa,tanoor}/README.md || true
rg -n 'linkdean|homa\.day|tanoor' /Volumes/Arsam/Code/Sandbox/ashare-mandegar/README.md || true
```

Expected: no cross-family hits in those files (ignore false positives in unrelated words).

---

### Task 6: End-to-end verification

- [ ] **Step 1:** arsam.dev shows four apps with correct images.
- [ ] **Step 2:** Profile README lists four.
- [ ] **Step 3:** CLI Projects lists four.
- [ ] **Step 4:** Trio Also-by mutual; Ashare isolated.
- [ ] **Step 5:** Stop local Docker/dev stacks started for capture (leave cronhub alone).
