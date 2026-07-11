#!/usr/bin/env bash
# =============================================================================
# keep-progress-local.sh — keep YOUR study progress out of this public repo.
# =============================================================================
# This project is an open-source TEMPLATE. The tutor's brain files ship as empty
# stubs and are tracked so the suite works on a fresh clone — but your real,
# personal progress must never be committed and shared with the world.
#
# .gitignore can't ignore an already-tracked file, so this marks those files
# "skip-worktree": git keeps the committed stub, ignores your local changes, and
# will never stage or commit them. Run this ONCE on every clone where you study
# (this Mac, the box, anywhere). Safe to re-run; idempotent.
# =============================================================================
set -euo pipefail
cd "$(dirname "$0")/.."

FILES=(
  projects/pt/progress.md          # your day-by-day log + variant + weak topics
  projects/pt/progress-data.js     # dashboard snapshot (current day, streak, dates)
  projects/pt/mistakes.md          # your personal mistake bank
  claude-inbox.js                  # your operational day-marking commands
)

git update-index --skip-worktree "${FILES[@]}"
echo "✓ Locked (skip-worktree) — your progress stays local on this clone:"
printf '   • %s\n' "${FILES[@]}"
echo "To undo on this clone:  git update-index --no-skip-worktree ${FILES[*]}"
