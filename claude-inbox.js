// Claude Code → apps command channel. Full reference: API.md §4.
//
// The tutor (Claude Code) edits this file from the terminal; the apps can't be
// reached any other way from outside the browser. Each app applies the commands
// addressed to it exactly once per project — applied ids are recorded as
// "<id>:<project>:<app>" in localStorage under "study-inbox-applied", so the
// same batch never runs twice.
//
// To issue new commands: change `id` to a NEW unique string (e.g. a date +
// letter, "2026-07-09-a") and fill `commands`. Reusing an old id means the
// batch is silently skipped. Example batch:
//
//   window.CLAUDE_INBOX = {
//     id: "2026-07-09-a",
//     commands: [
//       { app:"book",  cmd:"markDays", days:["w1d1","w1d2"] },
//       { app:"*",     cmd:"setTheme", v:"dark" }
//     ]
//   };
//
// `app` routes a command to one page by its manifest tag ('book', 'flashcards',
// 'journal', 'listening', 'grammar', 'tests') or to every page with "*".
// Commands may carry project:"pt" to target one project; without it they apply
// to whichever project is active when the app opens. Command catalogue
// (markDays, setVariant, setLevel, setProject, setTheme, unlockWeek, seedDay,
// resetApp) with per-app support: API.md §4.
window.CLAUDE_INBOX = {
  id: "init-0",
  commands: []
};
