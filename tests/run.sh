#!/usr/bin/env bash
# =============================================================================
# tests/run.sh — headless offline runner for the study suite (harness "B0")
# =============================================================================
# Six gates, all fully offline (file:// only, no network, no build, no npm):
#
#   0. Deck guard   Run tests/deck-guard.sh: the flashcard deck is index-keyed SRS
#                   state, so any mid-deck insert/delete/reorder corrupts saved
#                   progress. FAIL on any non-append change vs the tracked baseline.
#   1. Self-test    Drive tests/self-test.html in headless Chrome and require
#                   the machine-greppable verdict line to read ALL PASS.
#   2. Boot smoke   Boot all 7 real pages (index.html + the six apps/*.html) AND
#                   the A2 course level (course.html?level=a2) headlessly, requiring
#                   each to render a content string that only appears AFTER a clean
#                   boot (manifest + content injected and __BOOT rendered). Those
#                   strings live inside the very DOM containers the suite overwrites
#                   with a fatal boot message, so their presence also proves no
#                   boot-fatal fired — for A2 too (previously rendered by no gate).
#   3. #audio-texts Boot apps/course.html (BOTH levels: A1 default + A2 via
#                   ?level=a2) and apps/listening-lab.html behind the v4/B2
#                   extraction hash (API.md §9.6) and require each JSON dump to
#                   parse, ALL its item counts — incl. -voc, the largest minted
#                   class — to match counts DERIVED from the live content files
#                   (never a hardcoded 56), and a token-bearing day's text to
#                   resolve to eu byte-for-byte. node (stdlib only) is the
#                   extraction/compare TOOL — the suite itself stays dependency-free.
#   4. Audio leak   Assert no minted/harvested audio (.mp3/.wav/.webm or a
#                   projects/*/audio/ path) is tracked in git.
#   5. Placement    For every project, the placement q-list must be exactly
#                   3*weeks (STUDY.placementWeek buckets 3-per-week), its
#                   "W{n} ·" labels must run in course order, and ja must stay
#                   romaji-only (no kana/kanji in answers, no {a||b} tokens).
#
# Every Chrome launch uses its OWN throwaway --user-data-dir (a mktemp dir that
# is deleted afterwards) — NEVER the user's real Chrome profile.
#
# Exit 0 only when the deck guard passes, the self-test passes, all 7 pages boot,
# the extraction hook checks out, no audio is tracked, AND every placement is
# well-structured; non-zero otherwise.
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
# Gate 0 — deck append-only guard (tests/deck-guard.sh)
# =============================================================================
# The flashcard deck is index-keyed SRS state, so a mid-deck insert/delete/reorder
# silently corrupts every student's saved progress. deck-guard.sh freezes a per-card
# fingerprint and FAILS on any non-append change. It existed but nothing RAN it, so
# "ALL GREEN" never actually checked deck integrity (bug C3) — wire it in as the first
# gate. It compares against the tracked baseline (tests/fixtures/pt-deck.fingerprint.txt)
# and is side-effect-free once that baseline exists; a deliberate re-baseline stays a
# manual human step (delete the fingerprint + re-run), never something this gate does.
echo "== Gate 0: deck append-only guard =="
if bash "$HERE/deck-guard.sh"; then
  :   # deck-guard prints its own "DECK-GUARD: PASS …" line
else
  echo "  ✗ deck-guard reported a non-append (mid-deck) change — see the line above"
  FAILED=1
fi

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
echo "== Gate 2: boot smoke (7 pages + A2 level) =="
PAGES=(
  "index.html|dashboard|The Course Book"
  "apps/course.html|course|Sounds &amp; first words"
  "apps/flashcards.html|flashcards|olá"
  "apps/journal.html|journal|Day 1"
  "apps/listening-lab.html|listening lab|Minimal pairs A"
  "apps/grammar.html|grammar|Pronunciation quick map"
  "apps/test-bank.html|test bank|Placement"
  # M23: boot the A2 course LEVEL too (?level=a2). A fresh profile defaults to A1, so the whole
  # A2 build (course-a2 render, days 57-112) was exercised by no gate — an A2-only render crash
  # passed the suite. "Day 57" only appears when A2 actually rendered (A1 stops at day 56).
  "apps/course.html?level=a2|course (A2 level)|Day 57"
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
    # nav affordances (reuse this dump — no extra boot): every app page carries the injected
    # "Home" button; the dashboard is home so it must NOT carry one. (The private build also
    # links a local Speaking-coach tool here; that tool ships only in the author's private
    # stack, so the public template neither ships nor asserts it.)
    case "$path" in
      apps/*) grep -q 'id="studyHome"' "$out" || { echo "    ✗ $label — Home button (#studyHome) missing"; FAILED=1; } ;;
      index.html)
        grep -q 'id="studyHome"' "$out" && { echo "    ✗ dashboard should NOT carry a Home button"; FAILED=1; } ;;
    esac
  else
    echo "  ✗ $label ($path) — boot-fatal or missing main content (no \"$marker\")"
    FAILED=1
  fi
  rm -f "$out"
done

# =============================================================================
# Gate 3 — the v4/B2 #audio-texts extraction hook (API.md §9.6)
# =============================================================================
# Boots apps/course.html and apps/listening-lab.html behind
# #audio-texts=pt:eu (instead of the normal UI) and hands both dumps + the
# live pt content files to node, which asserts: the dump parses as JSON, its
# item counts are DERIVED from the content files (never a hardcoded 56), and
# a known day/track's text — variant-resolved to 'eu' — matches the content
# file byte-for-byte. node (stdlib only) is the extraction/compare TOOL, same
# idiom as tests/deck-guard.sh; the suite itself stays dependency-free.
echo "== Gate 3: #audio-texts extraction hook =="
if ! command -v node >/dev/null 2>&1; then
  echo "  ✗ node not found (Gate 3 needs node as its extraction/compare tool)"
  FAILED=1
else
  AT_COURSE="$(mktemp)"
  AT_COURSE_A2="$(mktemp)"
  AT_LISTEN="$(mktemp)"
  dump_dom "file://$ROOT/apps/course.html#audio-texts=pt:eu" "$AT_COURSE"
  # ?level=a2 forces the A2 pack so its 56 more days (incl. the LARGEST class, -voc) are dumped
  # and asserted too — M19: Gate 3 previously dumped the default (A1) level only.
  dump_dom "file://$ROOT/apps/course.html?level=a2#audio-texts=pt:eu" "$AT_COURSE_A2"
  dump_dom "file://$ROOT/apps/listening-lab.html#audio-texts=pt:eu" "$AT_LISTEN"

  node - "$AT_COURSE" "$AT_COURSE_A2" "$AT_LISTEN" "$ROOT/projects/pt/content/course-a1.js" "$ROOT/projects/pt/content/course-a2.js" "$ROOT/projects/pt/content/listening.js" <<'NODE'
'use strict';
var fs = require('fs');
var vm = require('vm');

var atCourseA1Path = process.argv[2];
var atCourseA2Path = process.argv[3];
var atListenPath   = process.argv[4];
var courseA1Path   = process.argv[5];
var courseA2Path   = process.argv[6];
var listeningPath  = process.argv[7];

var problems = [];

/* dump-dom re-serializes the DOM, so '&','<','>' come back entity-escaped inside the <pre>
   textContent; undo that BEFORE JSON.parse (order: &amp; LAST) so extracted strings are
   byte-identical to what the page built. */
function unescapeHtml(s){ return String(s).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'); }
function extractDump(html){ var m=/<pre id="audio-texts-json">([\s\S]*?)<\/pre>/.exec(html); if(!m)return null; return JSON.parse(unescapeHtml(m[1])); }

/* run one or more content files in a bare-window sandbox and return that window (same idiom
   as tests/deck-guard.sh). Multiple files share ONE sandbox so a2 can build on a1 if it must. */
function loadWindow(paths, seed){
  var sandbox = { window: {} };
  for (var k in (seed||{})) sandbox.window[k] = seed[k];
  vm.createContext(sandbox);
  paths.forEach(function(p){ vm.runInContext(fs.readFileSync(p,'utf8'), sandbox, { filename: p }); });
  return sandbox.window;
}

/* --- proxies for course.html's own audioOf()/cleanAns()/keepAns() (API.md §9.6) --- */
function stripHtml(s){ return String(s).replace(/<[^>]*>/g,''); }
function tEu(s){ return String(s).replace(/\{([^{}]*)\}/g, function(m,body){ var p=body.split('||'); return p[Math.min(1,p.length-1)]; }); }
function cleanAns(a){ a=tEu(stripHtml(a)); a=a.split(' / ')[0]; a=a.replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim(); a=a.replace(/[.…\s]+$/,'').trim(); return a; }
function keepAns(q,a){ if(!a||a.length<2)return false; if(a==='—'||a.charAt(0)==='(')return false; if(/your own|personal/i.test(a))return false; if(/mean\?/i.test(stripHtml(q)))return false; if(/^(it |it.s|its |do you|anything|what |so-so|the |i don|yes|no,)/i.test(a))return false; return true; }
function audioOfNonEmpty(d){ if(d.voc&&d.voc.length)return true; var src=(d.ex||[]).concat(d.test||[]); return src.some(function(p){ return keepAns(p[0], cleanAns(p[1])); }); }

/* Assert one course dump (a1 or a2) against its OWN pack: every id-class count is DERIVED
   from the content (never hardcoded), INCLUDING -voc — the largest minted class, previously
   asserted by nobody (M19) — and a token-bearing day's lis proves the eu variant resolved
   AND that this level was actually rendered (A2 was dumped by no gate before, also M19/M23). */
function checkCourse(label, dumpPath, PACK, LV){
  if(!PACK){ problems.push(label+': no '+LV+' pack loaded'); return; }
  var dump;
  try{ dump=extractDump(fs.readFileSync(dumpPath,'utf8')); }
  catch(e){ problems.push(label+' dump did not parse as JSON: '+e.message); return; }
  if(!dump){ problems.push(label+' dump: no <pre id="audio-texts-json"> found'); return; }
  if(dump.project!=='pt') problems.push(label+' dump: project='+JSON.stringify(dump.project)+', expected "pt"');
  if(dump.variant!=='eu') problems.push(label+' dump: variant='+JSON.stringify(dump.variant)+', expected "eu"');
  var items = dump.items || [];
  function countIds(re){ return items.filter(function(it){ return re.test(it.id); }).length; }

  var expLis=0, expAud=0, expVoc=0;
  PACK.weeks.forEach(function(wk){ wk.days.forEach(function(d){
    expLis++;                                                        // one lis per day
    if(audioOfNonEmpty(d)) expAud++;
    (d.voc||[]).forEach(function(v){ if(tEu(stripHtml(v[0]))) expVoc++; });   // matches course.html's `if(_vw)` guard
  }); });
  var expPod=(PACK.extras||[]).length;
  var expScen=(PACK.extras||[]).filter(function(x){ return x.scen; }).length;
  var expDict=0; (PACK.extras||[]).forEach(function(x){ expDict+=(x.dict||[]).length; });

  var got={ lis:countIds(/-lis$/), aud:countIds(/-aud$/), voc:countIds(/-voc\d+$/), pod:countIds(/-pod$/), scen:countIds(/-scen$/), dict:countIds(/-dict\d+$/) };
  var exp={ lis:expLis, aud:expAud, voc:expVoc, pod:expPod, scen:expScen, dict:expDict };
  ['lis','aud','voc','pod','scen','dict'].forEach(function(k){
    if(got[k]!==exp[k]) problems.push(label+' dump: '+got[k]+' '+k+' items, expected '+exp[k]+' (derived from '+LV+' content)');
  });
  console.log('  '+label+': '+got.lis+' lis, '+got.aud+' aud, '+got.voc+' voc, '+got.pod+' pod, '+got.dict+' dict, '+got.scen+' scen ('+items.length+' total)');

  // spot check: the FIRST day whose lis carries a {..||..} token — its dumped text must equal
  // the eu-resolved lis (id built as course.html does: LV-w{wi+1}d{di+1}-lis).
  var spotId=null, spotText=null;
  PACK.weeks.forEach(function(wk,wi){ wk.days.forEach(function(d,di){
    if(!spotId && d.lis && /\{[^{}]*\|\|[^{}]*\}/.test(d.lis)){ spotId=LV+'-w'+(wi+1)+'d'+(di+1)+'-lis'; spotText=tEu(d.lis); }
  }); });
  if(spotId){
    var g=items.filter(function(it){ return it.id===spotId; })[0];
    if(!g) problems.push(label+' dump: missing spot item "'+spotId+'"');
    else if(g.text!==spotText) problems.push(label+' dump: '+spotId+' text mismatch\n    expected: '+JSON.stringify(spotText)+'\n    got     : '+JSON.stringify(g.text));
  }
}

// ---- course.html, BOTH levels (A1 default + A2 via ?level=a2) ----
var CP = loadWindow([courseA1Path, courseA2Path], { COURSE_PACKS: {} }).COURSE_PACKS;
checkCourse('course.html (A1)', atCourseA1Path, CP.a1, 'a1');
checkCourse('course.html (A2)', atCourseA2Path, CP.a2, 'a2');

// ---- listening-lab.html #audio-texts=pt:eu (coverage unchanged) ----
var listenDump;
try { listenDump = extractDump(fs.readFileSync(atListenPath,'utf8')); }
catch (e) { problems.push('listening dump did not parse as JSON: ' + e.message); listenDump = null; }
if (!listenDump) problems.push('listening dump: no <pre id="audio-texts-json"> found (or JSON.parse failed)');
if (listenDump) {
  if (listenDump.project !== 'pt') problems.push('listening dump: project = ' + JSON.stringify(listenDump.project) + ', expected "pt"');
  if (listenDump.variant !== 'eu') problems.push('listening dump: variant = ' + JSON.stringify(listenDump.variant) + ', expected "eu"');
  var litems = listenDump.items || [];
  function lCount(prefix){ return litems.filter(function(it){ return it.id.indexOf(prefix + '-') === 0; }).length; }
  var C = loadWindow([listeningPath], { STUDY_CONTENT: {} }).STUDY_CONTENT.listening;
  var expected = { pron:(C.pron||[]).length, story:(C.stories||[]).length, dict:(C.dict||[]).length, travel:(C.travel||[]).length };
  var actual = { pron:lCount('pron'), story:lCount('story'), dict:lCount('dict'), travel:lCount('travel') };
  Object.keys(expected).forEach(function(k){ if(actual[k]!==expected[k]) problems.push('listening dump: '+actual[k]+' '+k+' items, expected '+expected[k]+' (derived: C.'+k+'.length)'); });
  console.log('  listening-lab.html: '+actual.pron+' pron, '+actual.story+' story, '+actual.dict+' dict, '+actual.travel+' travel ('+litems.length+' total)');
  var track4 = (C.dict||[])[3];
  if (track4) {
    var expectedTrack4 = tEu(track4.t);
    var gotTrack4 = litems.filter(function(it){ return it.id === 'dict-3'; })[0];
    if(!gotTrack4) problems.push('listening dump: missing item "dict-3"');
    else if(gotTrack4.text!==expectedTrack4) problems.push('listening dump: dict-3 text mismatch\n    expected: '+JSON.stringify(expectedTrack4)+'\n    got     : '+JSON.stringify(gotTrack4.text));
  }
}

if (problems.length) {
  console.error('AUDIO-TEXTS: FAIL');
  problems.forEach(function(p){ console.error('  • ' + p); });
  process.exit(1);
}
console.log('AUDIO-TEXTS: PASS');
process.exit(0);
NODE
  AT_EXIT=$?
  rm -f "$AT_COURSE" "$AT_LISTEN"
  if [ "$AT_EXIT" -eq 0 ]; then
    echo "  ✓ audio-texts hook — dump parses, counts derived, known texts match"
  else
    echo "  ✗ audio-texts hook failed (see above)"
    FAILED=1
  fi
fi

# =============================================================================
# Gate 4 — audio-leak audit (v4/B5): minted/harvested audio must NEVER be tracked.
# The audio overlay (projects/*/audio/) and any raw .mp3/.wav/.webm are personal-
# use / ToS-gray and stay a LOCAL overlay. Don't trust .gitignore — test the rule.
echo "== Gate 4: audio-leak audit (no tracked audio) =="
# Capture `git ls-files` on its OWN so a git FAILURE (not a repo, git error) can't be
# mistaken for "no leaks": the old `git … | grep … || true` masked it — grep saw empty
# input, exited 1 (no match), and `|| true` turned that into a green pass (M20).
if TRACKED="$(git -C "$ROOT" ls-files)"; then
  LEAKS="$(printf '%s\n' "$TRACKED" | grep -Ei '\.(mp3|wav|webm)$|(^|/)projects/[^/]+/audio/' || true)"
  if [ -n "$LEAKS" ]; then
    echo "  ✗ tracked audio artifact(s) — must be gitignored, never committed:"
    printf '%s\n' "$LEAKS" | sed 's/^/      /'
    FAILED=1
  else
    echo "  ✓ no tracked .mp3/.wav/.webm and no projects/*/audio/ path"
  fi
else
  echo "  ✗ git ls-files failed — the audio-leak audit could not run (not treated as clean)"
  FAILED=1
fi

# =============================================================================
# Gate 5 — placement-test structure (all projects)
# =============================================================================
# STUDY.placementWeek buckets the placement q-list 3-per-week, so q.length MUST be exactly
# 3*weeks — otherwise round(w*q/weeks) buckets unevenly and the "W{n} ·" labels drift from the
# graded blocks, mis-placing a returning student. Lock that invariant + course-ordered labels
# for every project, and keep ja romaji-only (no kana/kanji in answers, no {a||b} tokens).
echo "== Gate 5: placement structure (pt/es/ja) =="
if ! command -v node >/dev/null 2>&1; then
  echo "  ✗ node not found (Gate 5 needs node)"
  FAILED=1
else
  node - "$ROOT" <<'NODE'
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var ROOT = process.argv[2];
var problems = [];
['pt', 'es', 'ja'].forEach(function (pid) {
  var f = path.join(ROOT, 'projects', pid, 'content', 'tests.js');
  if (!fs.existsSync(f)) { problems.push(pid + ': tests.js missing'); return; }
  var sb = { window: {} };
  vm.createContext(sb);
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), sb, { filename: f }); }
  catch (e) { problems.push(pid + ': tests.js did not parse: ' + e.message); return; }
  var T = (sb.window.STUDY_CONTENT || {}).tests;
  if (!T) { problems.push(pid + ': no STUDY_CONTENT.tests'); return; }
  var p = T.placement;
  if (!p) { console.log('  ' + pid + ': placement null (skipped)'); return; }
  var q = p.q || [], weeks = p.weeks | 0;
  if (q.length !== 3 * weeks) problems.push(pid + ': ' + q.length + ' placement q, expected 3*' + weeks + '=' + (3 * weeks));
  q.forEach(function (row, i) {
    var want = 'W' + (Math.floor(i / 3) + 1);           // 3 per week, in course order
    var m = /^(W\d+)\s*·/.exec(row[0] || '');
    if (!m) problems.push(pid + ' q' + i + ': missing "W{n} ·" label');
    else if (m[1] !== want) problems.push(pid + ' q' + i + ': label ' + m[1] + ', expected ' + want);
    if (!row[1] || !String(row[1]).trim()) problems.push(pid + ' q' + i + ': empty answer');
  });
  if (pid === 'ja') {
    var CJKKANA = /[぀-ヿ㐀-䶿一-鿿]/;   // hiragana/katakana + CJK
    q.forEach(function (row, i) {
      if (CJKKANA.test(row[1])) problems.push('ja q' + i + ': answer has kana/kanji, must be romaji: ' + row[1]);
      if (/[{}]/.test(row[0]) || /[{}]/.test(row[1])) problems.push('ja q' + i + ': {} variant token (ja is single-variant)');
    });
  }
  console.log('  ' + pid + ': ' + q.length + ' q / ' + weeks + ' weeks — 3/week, ordered labels' + (pid === 'ja' ? ', romaji-only' : ''));
});
if (problems.length) { console.error('PLACEMENT: FAIL'); problems.forEach(function (p) { console.error('  • ' + p); }); process.exit(1); }
console.log('PLACEMENT: PASS');
process.exit(0);
NODE
  PL_EXIT=$?
  if [ "$PL_EXIT" -eq 0 ]; then
    echo "  ✓ placement structure — 3-per-week buckets, ordered W-labels, ja romaji-only"
  else
    echo "  ✗ placement structure failed (see above)"
    FAILED=1
  fi
fi

# =============================================================================
# Gate 6 — content lint (no stray editing markers in learner-facing text)
# =============================================================================
# Walks every content string across all languages and fails on a stray editing
# marker (TODO/FIXME/…) that would be shown or read aloud. Runs its own adversarial
# self-test FIRST (guard the guard) so a broken linter can't pass by scanning nothing.
echo "== Gate 6: content lint =="
if ! command -v node >/dev/null 2>&1; then
  echo "  ✗ node not found (Gate 6 needs node as its lint tool)"
  FAILED=1
else
  if ! node "$HERE/lint-content.js" "$ROOT/projects" --self-test >/dev/null 2>&1; then
    echo "  ✗ content-lint self-test failed — the linter itself is broken"
    FAILED=1
  elif node "$HERE/lint-content.js" "$ROOT/projects"; then
    echo "  ✓ content lint — no editing markers in learner-facing text"
  else
    echo "  ✗ content lint found editing markers (see above)"
    FAILED=1
  fi
fi

# =============================================================================
echo "== Result =="
if [ "$FAILED" -eq 0 ]; then
  echo "ALL GREEN — self-test, 7-page boot, audio-texts hook, audio-leak audit, placement structure, and content lint all pass."
  exit 0
fi
echo "RED — see failures above." >&2
exit 1
