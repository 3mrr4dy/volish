# Decisions

One row per decision: `Date | Decision | Alternatives considered | Why`.
`TBD` means the information is not in this repository yet. Do not invent it;
fill it from the management source when that source is transferred into
`docs/`.

On 2026-12-13, no `management/decisions.md` was found in the repository or in
a local `management` folder. Entries that depend on it stay `TBD` until the
transfer happens.

## Numbered decisions found in the repository

| ID | Date | Decision | Alternatives considered | Why | Source |
| --- | --- | --- | --- | --- | --- |
| D-005 | TBD | Share-the-app invitation copy may be Arabic (one text per dialect, plus an email subject). This is a marketing surface, not the learning environment. | TBD | TBD | `tools/check.py` Arabic allow-list, `views/shared.js` `APP_SHARE_AR` |
| D-009 | TBD | Theme is Light / Night / Auto (Auto follows the device). The boot splash covers first paint while state loads. | TBD | TBD | `app/js/app.js` Settings section; `docs/DESIGN.md` Direction |
| D-016 | 2026-12-10 | Domain migration: `vocabstudy.nagdista.com` → `volish.nagdista.com`. Sitemap submitted in Google Search Console the same day (14 pages discovered). | TBD | TBD | `docs/SEO-SETUP.md` §7 Change log |
| D-018 | TBD | TBD — cited together with D-019 and Product Principle 4 in `AGENTS.md`. Its substance is not stated in this repository. | TBD | TBD | `AGENTS.md` |
| D-019 | TBD; amended 2026-12-10 | English immersion: app-supplied Arabic is displayed in exactly two places — the Library word card's "In Arabic" field, and the lookup page when the learner opens it (Arabic primary, English definition secondary; a short Arabic help line inside that same page only when a lookup fails or no gloss exists). No third home, no ambient Arabic, no toggle. The learner's own Arabic is shown as written. | TBD | Every screen is practice; definitions, examples, recall cues and mistake explanations are in English. | `docs/PRODUCT.md` Promise; founder override 2026-12-10 in `app/js/views/word-pop.js` |

## Decisions from the 2026-12-13 documentation discussion

| Date | Decision | Alternatives considered | Why |
| --- | --- | --- | --- |
| 2026-12-13 | Create `CLAUDE.md` as a one-line pointer to `AGENTS.md`. | No `CLAUDE.md`; duplicate `AGENTS.md` content in `CLAUDE.md` | When Claude is used on this repo, it should be pointed at the single entry point. |
| 2026-12-13 | Do not create `.env.example` for now. | Create it now | Not needed at present (founder ruling). Revisit when a file is actually needed. |
| 2026-12-13 | Collect the missing foundation files first (`DECISIONS.md`, `CONVENTIONS.md`, `CONTENT.md`, `AGENT-DESIGN.md`), gathering scattered rules into one owning file each, then review file by file against the existing content. | Rewrite the foundation from scratch; review existing files only and leave the gaps | The existing docs are already extensive contracts; the gaps are scattered, duplicated or missing — not absent. |
| 2026-12-13 | After `AGENT-DESIGN.md` is approved, remove the duplicated agent-design rules from their scattered homes so all of them live in one place. | Keep the rules scattered across `CONTRIBUTING.md`, `DESIGN.md` and `ui-ux-claude-tips-tricks.md` | One home per fact (`docs/DOCS-AUDIT.md` §4). |
| 2026-12-13 | Product idea: a comprehensive free learning workspace on the learner's own device (words, reading, listening, notes, practice), not a flashcard app. | Narrow spaced-repetition formulation; vocabulary-app formulation | Founder: the learner's own organized space with a section for everything needed, on their device. |
| 2026-12-13 | Audience: any Arabic-speaking English learner at any stage (student, course learner, exam candidate, professional, self-learner); VOLISH is the sole companion tool carried through the journey, alongside any course or teacher. | Adults designed around A2-C1 only; professionals only | Founder: made for every Arab learning English who needs one helping tool. |
| 2026-12-13 | Problem: fragmentation, forgetting, cost and connectivity together - scattered tools and subscriptions, words met then lost and studied words forgotten, generic products that ignore Arab learners' mistakes. | Forgetting only; pricing and privacy only | One owned place with a section per need solves all four at once. |
| 2026-12-13 | Scope: the shipped comprehensive workspace is the core (library, wallet, notes, spaced learning and practice, Articles, VoTube, Paths, progress, print, share, backup). Out: accounts, cloud sync, ads or tracking, paid anything, native store apps, guessed levels, bundled word lists beyond the 30 starters, standalone grammar curriculum, replacing a teacher or course. | Learning loop only with reading/video as satellites; unwritten future features claimed as current | Founder delegated the shipped reality; replacement of teachers stays out. |
| 2026-12-13 | Success is learning visible on the learner's device: library grows, words stick and mastered count grows, words are met in Articles and kept, confusables are told apart, own sentences pass and return, weekly plan completes. Quantitative targets remain TBD. | Population analytics; marketing reach only | Privacy (no tracking) makes on-device evidence the honest measure; reach is measured in the SEO docs. |
| 2026-12-13 | Free forever, open source (MIT): no account, ads, analytics, subscriptions or paid features, ever. | Possible later pricing; cloud accounts | Founder commitment: offered as charity from his knowledge and as a benefit to Arab learners, for life. |
| 2026-12-13 | License: keep MIT as already published in `LICENSE` and the README; no change at Phase 8. | Proprietary or all-rights-reserved; copyleft licence | MIT is the simplest permissive match for free-forever open source and is already what contributors and users received. |
| 2026-12-13 | Platform: one installable web PWA for phone, tablet and computer from any browser; no native store apps. | Native iOS and Android apps; web plus desktop wrapper | Founder: usable from anything, one free local codebase. |
| 2026-12-13 | Stack: plain HTML, CSS and JavaScript, no framework, bundler or npm; Python only for build and check tools. | React or Vue with Vite and TypeScript; full-stack server framework | Opens by double-click, readable and learnable, zero runtime dependencies. |
| 2026-12-13 | Folder structure: keep the actual layout (`app/`, `website/`, `workers/`, `tools/`, `docs/`, generated `_site/`); tidy shape and appearance only in future polish rounds. | Restructure to root `src/` and `tests/` | Matches code, build and links today; no migration churn. |
| 2026-12-13 | Data: local-first in IndexedDB on the learner's device (`store.js` sync in memory, `db.js` writes changes only); data leaves only by learner export, share or backup. VOLISH itself takes nothing and tracks nobody. | Server database with accounts and sync; localStorage only | Everything at the user, free and private; manual QR or file transfer between devices. |
| 2026-12-13 | External services: zero runtime dependencies in the core; optional free no-key services only when their feature is used, sending only that feature's input. | Paid official APIs with keys; no external services at all | Free forever with no keys or bills, core works offline; unofficial endpoints need fallbacks (see README privacy table). |
| 2026-12-13 | Visual identity: the Arab school desk (paper, books, blue ink, pencil and eraser, yellow highlighter, teacher's red pen) is the founding expression of a broader Arab identity for the whole app and every generated image or asset - language and dialects, countries and cities, family, school, work, travel and everyday life - judged for all Arabs collectively, and will keep strengthening. | Generic modern redesign; playful school identity | Founder: this is our identity as Arabs in full, not schooling alone. |
| 2026-12-13 | Colours, type, spacing, radii, shadows and components: keep the current token system and full component inventory as the base; improve round by round through tokens and the owning DESIGN subfile. | Warm palette redo; expressive new type; ad-hoc values; minimal core only; separate component library | Proven, AA-checked and school-true today; founder delegated the component call to the correct current inventory. |
| 2026-12-13 | Layout: mobile-first single-column base (most Arab learners start on phones), with tablet and desktop equally usable and finished on every screen. | Desktop-first; single column at every width | Founder: mobile is the priority, and he himself will use desktop; neither may be broken. |
| 2026-12-13 | Languages: app stays English-immersion LTR with Arabic in its two sanctioned homes and learner's own Arabic as written; external marketing pages are Arabic by design as a separate layer. | Full Arabic UI toggle; English with no RTL handling | Living in English from day one builds the language (initial difficulty, then adaptation); the nearby Arabic meaning still helps when translating. |
| 2026-12-13 | Dark mode: current Night (Light / Night / Auto) exists but is not good enough; recreate it from scratch in a future round, then open by the learner's saved preference. Until then the app opens Light by default. | Keep current Night as final; dark only; no dark mode | Founder: current dark look needs redoing; preference should rule once it is good. |
| 2026-12-13 | Agent design: current `AGENT-DESIGN.md` adopted with the Arab-identity test (screens and generated images), the all-device and both-theme checks, and token-first improvements; the generic tips file was deleted after consolidation. | Keep the generic tips file as background reading; adopt the draft without the additions | Founder delegated the call; one home for the rules that govern agents. |
| 2026-12-13 | Commits: Conventional Commits (light) from 2026-12-13, `<type>(<scope>): <imperative description>`, old history untouched. | Keep the observed historical style; leave style TBD | Founder delegated: choose what is correct, not what was done before. |
| 2026-12-13 | Testing: build and check always; seo_check and traps test when relevant; screenshots required for visual changes at the AGENT-DESIGN widths and themes, plus manual keyboard and focus checks. | Screenshots optional; full browser suite now | Founder delegated; visual regressions must not slip through on tablet or Night. |
| 2026-12-13 | Tone and prompts: the Arab teacher's voice for all copy, and every prompt must know it serves Arabic-speaking learners only, stating country and dialect where chosen. | Neutral SaaS voice; academic voice | Our personality as Arabs is the product voice; founder wants it improving round by round. |
| 2026-12-13 | Content localization: generated or chosen content fits the learner's country, dialect and everyday contexts (a Moroccan learner sees Moroccan contexts, an Egyptian learner Egyptian ones) over a shared Arab base; shipped dictionary examples stay general until localized. | Random diverse pool only; Egyptian contexts only; generic international contexts | Familiarity accelerates learning; no other country's dialect is imposed as the learner's own. |
| 2026-12-13 | Roadmap order: Gate 1 audit and fix all current screens on all devices first; then Night rebuild; Arab-identity appearance and content-localization tracks in parallel; large-file splits opportunistically; new features (R1-R2 and later) last. | Night rebuild combined with Gate 1; new features right after Gate 1 | Founder: users must be able to deal with every current screen everywhere before anything else. |
| 2026-12-13 | Dead-code cleanup joins the opportunistic track: audit for old unused code, files, CSS classes and assets, prove each one unused (references, build wiring, tests), then delete it; Gate 1 removes each touched screen's dead code and a dedicated sweep runs before new features. Contracts (router, store, settings, IndexedDB, backups) are never deleted on suspicion. | Keep dead code indefinitely; one big-bang deletion rewrite | Founder: clean the project as we go so replaced screens leave nothing behind. |

## Open decisions (not decided here)

- The 14 owner decisions and 8 code-verification items in
  [DOCS-AUDIT.md](DOCS-AUDIT.md) §2–§3 are still open. Record each outcome
  here, with its date, when it is decided — do not duplicate the audit text.
- The "Decision needed" items in [ROADMAP.md](ROADMAP.md) R1–R2 (welcome
  greeting script, country flags / combobox, onboarding celebration
  exception, word-of-the-day / notes index / tag management) are likewise
  open; no outcome is recorded here yet.
- D-005, D-009 and D-018 need their date, alternatives and why from the
  management source before this log is complete.
- The next numbered ID (for decisions after D-019) is TBD until the
  management numbering is transferred.
