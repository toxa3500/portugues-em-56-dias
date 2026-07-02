# Contributing

Thanks for looking under the hood! This repo is a self-hosted language-study
suite: six content-free HTML app engines + a dashboard, fed by per-language
"project" folders, with a tutoring protocol for Claude Code on top. Everything
runs from `file://` with **zero dependencies and no build step** — that's a
feature, please keep it that way.

## Repo tour

| Path | What it is |
|---|---|
| `index.html` | the dashboard engine ("Mission Control") |
| `apps/*.html` | the six app engines: course book, flashcards, journal, listening lab, test bank, grammar |
| `projects/registry.js` | the ONE list of language projects |
| `projects/suite.js` | shared runtime: project loader, language pills, inbox, theme, TTS, clipboard |
| `projects/<id>/` | everything for one language: `manifest.js`, `content/*.js`, tutor brain files, `progress-data.js` |
| `claude-inbox.js` | the tutor's one-way command channel into the apps |
| `CLAUDE.md` | the tutoring protocol Claude Code follows |
| `API.md` | **the data contract** — read it before touching schemas, storage keys, or the inbox |
| `archive/` | deprecated pre-v2.2 standalone books, historical reference only |

## Ground rules

1. **No build step, no dependencies, plain ES5-ish JavaScript.** The suite
   must keep working when someone double-clicks `index.html` from a folder.
2. **Two orders are load-bearing:**
   - `manifest.js` → `variants[]`: content tokens `{a||b}` resolve by array
     index (a = variants[0]). Never reorder variants.
   - `content/flashcards.js` → the deck: saved SRS state is keyed by card
     index. Never reorder, insert, or delete cards — edit in place or append.
3. **Engines derive all counts from data.** No hardcoded "56 days" or
   "8 weeks" — if your change assumes a count, derive it from the content
   (the 3-day Spanish demo exists to catch exactly this).
4. **Storage keys are contracts.** Renaming a key orphans someone's saved
   progress. New keys go through the manifest (`keys:{}`) and API.md §2.
5. **Comment style:** file headers say what a file owns; functions carry
   `/** ... */` docstrings explaining the *why*, not just the what. Match
   the existing voice.

## Adding a language

One folder + one registry row, no engine edits. Follow the checklist in
**API.md §8**; `projects/es/` is the minimum viable reference pack. Author
content at a true beginner level, and keep exercise questions and answers
consistent — the course engine string-matches typed answers.

## Verifying changes

There is no test framework; the suite is verified by rendering it headless:

```
chrome --headless=new --disable-gpu --user-data-dir=<tmp-profile> \
       --dump-dom file:///path/to/repo/index.html > dump.html
```

- Dump the affected page(s) before and after your change and diff — for
  refactors and comment-only changes the rendered DOM should be identical.
- All `file://` pages share one localStorage origin per Chrome profile, so
  you can seed state with a scratch HTML page that writes `localStorage`
  and then dump the app to check it picked the state up.
- `index.html#sync-debug` renders the full sync bundle as JSON — handy for
  asserting storage contents from a dump.
- Switch to the Spanish demo (`localStorage['study-active-project']='es'`)
  to prove your change works for a project that isn't Portuguese.

## Pull requests

Keep commits scoped and descriptive (this repo's history reads as a build
log — one step per commit). Say in the PR how you verified the change.
