// Claude Code → apps command channel. Full reference: API.md §4.
// Claude Code edits this file from the terminal; each app applies the commands
// addressed to it exactly once (applied ids are recorded per-app in
// localStorage under "portuguese-inbox-applied"). To issue new commands,
// change `id` to a NEW unique string and fill `commands`.
window.CLAUDE_INBOX = {
  id: "init-0",
  commands: []
};
