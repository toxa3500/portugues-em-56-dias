# Português em 56 Dias

> A self-hosted, zero-dependency language-study suite with a built-in
> **Claude Code tutor protocol** — a complete 56-day Portuguese A1 course
> (plus its A2 sequel), spaced-repetition flashcards, a listening lab, a
> writing journal, a test bank, and a printable grammar compendium. All of
> it plain HTML + vanilla JS: clone it, double-click `index.html`, start
> studying.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-2ea44f)](https://toxa3500.github.io/portugues-em-56-dias/)
![No build](https://img.shields.io/badge/dependencies-none-success)

**[▶ Try it live](https://toxa3500.github.io/portugues-em-56-dias/)** — everything runs in your browser; progress saves to your browser's localStorage.

| Mission Control (the dashboard) | Dark mode |
|---|---|
| ![Dashboard](docs/screenshots/dashboard-light.png) | ![Dashboard, dark](docs/screenshots/dashboard-dark.png) |

| The course book | Flashcards (Leitner SRS) |
|---|---|
| ![Course book](docs/screenshots/course-book.png) | ![Flashcards](docs/screenshots/flashcards.png) |

## What is this?

Two things that work together:

1. **A study suite** — seven static HTML pages (a dashboard + six apps) that
   run from `file://` or any static host. No accounts, no server, no build
   step, no npm. The full A1 course «Português em 56 Dias» ships in the box:
   56 days × ≤25 minutes, 8 weekly tests, 245 flashcards, graded listening
   stories, dictations, journal prompts — Brazilian 🇧🇷 and European 🇵🇹
   variants switchable everywhere.

2. **A tutor protocol for [Claude Code](https://claude.com/claude-code)** —
   open this folder in a terminal, run `claude`, and it reads
   [CLAUDE.md](CLAUDE.md) and becomes your grounded personal tutor: it runs
   daily sessions, grades tests, tracks your mistake bank, writes stories at
   exactly your level, and commits your progress to git after every session.
   The apps and the tutor stay in sync through two tiny bridge files
   ([claude-inbox.js](claude-inbox.js) in, `progress-data.js` out).

Each half is useful alone: the apps are a complete self-study course without
any AI, and the protocol shows how to ground an LLM tutor in files.

## Quickstart

```
git clone https://github.com/toxa3500/portugues-em-56-dias.git
cd portugues-em-56-dias
```

- **Just study:** open `index.html` in a Chromium browser (use the same
  browser every time — progress lives in its localStorage). Open the book,
  pick Brazilian or European, do day 1.
- **Study with the tutor:** additionally run `claude` in the folder and say
  **`run day 1`**.

## Talking to the tutor

| Say | Get |
|---|---|
| `run day 12` | the full ~25-minute daily session: recap warm-up → lesson drills → mini-conversation → wrap-up |
| `test week 3` | the weekly test, one question at a time, graded /10 |
| `drill ser-estar` | 10 rapid-fire items on any covered topic |
| `dictation` / `new episode` | fresh listening material for a TTS reader |
| `check my writing` | minimal corrections of your journal lines |
| `real world` | a real news/weather/football item retold at your exact level |
| `story about X` | a micro-story on any topic, saved to your story library |
| `my mistakes` / `where am I?` | your weak-spot report / progress summary |
| `sync apps` | reconcile the apps' saved state with the tutor's log |
| `switch to Spanish` | swap the whole suite to another language project |

The tutor's iron rule: **never use grammar or vocabulary beyond your current
day.** Everything it says is grounded in the course files in this repo — it
works with any Claude model because the state lives here, not in a chat.

## How it works

```
index.html + apps/*.html      seven content-free ENGINES (no course text inside)
projects/registry.js          the list of language projects
projects/suite.js             shared runtime: loader, language pills, inbox, theme
projects/pt/                  the Portuguese project:
  manifest.js                   variants, levels + gate, storage keys, tiles
  content/*.js                  course packs, flashcards, journal, listening,
                                tests, grammar — pure data
  syllabus.md  progress.md      the tutor's brain: full day-by-day course,
  mistakes.md  stories/         progress log, mistake bank, story library
  progress-data.js              tutor → dashboard snapshot
projects/es/                  a 3-day Spanish DEMO proving the architecture
claude-inbox.js               tutor → apps command channel
CLAUDE.md                     the tutoring protocol
API.md                        the full data contract (schemas, keys, inbox)
```

Every page boots the same way: it resolves the active project, injects that
project's manifest and content as `<script>` tags (which is why `file://`
works — no fetch, no CORS), and renders. Switching language on any page's
pill row swaps the entire suite; each project keeps its own saved progress.

**Adding a language is one folder + one registry line — no engine edits.**
The recipe is in [API.md §8](API.md), and `projects/es/` is the minimum
viable reference. Or just ask Claude to build one: `switch to Italian` and
it will offer to scaffold the project.

## Notes

- `projects/pt/progress.md`, `mistakes.md`, and `stories/` are the study
  log of this repo's owner — fresh at day 1 as published. Fork and make
  them yours.
- `archive/` holds the deprecated pre-v2.2 standalone course books
  (historical reference only — don't study from them).
- Contributions welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) for the
  ground rules (two load-bearing orders, derived counts, headless
  verification recipes).

## License

[MIT](LICENSE) — code and course content alike. Bom estudo! 🇵🇹🇧🇷
