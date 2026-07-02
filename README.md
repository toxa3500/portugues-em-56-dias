# Language Tutor Pack 3.0 — how to use

## Daily loop
1. Open **`index.html`** (Mission Control) in your browser — it shows your day, streak, weak topics, and links to everything. Use the same browser every time (Chrome recommended).
2. Open a terminal in this folder and start Claude Code (`claude`). It reads `CLAUDE.md` automatically and becomes your grounded tutor.
3. Study ≤25 minutes. Claude updates your progress files and commits at the end.

## Say things like
- `run day 12` — the full daily session
- `test week 3` — the weekly test
- `dictation` / `drill ser-estar` — quick exercises
- `surprise scene` — an unprepared role-play
- `new episode` — a fresh podcast text (paste into ElevenReader)
- `check my writing` — paste your journal lines
- `real world` — today's real news/weather/football, retold at your level
- `story about X` — a story on any topic at your level
- `my mistakes` — your personal weak-spot report
- `where am I?` — progress summary
- `switch to Spanish` — swap the whole suite to another language project

## Language projects (new in 3.0)
Every page has a **Language** pill row. The suite is one set of app engines; each language is a self-contained **project** under `projects/` carrying ALL content — course book, flashcards, listening lab, tests, journal, grammar — plus the tutor's brain files. Today:
- **🇵🇹 Português** — the real course (A1 days 1–56 + A2 days 57–112; A2 unlocks when A1 is complete).
- **🇪🇸 Español · demo** — a tiny 3-day sample proving the concept. Click it and watch every app turn Spanish; each project keeps its own saved progress.

Adding a language = one new folder + one registry line (recipe: `API.md` §8) — just ask Claude to build one.

## What lives where
- `index.html` — the dashboard (start here)
- `apps/` — the six engines (course book, flashcards, journal, listening lab, grammar, test bank) — all work offline in any Chromium browser
- `projects/pt/` — everything Portuguese: app content, `syllabus.md`, `progress.md`, `mistakes.md`, your `stories/` library for ElevenReader
- `projects/es/` — the Spanish demo
- The folder is a **git repository**: every session is a commit, so your entire journey has history. Nothing is ever lost.

Heads-up after upgrading from 2.x: the apps were renamed (e.g. `apps/portuguese-course.html` → `apps/course.html`) — old bookmarks die, just start from `index.html`. Your saved progress is untouched.

First time only: open the book from the dashboard, pick your variant (Brazilian/European), and set the start date in `projects/pt/progress.md` — or just tell Claude and it will do it.

Works with ANY Claude model — all the knowledge lives in this folder, not in the model's memory of your chats.
