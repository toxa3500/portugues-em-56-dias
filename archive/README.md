# Archive — deprecated, do not use

> ⚠️ **Historical reference only.** Nothing in this folder is part of the
> live suite. Start from the repo root's `index.html` instead.

`portuguese-56-day-course.html` and `portuguese-a2-course.html` are the original standalone A1/A2 books, superseded in v2.2 by a single engine + study packs, and in v3.0 by the multi-language project system (**`apps/course.html`** + `projects/pt/content/course-*.js`).

Don't study from these copies: they still read/write the same live browser storage as the new engine and would fight over it — opening them can scramble the checked-day state the real course book sees. They're kept only as a historical reference (they show what the suite looked like before content and engine were separated).

Note (v3.0): these files reference `../progress-data.js`, which moved to `projects/pt/progress-data.js` — the include 404s harmlessly (their Today button just falls back to day 1).
