#!/usr/bin/env bash
# =============================================================================
# tests/deck-guard.sh — append-only guard for the flashcard deck (harness "B0")
# =============================================================================
# The deck in projects/pt/content/flashcards.js is INDEX-KEYED SRS state: the
# app stores each card's spaced-repetition box/schedule by the card's array
# index. Reordering, inserting, or deleting a card therefore silently corrupts
# every student's saved progress from that point on. The only safe edits are
# editing a card in place (its w/d/pt may change) or APPENDING new cards.
#
# This guard freezes a fingerprint of the deck — one line per card:
#
#     index<TAB>{JSON of w, d, pt, en, img, ex}
#
# (every field a student is shown or tested on — so an in-place edit to the answer
# side `en`, the `img`, or the `ex` example is caught too, not just w/d/pt.)
# baseline: tests/fixtures/pt-deck.fingerprint.txt
#
# On each run it regenerates the CURRENT fingerprint from the live deck and:
#   * every EXISTING baseline line must be byte-identical (same index -> same
#     w, d, pt). ANY mid-deck change trips the guard — whether a shift from an
#     insert/delete/reorder (the corrupting kind) OR an in-place w/d/pt edit to
#     an existing card. In-place edits are legitimate, but they still change a
#     card students may have SRS state for, so the guard flags them for a human
#     to review and then deliberately re-baseline (see bottom of this file);
#   * new lines may appear ONLY at the end (append-only) -> the current deck
#     must have >= baseline cards and share the baseline as an exact prefix;
#   * a deletion (current shorter than baseline, or a baseline index gone
#     missing) -> FAIL.
#
# Because the current fingerprint is generated from the live deck, "every card
# index in the fingerprint maps to a live card" holds by construction.
#
# node (stdlib only) is used purely as the extraction/compare TOOL — the SUITE
# itself stays dependency-free. If the baseline file does not exist, the script
# FAILS unless DECK_GUARD_BOOTSTRAP=1 is set (a deliberate human bootstrap), so an
# accidental fixture deletion can't silently launder a corrupted deck.
#
# Exit 0 = deck is append-only vs baseline; non-zero = a mid-deck change.
# =============================================================================
set -u

HERE="$(cd "$(dirname "$0")" && pwd)"        # tests/
ROOT="$(cd "$HERE/.." && pwd)"               # repo root
FCJS="$ROOT/projects/pt/content/flashcards.js"
BASE="$HERE/fixtures/pt-deck.fingerprint.txt"

if ! command -v node >/dev/null 2>&1; then
  echo "FAIL: node not found (deck-guard needs node as its extraction tool)" >&2
  exit 3
fi
if [ ! -f "$FCJS" ]; then
  echo "FAIL: flashcards source not found at $FCJS" >&2
  exit 3
fi

mkdir -p "$(dirname "$BASE")"

# node does the extraction + comparison; paths come in via argv.
node - "$FCJS" "$BASE" <<'NODE'
'use strict';
var fs = require('fs');
var vm = require('vm');

var fcPath = process.argv[2];
var basePath = process.argv[3];

/* Load the deck exactly the way a page would: a bare window object with the
   guarded containers pre-seeded, then run flashcards.js in that sandbox. */
var sandbox = { window: {} };
sandbox.window.STUDY_CONTENT = {};
sandbox.window.COURSE_PACKS = {};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(fcPath, 'utf8'), sandbox, { filename: fcPath });

var deck = ((sandbox.window.STUDY_CONTENT || {}).flashcards || {}).cards;
if (!deck || !deck.length) {
  console.error('FAIL: no flashcard deck found in ' + fcPath);
  process.exit(3);
}

/* Fingerprint line: index<TAB>{JSON}, where {JSON} is a STABLE serialization of EVERY
   content field a student is shown or tested on — w, d, pt, en, img, ex (t+d). The old
   format hashed only w/d/pt, so an in-place edit to en/img/ex slipped through invisibly
   (a 🇵🇱→🇬🇧 img swap already did, under a commit that claimed "byte-identical") — M21.
   A fixed key order makes it deterministic; an added/removed optional field (img/ex)
   changes the line and is flagged like any other in-place edit. pt keeps its variant
   tokens verbatim ("{Eu me chamo…||Chamo-me…}"). */
var current = deck.map(function (c, i) {
  return i + '\t' + JSON.stringify({ w: c.w, d: c.d, pt: c.pt, en: c.en, img: c.img, ex: c.ex });
});

/* No baseline yet. Auto-creating one from whatever the live deck happens to be would
   LAUNDER a corrupted deck if the fixture were ever deleted by accident — the next run
   would bless the corruption and report success (M21). So bootstrapping is now an EXPLICIT
   opt-in: a baseline is written ONLY when DECK_GUARD_BOOTSTRAP=1 is set. A normal gate run
   with a missing fixture FAILS instead of silently re-blessing. */
if (!fs.existsSync(basePath)) {
  if (process.env.DECK_GUARD_BOOTSTRAP) {
    fs.writeFileSync(basePath, current.join('\n') + '\n');
    console.log('BASELINE CREATED (DECK_GUARD_BOOTSTRAP): ' + current.length + ' cards -> ' + basePath);
    process.exit(0);
  }
  console.error('DECK-GUARD: FAIL — no baseline fixture at ' + basePath + '.');
  console.error('A missing baseline is NOT auto-blessed (that would launder a corrupted deck).');
  console.error('To create one DELIBERATELY from the current deck, re-run with DECK_GUARD_BOOTSTRAP=1.');
  process.exit(2);
}

var baseText = fs.readFileSync(basePath, 'utf8');
var baseline = baseText.split('\n');
if (baseline.length && baseline[baseline.length - 1] === '') baseline.pop(); // trailing newline

var problems = [];

/* Deletion / truncation: the live deck must be at least as long as baseline. */
if (current.length < baseline.length) {
  problems.push('deck SHRANK: baseline has ' + baseline.length +
    ' cards, live deck has only ' + current.length + ' (cards were deleted).');
}

/* Every existing baseline line must be byte-identical at the same index. */
var mismatches = 0;
for (var i = 0; i < baseline.length; i++) {
  if (current[i] !== baseline[i]) {
    mismatches++;
    if (mismatches <= 10) {
      problems.push('index ' + i + ' changed (NOT append-only):\n' +
        '    baseline: ' + JSON.stringify(baseline[i]) + '\n' +
        '    current : ' + JSON.stringify(current[i] === undefined ? '(missing)' : current[i]));
    }
  }
}
if (mismatches > 10) problems.push('… and ' + (mismatches - 10) + ' more changed indices.');

if (problems.length) {
  console.error('DECK-GUARD: FAIL — the deck is index-keyed SRS state; existing');
  console.error('cards must never move. Only edit-in-place or append at the end.');
  console.error('');
  problems.forEach(function (p) { console.error('  • ' + p); });
  process.exit(1);
}

var added = current.length - baseline.length;
console.log('DECK-GUARD: PASS — ' + baseline.length + ' baseline cards intact (append-only)' +
  (added > 0 ? ', ' + added + ' new card(s) appended.' : '.'));
console.log('(To accept appended/edited cards into the baseline, delete ' +
  basePath.replace(/^.*\//, '') + ' and re-run with DECK_GUARD_BOOTSTRAP=1, or edit it deliberately.)');
process.exit(0);
NODE
GUARD_EXIT=$?

exit $GUARD_EXIT
