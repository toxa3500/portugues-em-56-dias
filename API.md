# API.md — the study suite's full data contract (v3)

Everything a Claude Code session (or a curious human) needs to read, write, and remote-control this repo. Since v3.0 the suite is **multi-project**: one set of content-free app engines + one folder per language under `projects/`.

## 0. Architecture

```
index.html            dashboard engine
apps/                 six content-free engines:
  course.html  flashcards.html  journal.html
  listening-lab.html  grammar.html  test-bank.html
claude-inbox.js       command inbox (Claude Code → apps), root-level, global
projects/
  registry.js         window.STUDY_PROJECTS — the ONE list of projects
  pt/                 the Portuguese project (the real course)
    manifest.js       window.STUDY_MANIFESTS['pt']  (§7)
    content/          course-a1.js course-a2.js flashcards.js journal.js
                      listening.js tests.js grammar.js        (§7–8)
    progress-data.js  dashboard outbox (§3)
    syllabus.md progress.md mistakes.md stories/   ← the tutor's brain
  es/                 DEMO project (same shape, tiny content)
archive/              deprecated pre-v2.2 books — never use
```

**Boot sequence (every page):** static `<script>` includes load `projects/registry.js` + `claude-inbox.js` + **`projects/suite.js`** — the shared runtime owning the cross-page plumbing (project resolution + language pills + content injection via `STUDY.boot`, the inbox applied-once registry via `STUDY.loadSeen`/`STUDY.applyInbox`, the theme button, confetti, clipboard, TTS voice selection). Each page then calls `STUDY.boot({base, fatal, files, done})`: it resolves the active project from localStorage `study-active-project` (absent → the registry's first entry, unknown id → first entry + a visible note), renders the **language pills**, injects the project's `manifest.js`, then injects that page's content file(s) **in parallel** (every content file assigns its own guarded global), and finally calls the engine's `window.__BOOT(manifest, content)`. Failed file loads are reported to `done(M, failed)`. Dynamic script injection works on `file://` in Chromium (it's a script tag, not fetch — no CORS). Course + dashboard load every course level file and the project's `progress-data.js`; the dashboard also loads the journal + tests content for its counts.

Three data planes:
1. **Repo files** — the tutor's brain + app content. Claude Code reads/writes these directly.
2. **Browser localStorage** — the apps' saved state. Apps read/write it; Claude Code reaches it only through the bridge (§4–5).
3. **The bridge** — `progress-data.js` (out, per project) + `claude-inbox.js` (in, global) + the dashboard's copy-paste sync bundle.

All apps are self-contained HTML; they share one localStorage origin when opened via `file://` in a Chromium browser (Chrome/Edge). Firefox isolates local files — the dashboard will look empty there.

**Origin & profile rules — the whole storage model rests on these; don't break them for "convenience":**
1. **Never serve the suite over `http://localhost`.** `file://` and `http://localhost` are *different origins* with *separate* localStorage. Opening saved progress over http shows an empty dashboard — weeks of work apparently gone (it isn't; it lives under the other origin). The suite is meant to be double-clicked from `file://`, forever.
2. **One canonical study browser.** All `file://` pages in a single Chromium profile share one origin (literally named `file://`) — that is *why* the seven pages see each other's state. But that state lives inside the **profile**: a different browser, or a fresh/temporary profile, is a different storage world. Any automation that reads or writes the suite's state (§5) must drive the *same browser instance and profile the student actually studies in* — otherwise it reads a blank world and the tutor and the on-screen panel silently disagree.

---

## 1. Repo file contracts (Claude Code ↔ tutor), per project

| File | Direction | Contract |
|---|---|---|
| `CLAUDE.md` | read | Tutor behavior, student commands, session protocols (repo-level). |
| `projects/<id>/syllabus.md` | read | Course content; source of truth for "covered material" on any day. |
| `projects/<id>/progress.md` | read+write | Progress log. Update per its protocol in CLAUDE.md; never delete history. |
| `projects/<id>/mistakes.md` | read+write | Append-only mistake bank; `new → review → retired` lifecycle. |
| `projects/<id>/stories/` | write | One file per generated story (`day-NN-<slug>.md`) + a row in `stories/INDEX.md`. |
| `projects/<id>/speaking/` | write | One file per "speak day N" session (`day-NN-speak.md`) + a row in `speaking/INDEX.md`. Recordings + `day-*.md` stay local (gitignored); only `INDEX.md` is tracked. |
| `projects/<id>/progress-data.js` | write | Dashboard outbox — regenerate at the end of every session (§3). |
| `projects/<id>/manifest.js`, `content/*.js` | read (write only for content work) | App wiring + course content (§7–8). |
| `claude-inbox.js` (root) | write | Global app command inbox (§4). |

End-of-session order: update `progress.md` → `mistakes.md` → regenerate `progress-data.js`. **Do not commit these** — this is a public template repo and a student's progress stays local (protected by `.gitignore` + `scripts/keep-progress-local.sh`).

---

## 2. localStorage keys (browser side)

### Global (project-independent)
| Key | Value |
|---|---|
| `study-active-project` | registry id (`"pt"`, `"es"`); absent = `pt`. Every page's loader reads it; pills / inbox `setProject` write it. |
| `study-theme` | `"auto"` \| `"light"` \| `"dark"`. Migrated read-through from the old `portuguese-theme` (copied once; old key never written again). |
| `study-inbox-applied` | `{"<inboxId>:<project>:<app>":"YYYY-MM-DD"}`. Migrated once from `portuguese-inbox-applied` (old `id:app` entries become `id:pt:app`). |
| `study-jump` (sessionStorage) | pending absolute-day jump for the course engine's cross-level Today button. |

### Per project — names come from the manifest's `keys` map (§7)
pt keeps its original v2.x names (zero migration); es uses `es-*`.

| Manifest key | pt name | Value schema |
|---|---|---|
| *(per level, in each course pack's `storageKey`)* | `portuguese-study-plan-v3` (A1), `portuguese-study-plan-a2` (A2) | `{"variant","days":{"w{n}d{n}":true,…},"open":{…},"scores":{"w1d6t":"8/10",…}}` — days keyed week/day-in-week. |
| `activeLevel` | `portuguese-active-level` | course level id the book loads (`"a1"`/`"a2"`; es: `"demo"`). |
| *(gate override, in the level's `gate.overrideKey`)* | `portuguese-a2-unlocked` | `"1"` once unlocked early (also auto-unlocks when the previous level is complete). |
| `flashcards` | `portuguese-flashcards-v1` | `{"variant","mode":"pt"\|"en","wk":n,"cards":{"<index>":{"b":1-5,"due":ms}},"doneToday","doneDate","speak"}` — `cards` keyed by the deck array **index**: never reorder/insert/delete cards, only edit in place or append. |
| `journal` | `portuguese-writing-journal-v1` | `{"variant","done":{"1"…:true},"texts":{"1"…:"user text"}}` — absolute day numbers. |
| `testScores` | `portuguese-test-bank-scores` | `{"place"\|"t{w}"\|"final":{"<qIndex>":1\|0}}`. |
| `testVariant`, `listeningVariant` | `portuguese-test-bank-variant`, `portuguese-listening-lab-variant` | variant id. |
| `variantFallback` | `portuguese-study-plan-v3` | key whose saved `variant` seeds lab/test-bank on first visit. |
| `dashCelebrated` | `portuguese-dash-56` | `"1"` once the completion celebration fired. |

---

## 3. `projects/<id>/progress-data.js` — outbox (Claude Code → dashboard/book)

Injected by the loader on the dashboard and the course book for the ACTIVE project. Regenerated by Claude Code after every session. Exact shape:

```js
window.TUTOR_PROGRESS = {
  updated: "2026-07-02",        // ISO date of last regeneration
  currentDay: 1,                 // absolute day within the project's course
  startedOn: null,               // ISO date or null
  streak: 0,                     // consecutive study days
  weakTopics: [],                // strings, derived from mistakes.md
  openMistakes: 0,               // count of non-retired rows in mistakes.md
  testScores: {},                // {"1":"8/10", …} week → score string
  sessionDates: [],              // ISO dates of completed sessions (feeds the heatmap)
  lastSession: null,             // ISO date of the most recent session
  todayPlan: "Day 1 — …"         // next day's title + focus from the syllabus
};
```

Keep every field; the dashboard tolerates missing ones but don't rely on that.

---

## 4. `claude-inbox.js` — inbox (Claude Code → apps)

Root-level and global. Every page applies the commands addressed to it **exactly once per inbox `id` per project** (record: `study-inbox-applied`, key `id:project:app`). To issue commands: set a fresh unique `id` (e.g. `"2026-07-09-a"`) and write the command array. Commands MAY carry `project:"pt"` to target one project; without it they apply to whichever project is active when the app opens (recommended: always set `project`).

```js
window.CLAUDE_INBOX = {
  id: "2026-07-09-a",
  commands: [
    { app: "book",       cmd: "markDays",  days: ["w1d1","w1d2"], project: "pt" },
    { app: "book",       cmd: "setVariant", v: "br",  project: "pt" },   // a variant id from the manifest
    { app: "flashcards", cmd: "unlockWeek", wk: 2,    project: "pt" },   // SETS "my week" (absolute, can lower it)
    { app: "flashcards", cmd: "seedDay",    day: 8,   project: "pt" },   // seed a day's UNSEEN cards into box 1, due now (graded cards keep their box)
    { app: "*",          cmd: "setTheme",   v: "dark" },                 // auto | light | dark (global)
    { app: "*",          cmd: "setLevel",   v: "a2",  project: "pt" },   // switch the book's course level (auto-unlocks gated levels)
    { app: "*",          cmd: "setProject", v: "es" },                   // switch the WHOLE SUITE's active project
    { app: "book",       cmd: "resetApp",   confirm: true, project: "pt" }
  ]
};
```

Support matrix (tags come from each manifest's `apps.*.tag`):
- `book` (the course engine; tag is the ACTIVE pack's `inboxApp` — pt: `book` for A1, `a2` for A2): `markDays` (ids are validated against the pack's real weeks/days and stored canonically — `w01d1` counts as `w1d1`), `setVariant`, `setLevel`, `resetApp` (clears variant, days, open weeks, and typed-test scores).
- `flashcards`: `unlockWeek` (≤ deck's max week), `seedDay` (≤ deck's max day), `setVariant`, `resetApp` (clears SRS state and "my week"; keeps variant/direction/sound).
- `journal`: `setVariant`, `resetApp` (clears done flags and texts; keeps variant).
- `listening`: `setVariant`, `resetApp` (clears the saved variant).
- `tests`: `setVariant`, `resetApp` (clears self-scores; keeps variant).
- `grammar`: `setTheme`, `setProject` only (the page has no other state).
- `dash`: `setTheme`, `setProject`.
- `setTheme` and `setProject` with `app:"*"` are honored by every page. Unknown commands/apps are ignored silently. Commands take effect the next time the student opens the app — **or immediately, when automation opens/reloads the page right after writing the inbox; application is then verifiable by reading `study-inbox-applied` for `<id>:<project>:<app>` (the receipt).**

---

## 5. Sync bundle (apps → Claude Code)

The dashboard's **"📋 Copy sync bundle for Claude"** button copies a JSON snapshot of the ACTIVE project's keys (manifest `keys` values + every course pack's `storageKey` + every level's `gate.overrideKey`) plus the three globals:

```
sync apps
```json
{ "exported": "<ISO timestamp>", "project": "pt", "bundle": { "<key>": <parsed value>, … } }
```
```

Only keys that exist in localStorage appear. CLAUDE.md's **"sync apps"** command reconciles the bundle: book `days` vs `progress.md`, journal texts/word counts, flashcard stats, test-bank scores into `testScores` — then regenerates that project's `progress-data.js`.

**Headless verification hook:** opening `index.html#sync-debug` renders the exact bundle JSON into the dashboard's note box — greppable from `--dump-dom`.

**Automation contract (optional).** Any automation MAY read state by evaluating `window.__syncBundle()` on the dashboard (the same `{exported, project, bundle}` envelope the copy button emits) and MAY write state only through `claude-inbox.js` (§4), confirming application by reading back `study-inbox-applied` (the receipt). The copy button + paste flow stay the canonical no-tools path, and the pure static suite never depends on any automation. (A transient key `study-sync-canary` may appear briefly during a one-time browser/profile verification and is always deleted; it is not part of any bundle.)

---

## 6. Conventions

- **Variant tokens:** content strings may contain `{a||b}` (or `{a||b||c…}` for more variants); resolved at render time by each engine's `T()` — branch N = `variants[N]` in the manifest, and a variant index past the last branch clamps to the last branch. **Variant array order is load-bearing.** Single-variant projects use no tokens and their variant pill row is hidden.
- **Flashcards deck rule:** `{w,d,pt,en,img?,ex:{t,d}}` per card (`pt` = target-language field name for historic reasons); `ex.t` must only use material from days ≤ the card's `d`; array order is load-bearing (state keyed by index, per project).
- **TTS:** engines use the Web Speech API; the exact voice comes from the active variant's `ttsLocale`, with a prefix fallback on the manifest's `ttsLang`. All TTS degrades to hidden/no-op when unavailable.
- **Theme:** pages read `study-theme` before first paint (`html.dark` carries the dark tokens); the pre-paint snippet migrates `portuguese-theme` once.
- **Answer checking (book):** case/punctuation/accent-insensitive; alternatives split on ` / `; parentheticals ignored.
- **Dictation checking (lab):** compares digit sequences per numbered item, so `4,50 €`, `4.50` and `450` all match.
- **Speaking checking (optional grader):** a read-aloud/drill grader reuses the **same** answer-checking normalisation as the book (case/accent/punctuation folding, ` / ` alternatives) so typed and spoken answers are judged identically. Drills use exact-accept; read-aloud uses a word-level match score. A clip below a minimum duration, or transcribed as a known speech-to-text hallucination, is returned as a **retry** (`silence`/`unsure`) — never a wrong answer. The grader itself is an external, environment-specific tool; the repo only defines the `speaking/` file contract (§1).
- **Counts are derived, never hardcoded:** engines derive weeks/days/prompts/tests from the content arrays — a course may ship 1 week × 3 days (the es demo) or 8 × 7 (pt).

### Grading case table (the normalization spec)

The reference implementations are `apps/course.html`'s `norm()`/`answerSet()`/`checkInput()` and `apps/listening-lab.html`'s digit matcher. Any tutor-side grader (typed, dictated, or spoken) must reproduce these verdicts byte-for-byte. Cases are illustrative, not exhaustive:

| Rule | Heard / typed | Model answer | Verdict |
|---|---|---|---|
| Accent-insensitive (NFD strip) | `esta` | `Está?` | ✓ match |
| Case-insensitive | `BOM DIA` | `Bom dia` | ✓ match |
| Punctuation collapses to space | `bom dia!!!` | `Bom dia.` | ✓ match |
| Whitespace runs collapse + trim | `  tudo   bem ` | `Tudo bem` | ✓ match |
| ` / ` alternatives — any accepted | `tudo bem` | `Estou bem / Tudo bem` | ✓ match |
| Parentheticals stripped | `estou bem` | `Estou bem (I am fine)` | ✓ match |
| Raw string also accepted | `a / b` | `a / b` | ✓ match (verbatim) |
| Genuinely different answer | `boa noite` | `Bom dia` | ✗ no match |
| Dictation: digits only | `4,50 €` | `4.50` | ✓ match (key `450`) |
| Dictation: no digits heard | `quatro` | `4` | ✗ no match (empty digit key) |
| **Speaking** — clip below min duration (~0.7 s) | *(any / none)* | *(any)* | ↻ `silence` — retry, **never wrong** |
| **Speaking** — known STT hallucination on noise | `Obrigado.` | `Bom dia` | ↻ `silence` — retry, **never wrong** |
| **Speaking** — same phrase when it IS the target | `Obrigado.` | `Obrigado` | ✓ match (real utterance, graded) |
| **Speaking** — low transcription confidence | *(low prob)* | *(any)* | ↻ `unsure` — retry, **never wrong** |
| **Speaking** — read-aloud, one word missed of four | `eu moro em` | `Eu moro em Lisboa` | 0.75 score (partial credit) |

The **retry** rows are the load-bearing safety rule: a clip the grader could not hear clearly is *always* a "say it again", never surfaced to the student as a wrong answer.

---

## 7. Registry, manifest, and course packs

### `projects/registry.js` — the ONE project list
```js
window.STUDY_PROJECTS = [
  { id:'pt', name:'Português', flag:'🇵🇹', dir:'projects/pt' },
  { id:'es', name:'Español', flag:'🇪🇸', dir:'projects/es', demo:true }  // demo → "· demo" badge on pills
];
```

### `projects/<id>/manifest.js` — cross-app facts
```js
window.STUDY_MANIFESTS = window.STUDY_MANIFESTS || {};
window.STUDY_MANIFESTS['pt'] = {
  id, langName,                       // langName feeds engine-built Claude prompts; display name/flag live in registry.js
  variants:[ { id, label, short, ttsLocale, promptName, vnote } /* ORDER = token branches */ ],
  defaultVariant, variantLabel, variantHint, ttsLang,
  levels:[ { id, file, label,
             gate?:{ prev, overrideKey, lockedLabel, note /* may contain <a data-unlock> */ } } ],
  keys:{ activeLevel, flashcards, journal, testScores, testVariant,
         listeningVariant, variantFallback, dashCelebrated },
         // INVARIANT: variantFallback must equal the FIRST level's pack storageKey — it is the
         // saved state whose `variant` seeds the lab/test-bank (and other levels) on first visit
  apps:{ course:{tag,tile}, flashcards:{file,tag,tile}, journal:{file,tag,tile},
         listening:{file,tag,tile}, grammar:{file,tag,tile}, tests:{file,tag,tile} },
         // tile = {icon,title,desc} → the dashboard's library links
  courseDefaults:{ /* optional: shared course-book furniture every pack falls back to —
                      milestoneWeek('{W}'), audioVocab('{N}'), audioPhrases, podName, progressTitle,
                      progressSub, sectionSub, footerHtml, howHtml, routineHtml */ },
  dash:{ title, eyebrow, lede }       // title → the dashboard's <title>
};
```

### Course packs — `window.COURSE_PACKS[levelId]` (one file per level, listed in `levels[]`)
Fields: `id, level, htmlTitle, eyebrow, h1(HTML), lede, sectionHeading, searchPlaceholder, dayOffset, weekOffset, storageKey, inboxApp, day1Note, historyPreamble, courseDesc('{V}'→variant promptName), strictClose, stage('{W}'→absolute week), speakLevel, milestoneHalf, milestoneFull, countComplete, weeks, extras` — plus any `courseDefaults` field (above) it wants to override per level. **The total day count is DERIVED by the engines** (sum of `weeks[].days` lengths) — there is no `totalDays` field to keep in sync, and level chaining is expressed only by `levels[].gate.prev` in the manifest.

`weeks:[ {title, goal, days:[{t,f,les,voc,ex,test?,lis,spk,cp?}]} ]` and `extras:[ {pod, dict:[…], scen:{title,setup,role,dlg}} ]` — **any number of weeks, any days per week**; the engine derives every count, day number, and progress tile from the data.

---

## 8. App content files + "author a new language project" checklist

Each content file sets one member of `window.STUDY_CONTENT` (field names mirror the engines' variables):

```js
STUDY_CONTENT.flashcards = { eyebrow, h1em, sub, cards:[{w,d,pt,en,img?,ex:{t,d}}…] };  // order load-bearing
STUDY_CONTENT.journal    = { eyebrow, h1em, sub, weekLen:7, prompts:[[prompt,model]…],  // length = day count
                             check /* keeps the [PASTE YOUR WEEK'S ENTRIES HERE] slot */, weekTitles:[…] };
STUDY_CONTENT.listening  = { eyebrow, h1em, sub, dictPerfect, travelIntro,
                             sections:{pron:{h,sub},stories:{…},dict:{…},travel:{…}},
                             pron:[{h,why,t}…], stories:[{w,h,t}…], dict:[{h,t,k}…],    // k = digit-checkable key
                             travel:[{h,rows:[[l2,en]…]}…] };                            // empty or OMITTED array → section hidden
STUDY_CONTENT.tests      = { eyebrow, h1em, sub, placement:{h,why,q:[[q,a]…],score}|null,
                             tests:[{w,q:[[q,a]…]}…], final:{h,why,q}|null };            // null → block omitted
STUDY_CONTENT.grammar    = { eyebrow, h1em, sub, html:`…verbatim <section> blocks…` };
```

### Adding a language — one folder + one registry row, NO engine edits
1. `mkdir projects/<id>/content`
2. Author `manifest.js` (§7) — pick storage key names prefixed `<id>-`; single-variant is fine (pill rows auto-hide).
3. Author one course pack per level (`content/course-*.js`, §7) — any week/day counts.
4. Author the five content files above (`flashcards.js`, `journal.js`, `listening.js`, `tests.js`, `grammar.js`). Include some `d:1` flashcards (the trainer auto-seeds day 1 on first visit).
5. Add the brain stubs: `syllabus.md`, `progress.md`, `mistakes.md`, `stories/INDEX.md`, `progress-data.js` (§3, `currentDay:1`).
6. Append one row to `projects/registry.js`.
7. Verify: open every page with `study-active-project=<id>` (or click the new pill) — `projects/es/` is the minimum-viable reference.
