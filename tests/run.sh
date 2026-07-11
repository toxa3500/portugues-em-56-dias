#!/usr/bin/env bash
# =============================================================================
# tests/run.sh — headless offline runner for the study suite (harness "B0")
# =============================================================================
# Two gates, both fully offline (file:// only, no network, no build, no npm):
#
#   1. Self-test    Drive tests/self-test.html in headless Chrome and require
#                   the machine-greppable verdict line to read ALL PASS.
#   2. Boot smoke   Boot all 7 real pages (index.html + the six apps/*.html)
#                   headlessly and require each to render a content string that
#                   only appears AFTER a clean boot (manifest + content injected
#                   and __BOOT rendered). Those strings live inside the very DOM
#                   containers the suite overwrites with a fatal boot message,
#                   so their presence also proves no boot-fatal fired.
#
# Every Chrome launch uses its OWN throwaway --user-data-dir (a mktemp dir that
# is deleted afterwards) — NEVER the user's real Chrome profile.
#
# Exit 0 only when the self-test passes AND all 7 pages boot; non-zero otherwise.
# =============================================================================
set -u

HERE="$(cd "$(dirname "$0")" && pwd)"      # tests/
ROOT="$(cd "$HERE/.." && pwd)"             # repo root

# ---- locate a Chrome/Chromium binary (macOS path first, then PATH) ----------
CHROME=""
for c in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Chromium.app/Contents/MacOS/Chromium" \
  "$(command -v google-chrome 2>/dev/null)" \
  "$(command -v google-chrome-stable 2>/dev/null)" \
  "$(command -v chromium 2>/dev/null)" \
  "$(command -v chromium-browser 2>/dev/null)"; do
  if [ -n "$c" ] && [ -x "$c" ]; then CHROME="$c"; break; fi
done
if [ -z "$CHROME" ]; then
  echo "FAIL: no Chrome/Chromium binary found (looked in /Applications and PATH)" >&2
  exit 3
fi

# ---- dump a file:// page's fully-rendered DOM to $2 -------------------------
# Uses a fresh throwaway profile, stays offline, and polls for the DOM to finish
# (async <script> injection completes before the closing </html> appears), then
# kills Chrome — headless Chrome does not always self-exit after --dump-dom.
dump_dom() {
  local url="$1" out="$2"
  local profile; profile="$(mktemp -d)"
  : > "$out"
  "$CHROME" \
    --headless=new --disable-gpu --no-sandbox \
    --no-first-run --no-default-browser-check \
    --disable-extensions --disable-background-networking \
    --disable-component-update --disable-default-apps \
    --user-data-dir="$profile" \
    --dump-dom "$url" > "$out" 2>/dev/null &
  local pid=$!
  local i
  for i in $(seq 1 75); do                 # up to ~30s
    grep -q '</html>' "$out" 2>/dev/null && break
    kill -0 "$pid" 2>/dev/null || break
    sleep 0.4
  done
  kill "$pid" 2>/dev/null
  wait "$pid" 2>/dev/null
  rm -rf "$profile"
}

FAILED=0

# =============================================================================
# Gate 1 — self-test.html
# =============================================================================
echo "== Gate 1: self-test =="
ST_OUT="$(mktemp)"
dump_dom "file://$ROOT/tests/self-test.html" "$ST_OUT"

if grep -Eq 'SELF-TEST: FAIL \([0-9]+/[0-9]+\)' "$ST_OUT"; then
  echo "  ✗ self-test reported failures:"
  grep -o 'SELF-TEST: FAIL ([0-9]*/[0-9]*)' "$ST_OUT" | head -1 | sed 's/^/    /'
  FAILED=1
elif grep -Eq 'SELF-TEST: ALL PASS \([0-9]+ assertions\)' "$ST_OUT"; then
  # extract the count from the RENDERED line (the [0-9] guard skips the
  # "(N assertions)" literal that appears in comments/source in the dump)
  line="$(grep -Eo 'SELF-TEST: ALL PASS \([0-9]+ assertions\)' "$ST_OUT" | head -1)"
  echo "  ✓ $line"
else
  echo "  ✗ self-test produced no verdict line (page failed to run)"
  FAILED=1
fi
rm -f "$ST_OUT"

# =============================================================================
# Gate 2 — boot all 7 real pages
# =============================================================================
# Each entry: "<url-path>|<label>|<content marker that only renders after boot>"
echo "== Gate 2: boot smoke (7 pages) =="
PAGES=(
  "index.html|dashboard|The Course Book"
  "apps/course.html|course|Sounds &amp; first words"
  "apps/flashcards.html|flashcards|olá"
  "apps/journal.html|journal|Day 1"
  "apps/listening-lab.html|listening lab|Minimal pairs A"
  "apps/grammar.html|grammar|Pronunciation quick map"
  "apps/test-bank.html|test bank|Placement"
)

for entry in "${PAGES[@]}"; do
  path="${entry%%|*}"; rest="${entry#*|}"
  label="${rest%%|*}"; marker="${rest#*|}"
  out="$(mktemp)"
  dump_dom "file://$ROOT/$path" "$out"
  if ! grep -q '</html>' "$out" 2>/dev/null; then
    echo "  ✗ $label ($path) — page did not render at all"
    FAILED=1
  elif grep -qF "$marker" "$out"; then
    echo "  ✓ $label ($path)"
  else
    echo "  ✗ $label ($path) — boot-fatal or missing main content (no \"$marker\")"
    FAILED=1
  fi
  rm -f "$out"
done

# =============================================================================
echo "== Result =="
if [ "$FAILED" -eq 0 ]; then
  echo "ALL GREEN — self-test passed and all 7 pages booted."
  exit 0
fi
echo "RED — see failures above." >&2
exit 1
