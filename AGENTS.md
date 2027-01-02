# Agent Guidelines: Abrahamic Reference Engine

This file is the operating constitution for any AI agent working in this repo.
Read it before touching any file. It applies equally to Replit Agent, Copilot,
Claude, and any other AI assistant.

Cross-reference `replit.md` for site-specific architecture, script inventory,
and current state.

- Work in small steps. Ask before large refactors.
- Keep changes localized. Avoid touching unrelated files.
- If you need config or secrets, stop and ask. Never invent credentials.
- Summarize what you changed and why at the end of every session.

> **AGENTS.md sync circuit** -- When this file is silent or ambiguous on any
> governance matter, defer to the primary authority:
> https://github.com/OKHP3/OverKill-Hill/blob/main/AGENTS.md
>
> Web application repos:
> - **BPMN for Mermaid:** https://github.com/OKHP3/mermaid-diagram-bpmn/blob/main/AGENTS.md
> - **Mermaid Theme Builder:** https://github.com/OKHP3/mermaid-theme-builder/blob/main/AGENTS.md
> - **Abrahamic Reference Engine:** https://github.com/OKHP3/abrahamic-reference-engine/blob/main/AGENTS.md

---

## Project Identity and Purpose

**Confirmed:** This repository contains the Abrahamic Reference Engine, a
neutral, citation-first reference tool for finding, comparing, and contextualizing
scripture across Judaism, Christianity, and Islam. It serves a static web app and
the reusable Markdown skills that support the same reference workflows.

**Inferred mission:** Make religious references easier to locate and compare for
students, writers, educators, secular readers, believers, and AI builders while
keeping attribution, scope, and differences visible.

**Inferred vision:** Become a dependable reference layer for cross-tradition
scripture literacy without becoming a devotional, apologetics, ranking, or
doctrinal-authority system.

The source tree supports these conclusions. A longer-term roadmap, ownership
model, and production guarantees are not established by repository evidence.

---

## Section 0: Language Standard

All content, code comments, commit messages, and documentation in this repo
use **US English** (en-US). This is non-negotiable and applies to every agent.

- Use "color" not "colour", "center" not "centre", etc.
- No em dashes (--) in any generated content. Use -- (double hyphen) instead.
- No emojis in code, docs, or commit messages unless the user explicitly requests them.

---

## Section 1: Naming Conventions

- **Directories:** kebab-case (`src/components/`, `src/api/`)
- **React components:** PascalCase (`TraditionBrowser.tsx`, `VerseCard.tsx`)
- **Utilities / hooks / data:** camelCase (`fetchVerse.ts`, `traditions.ts`)
- **Skill support files:** live inside the skill directory (e.g. `.agents/skills/okhp3-verse-lookup/api/`)
- No spaces, no underscores in new file names

---

## Section 2: Permitted Root-Level Items

The following are the only items allowed at the repo root:

```
.agents/           skills, memory, and skill-scoped support files
.github/           Actions workflows
brand-styles/      ARE visual style registry and profiles
docs/              architecture decisions, product reviews, and release evidence
public/            static assets (favicon, etc.)
screenshots/       tracked accessibility review evidence
scripts/           repository-level validation scripts
skills/            reviewed Agent Skills publication mirrors
src/               application source
tests/             automated API and browser tests

.gitattributes
.gitignore
.replitignore
.replit
AGENTS.md
CLAUDE.md
LICENSE
README.md
replit.md
eslint.config.js
index.html
package.json
package-lock.json
playwright.config.ts
postcss.config.js
tsconfig.json
tsconfig.app.json
tsconfig.node.json
vite.config.ts
```

Anything not on this list is detritus and must be removed or relocated before committing.

Reference documents and OpenAPI specifications live inside the skill package that
uses them: `.agents/skills/okhp3-verse-lookup/`. Architecture decisions live in
`docs/adr/`; visual style profiles live in `brand-styles/`.
The root `scripts/` directory is an intentional exception for repository-level
validation. Do not add scratch scripts there.
The root `skills/` directory is an intentional publication surface. Its complete
package mirrors are generated from `.agents/skills/` and validated by the skill
sync checks. Do not edit the publication mirrors as independent source files or
move them under `.agents/` without updating the publication contract.

---

## Section 3: Detritus Rule

- No scratch files, transcripts, or one-off scripts at root
- No loose `.py`, `.json` (except package files), or stray `.md` at root
- `scripts/` may contain only intentional, documented validation tooling
- Scratch agent-generated screenshots go in `attached_assets/` (gitignored);
  tracked accessibility evidence remains in `screenshots/`.
- `dist/` is gitignored -- never commit build output
- The historical origin archive under `public/origin/` is intentional static
  content. Do not recreate unrelated legacy artifacts at the root.

---

## Section 4: Brand

- **Suite:** OverKill Hill P3 / FoundRy
- **Brand color:** Forge (Rust-orange) -- consistent with sibling repos
- **ARE custom palette:**
  - Gold: `#c9a84c`
  - Parchment: `#e8e0d0`
  - Background base: `#0f0f0f`
  - Background elevated: `#1a1a1a`
- **Tradition colors (Tailwind):**
  - Judaism: `blue-400 / blue-800 / blue-950`
  - Christianity: `violet-400 / violet-800 / violet-950`
  - Islam: `emerald-400 / emerald-800 / emerald-950`
- Canonical stylesheet reference: https://github.com/OKHP3/OverKill-Hill/main/assets/css/theme.css

---

## Section 5: Tech Stack

- **Runtime:** Vite 8 + React 19 + TypeScript 7 + Tailwind CSS 4
- **Hosting:** GitHub Pages (static SPA) at `https://okhp3.github.io/abrahamic-reference-engine/`
- **Routing:** React Router 7 with `BrowserRouter` and a basename derived from `import.meta.env.BASE_URL`
- **Build base path:** `vite.config.ts` uses `/` for development and `/abrahamic-reference-engine/` for production builds
- **APIs (all free, anonymous, no key required):**
  - Sefaria API -- Judaism (Tanakh)
  - bible-api.com -- Christianity (multiple translations)
  - Quran.com API v4 -- Islam (primary)
  - AlQuran.cloud -- Islam (fallback)
  - fawazahmed0/hadith-api -- Hadith (supplementary)

---

## Section 6: Agent Skills

The [Skill library](src/pages/SkillsGallery.tsx) presents five operational skills.
Reusable skills are distributed via https://github.com/OKHP3/skillz.
Read the SKILL.md before using any skill. They are self-contained and work without the SPA.

| Skill | Path | Purpose |
|-------|------|---------|
| `okhp3-verse-lookup` | `.agents/skills/okhp3-verse-lookup/SKILL.md` | Fetch scripture for all three traditions |
| `okhp3-tradition-reference` | `.agents/skills/okhp3-tradition-reference/SKILL.md` | Metadata: canon, translations, Pew share, API provider |
| `okhp3-cross-tradition-compare` | `.agents/skills/okhp3-cross-tradition-compare/SKILL.md` | 20 pre-seeded cross-tradition themes |
| `okhp3-tradition-observance-calendar` | `.agents/skills/okhp3-tradition-observance-calendar/SKILL.md` | Observance data, Computus, and iCalendar output |
| `okhp3-celestial-data` | `.agents/skills/okhp3-celestial-data/SKILL.md` | Offline astronomical calculations for calendar workflows |

The repository also contains tools such as `okhp3-skill-cataloger` and
`okhp3-skill-foundry` for maintaining packages. The generated inventory is
`.agents/skills/README.md`.

---

## Section 7: File / Folder Inventory

```
src/
  api/          Scripture, Hadith, and LDS passage fetch functions
  components/   Shared UI, navigation, settings, verse, Hadith, and observance components
  context/      Theme and user-settings providers
  data/         Static tradition, knowledge, comparison, theme, and translation data
  hooks/        Client-side usage analytics hook
  lib/          Calendar clients, observance helpers, celestial math, and iCalendar generation
  pages/        TraditionBrowser, VerseLookup, CrossTraditionCompare, ObservancesCalendar, SkillsGallery, OriginArchive
  App.tsx       Root component with BrowserRouter and route definitions
  main.tsx      Entry point and provider composition
  index.css     Tailwind 4 import plus custom color tokens
  settings.ts   Persisted user-settings schema and defaults
  types/        TypeScript type definitions

.github/
  workflows/
    ci.yml                 Build, lint, and regression checks
    deploy-pages.yml       Build, deploy to Pages, and test the hosted site
    technology-audit.yml   Scheduled and manual release comparisons

.agents/
  skills/
    okhp3-verse-lookup/
      SKILL.md
      translation-matrix.md    Full translation ID / version reference table
      api/                     OpenAPI specs for Sefaria, bible-api.com, Quran.com, AlQuran, Hadith
    okhp3-tradition-reference/
      SKILL.md
      knowledge/                   Tradition primers, glossary, compare method, API gap register, UI copy, translation metadata (15 files)
    okhp3-cross-tradition-compare/
    okhp3-celestial-data/
    okhp3-skill-cataloger/
    okhp3-skill-foundry/
    okhp3-tradition-observance-calendar/
  memory/
    MEMORY.md
    threads/                  persistent thread-context extracts and routing index

docs/
  adr/                         durable architecture decision records
  reviews/                     product, release, and technology reviews

tests/
  api-contracts.test.ts        provider, provenance, and lookup tests
  browser/app.spec.ts          routes, interactions, accessibility, and Pages tests

brand-styles/
  registry.yaml                ARE style registry
  profiles/                    dark and light profiles

skills/
  <published skill package mirrors>
  promotion-manifests/         provenance and publication records
```

---

## Section 7a: Commands and Validation

Run `npm install` or `npm ci` after a fresh checkout when `node_modules/` is
absent. The command inventory is:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server on port 5000 |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally on port 5000 |
| `npm run lint` | Run ESLint checks on the application source |
| `npm run test:unit` | Run deterministic API contract tests |
| `npm run test:skill-sync` | Check complete skill publication mirrors against canonical packages |
| `npm run test:e2e` | Run deterministic browser checks with Chromium |
| `npm run test:pages` | Verify generated asset and manifest paths after a build |
| `npm run test:e2e:pages` | Check local production routes and the Pages fallback after a build |
| `npm run test:e2e:pages:hosted` | Check an existing deployment with `PLAYWRIGHT_BASE_URL` set to its URL |
| `npm run test:mercury-dates` | Validate Mercury retrograde date coverage |
| `npm run test:line-endings` | Check that a Windows checkout keeps the stored line endings |
| `npm run test:technologies` | Test technology inventory and version selection |
| `npm run audit:technologies -- --output .local/state/technology-audit` | Refresh the release comparison. Add `--offline` for source inventory only. |
| `npm run test:api` | Live provider checks in `scripts/test-api-live.js`; use when changing API adapters |

CI builds the app and checks lint, API contracts, browser behavior, Pages paths,
skill mirrors, technology selection, and Mercury dates. Deployment runs the
API contract tests before building and the hosted browser checks after publishing.
The [September repair record](.agents/memory/threads/ci-and-pages-repair-2026-09.md)
explains the lockfile and route checks. Live API checks contact external providers.

---

## Section 7b: Current Status and Architecture Boundaries

Confirmed from the source tree and route definitions:

- This is one Git repository containing a static SPA and a reusable skills package. No nested independent application was found.
- The primary user workflows are browsing five Christian denominations across three tradition families, looking up passages, comparing 20 themes, and reviewing a year-selectable observance calendar with `.ics` downloads.
- Phrase discovery matches contiguous text in the checked-in comparison quotations after normalization. It excludes editorial commentary. See the [matching rules](.agents/memory/phrase-discovery-boundary.md).
- The sidebar links to the five operational skills at `/skills` and the historical archive at `/origin`. The archive assets live in `public/origin/`.
- The browser calls public, anonymous providers directly. There is no backend, database, server-side rendering, or authentication layer.
- `src/api/` owns passage and Hadith retrieval. `src/lib/` owns calendar integrations, local calendar math, Wikipedia descriptions, and `.ics` generation. Static content belongs in `src/data/` or the relevant skill package.
- GitHub Pages deployment copies `dist/index.html` to `dist/404.html` for SPA fallback routing.

Known gaps and risks:

- See [product and release reviews](docs/reviews/) for the prototype's canon, edition, and provider limits.
- Local checks require dependencies installed for the current lockfile.
- Provider availability, translation coverage, and calendar results can change independently of the repository. Record confirmed provider gaps in `.agents/skills/okhp3-tradition-reference/knowledge/reserve-02-api-gap-register.md`.

---

## Section 8: Scope Constraints (Non-Negotiable)

These rules are the methodological foundation of ARE. They apply to every agent, every feature, every piece of generated content.

- **No tradition is ranked above another.** Every tradition is presented as equally valid and worthy of respect.
- **Strict scope: Abrahamic lineage + 1% US population.** Both criteria must be met. Either alone is insufficient.
- **Three traditions in scope:** Judaism (2% of U.S. adults), Christianity (62% of U.S. adults), Islam (1% of U.S. adults).
- **Explicitly excluded:** Hinduism (not Abrahamic), Buddhism (not Abrahamic), Wicca (not Abrahamic), Baha'i (Abrahamic but not separately reported in the cited table), Druze (Abrahamic but not separately reported in the cited table), Sikhism (not Abrahamic). Exclusion is a methodological boundary, not a judgment of worth.
- **Proportional representation.** Content depth and volume reflect the verified U.S. adult Pew shares. Christianity gets more entries by count because it is 62% of U.S. adults. Every entry has identical visual dignity.
- **Pew citation visible in UI.** The scope decisions are data-driven. The UI must surface the Pew URL: https://www.pewresearch.org/religious-landscape-study/region/united-states/
- **English-only, US English.** Primary audience is English-speaking American citizens -- including secular and unaffiliated users seeking cultural literacy.
- **No API costs.** All external APIs must be free and anonymous.
- **MIT license throughout.**
- **Never hallucinate verses.** Never invent scripture references. Source-first: API retrieval or static pre-seeded text only.
- **This is a reference tool, not a source of spiritual or moral authority.** Never ranks beliefs, proselytizes, or declares a doctrine correct.
- **Phase 2 is deferred, not excluded.** Hinduism and Buddhism are out of scope for Phase 1 but worth revisiting if scope expands beyond Abrahamic lineage.

### US Religious Demographics (Pew Research Center, 2023-24 U.S. Religious Landscape Study)

Source: https://www.pewresearch.org/religious-landscape-study/region/united-states/
Report: 2023-24 U.S. Religious Landscape Study. Table: Interactive database → U.S. adults → Religious composition → 2023-24. Fieldwork ran July 17, 2023–March 4, 2024; published February 26, 2025. Denominator: U.S. adults.

| Tradition | US Share | In scope | Notes |
|---|---|---|---|
| Christianity (total) | 62% | YES | Direct Pew category ("Christians"); subdivided by the source categories below |
| -- Evangelical Protestant | 23% | YES | Direct Pew category; one of the app's Christian lenses |
| -- Catholic | 19% | YES | Direct Pew category; one of the app's Christian lenses |
| -- Mainline Protestant | 11% | YES | Direct Pew category; one of the app's Christian lenses |
| -- LDS / Restorationist | 2% | YES | Pew category ("Latter-day Saint (Mormon)"); one of the app's Christian lenses |
| -- Orthodox Christian | 1% | YES | Direct Pew category; one of the app's Christian lenses |
| Judaism | 2% | YES | Direct Pew category ("Jewish") |
| Islam | 1% | YES | Direct Pew category ("Muslim") |
| Hinduism | 1% | NO | Not Abrahamic; direct Pew category ("Hindu") |
| Buddhism | 1% | NO | Not Abrahamic; direct Pew category ("Buddhist") |
| Baha'i | Not separately reported | NO | Abrahamic, but not a separately reported category at the cited threshold |

---

## Section 8b: API Gap Register Maintenance

The API gap register lives at `.agents/skills/okhp3-tradition-reference/knowledge/reserve-02-api-gap-register.md`.

**Every agent must update reserve-02 whenever:**
- A new provider issue is discovered (translation returns empty, API endpoint changes, coverage disappears)
- A gap is resolved by a code fix or provider change -- change `**Status:** open` to `**Status:** resolved -- <date> -- <one-line summary>`
- A gap is partially mitigated -- change status to `**Status:** mitigated -- <date> -- <one-line summary>`
- A tracked fix task is completed -- update the gap entry and remove it from "Relationship to project tasks"

**After updating any gap entry, sync the summary table at the bottom of the file.** The table must reflect the current status of every entry above it. A summary table that is out of sync with the entries is a governance violation.

**Do not add a gap without:**
- A tradition/denomination
- A clear reason (licensed, API structural limit, provider gap, etc.)
- A documented fallback or UI behavior
- A `**Status:** open` line

---

## Section 9: App-Level Governance

- **Dev server:** port 5000, host 0.0.0.0
- **Hosting target:** GitHub Pages at `https://okhp3.github.io/abrahamic-reference-engine/`
- **No em dashes** in any generated content -- use -- (double hyphen)
- **Cross-tradition compare is the signature feature** -- it embodies the mission
- **The "Why these three?" / Pew explainer is mandatory in the UI** -- always present
- **Tone:** solemn, scholarly, neutral -- librarian/archivist register, not charismatic or devotional
- **ROY principle:** understanding produced / explanation invested -- verbosity must earn its space
- **Pew URL:** https://www.pewresearch.org/religious-landscape-study/region/united-states/

---

## Project Origin

This project originated from a 2026-06-14/15 conversation in which Patrick proposed a GPT for biblical reference understanding. The concept expanded from a narrow Bible lookup into a technically disciplined scripture-reference engine covering all Abrahamic traditions.

Key origin decisions:
- Placed under OverKill Hill P3 / FoundRy, not Glee-fully -- the solemn/sacred context is incompatible with the Glee-fully voice
- Tone set early: solemn, scholarly, neutral -- a librarian, not a preacher
- Scope set by US religious demographics (Pew) + Abrahamic lineage -- both criteria must be met
- Secular/unaffiliated users identified as a primary audience from the start

Source threads: ChatGPT shared threads from 2026-06-14/15.
- https://chatgpt.com/share/6a3caabd-a68c-83ea-88e6-643be78bd23a
- https://chatgpt.com/share/6a3caada-e48c-83ea-8c6d-9dbc54e11222

**Limitation:** Both threads render client-side only. Programmatic extraction requires a headless browser. The full thread summary is in this repository at `public/origin/are00_thread_summary.md`.

---

## Related Repos

- [foundry-unt00-un-nocked-truth](https://github.com/OKHP3/foundry-unt00-un-nocked-truth)
- [foundry-psr00-pathscrib-r](https://github.com/OKHP3/foundry-psr00-pathscrib-r)
- [foundry-hmt01-homestead-r](https://github.com/OKHP3/foundry-hmt01-homestead-r)
- [mermaid-theme-builder](https://github.com/OKHP3/mermaid-theme-builder) -- governance reference
- [mermaid-diagram-bpmn](https://github.com/OKHP3/mermaid-diagram-bpmn) -- governance reference

---

## Project Identity

- **Suite:** FoundRy
- **Type:** SPA + Agent Skills Package
- **GitHub:** https://github.com/OKHP3/abrahamic-reference-engine
- **Origin and design record:** `public/origin/are00_thread_summary.md` and `public/origin/gpt_religion_project/`, kept in this repository so nothing here depends on Notion
- **Local (Windows):** `C:\Users\jamie\OKH-Local\04_GitHub_Mirrors\abrahamic-reference-engine`
- **Local (Mac):** `/Volumes/OKH-Local/04_GitHub_Mirrors/abrahamic-reference-engine`
- **Status:** Active / In Development

---

## Notion Extraction Report (2026-06-25)

Three Notion pages were read via the Notion API:

| Page | Blocks | Outcome |
|------|--------|---------|
| Main project page | 0 | Empty page -- no content to extract |
| ARE project page | 105 | Rich content extracted -- see Project Origin and Section 9 tone additions |
| Notion-GitHub Routing Hub | 27 | Structural routing index; table cells not exposed by block API at top level |

Net-new content merged: audience framing, authority boundary, tone constraint, Phase 2 deferred note, Project Origin section, NIV added to translation-matrix.md.

---

*Generated: 2026-06-11 | Restructured to governance format: 2026-06-25 | Source: Notion API extraction + Session context*

## Imported Claude Cowork project instructions
