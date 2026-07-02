// Claude Code → apps command channel. Full reference: API.md §4.
// Claude Code edits this file from the terminal; each app applies the commands
// addressed to it exactly once per project (applied ids are recorded as
// "<id>:<project>:<app>" in localStorage under "study-inbox-applied").
// To issue new commands, change `id` to a NEW unique string and fill `commands`.
// Commands may carry project:"pt" to target one project; without it they apply
// to whichever project is active when the app opens.
window.CLAUDE_INBOX = {
  id: "init-0",
  commands: []
};
