'use strict';
/* =============================================================================
 * Gate 6 — content lint  (offline, stdlib-only, deterministic)
 * =============================================================================
 * Scans every LEARNER-FACING string in the app content — course packs (a1/a2),
 * flashcards, grammar, journal, listening, tests and the manifest, across every
 * language under projects/ — for stray editing markers (TODO, FIXME, …) that
 * would otherwise be SHOWN on a card or READ ALOUD in the listening lab.
 *
 * Why this gate exists: a stray "TODO." once survived inside a Day-103 A2
 * listening dialogue. Gates 0–5 count and boot the content but never lint the
 * text itself, so it slipped all the way through. This closes that gap.
 *
 * How it stays honest: each language's content files are executed in their OWN
 * bare-window sandbox (the same `vm` idiom as Gate 3 and tests/deck-guard.sh),
 * and we walk the RESULTING DATA — not the source text. Code comments are gone
 * after parse, so a legitimate `// NOTE: …` in a source file is invisible here;
 * only real content strings are ever checked.
 *
 * Usage:
 *   node tests/lint-content.js <projectsDir>              # scan; exit 1 on any hit
 *   node tests/lint-content.js <projectsDir> --self-test  # prove the linter works, then scan
 *
 * Exit codes: 0 = clean · 1 = marker found / self-test failed · 2 = bad usage.
 * ============================================================================= */

var fs = require('fs');
var vm = require('vm');
var path = require('path');

/* Standalone ALL-CAPS editing markers that must never reach a learner. Kept
 * all-caps on purpose: Portuguese "Todo" / "Está" and any normal capitalised
 * word will NOT match — only the shouty editing form (TODO, FIXME, …) does. */
var MARKERS = ['TODO', 'FIXME', 'TBD', 'WIP', 'PLACEHOLDER', 'FILLME', 'REPLACEME', 'LOREM', 'XXX', 'HACK'];

/* A marker counts only as a WHOLE token — bounded by a non-letter (or string
 * edge) on both sides — so it can't fire inside a longer real word. */
var MARKER_RE = new RegExp('(?:^|[^A-Za-z])(' + MARKERS.join('|') + ')(?:[^A-Za-z]|$)');

/* Return the offending marker found in `s`, or null if the string is clean. */
function scanString(s) {
  var m = MARKER_RE.exec(String(s));
  return m ? m[1] : null;
}

/* Run every content file in one language dir inside a fresh sandbox and return
 * its window. Each language gets its own sandbox because STUDY_CONTENT.* and
 * COURSE_PACKS['a1'|'a2'] are keyed by TYPE, not language — sharing one sandbox
 * would let es overwrite pt. */
function loadLangWindow(dir) {
  var sandbox = { window: { STUDY_CONTENT: {}, COURSE_PACKS: {}, STUDY_MANIFESTS: {} } };
  vm.createContext(sandbox);

  var files = [];
  var manifest = path.join(dir, 'manifest.js');
  if (fs.existsSync(manifest)) files.push(manifest);

  var contentDir = path.join(dir, 'content');
  if (fs.existsSync(contentDir)) {
    fs.readdirSync(contentDir)
      .filter(function (f) { return /\.js$/.test(f); })
      .sort()                                   // deterministic order (course-a1 before course-a2, …)
      .forEach(function (f) { files.push(path.join(contentDir, f)); });
  }

  files.forEach(function (p) {
    vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: p });
  });
  return sandbox.window;
}

/* Recursively collect every string value with a breadcrumb path for the report. */
function collectStrings(node, trail, out) {
  if (node == null) return;
  if (typeof node === 'string') { out.push({ text: node, at: trail }); return; }
  if (Array.isArray(node)) {
    node.forEach(function (v, i) { collectStrings(v, trail + '[' + i + ']', out); });
    return;
  }
  if (typeof node === 'object') {
    Object.keys(node).forEach(function (k) { collectStrings(node[k], trail + '.' + k, out); });
  }
}

/* Scan one language dir; return an array of {marker, at, sample} hits. */
function scanLang(dir, langId) {
  var win = loadLangWindow(dir);
  var strings = [];
  collectStrings(win.COURSE_PACKS,    langId + ':COURSE_PACKS',    strings);
  collectStrings(win.STUDY_CONTENT,   langId + ':STUDY_CONTENT',   strings);
  collectStrings(win.STUDY_MANIFESTS, langId + ':STUDY_MANIFESTS', strings);

  var hits = [];
  strings.forEach(function (s) {
    var marker = scanString(s.text);
    if (marker) hits.push({ marker: marker, at: s.at, sample: s.text.slice(0, 120) });
  });
  return hits;
}

/* Adversarial self-test: prove the scanner FIRES on a planted marker AND stays
 * quiet on legitimate capitalised content — independent of the live files, so a
 * silently-broken scanner can't pass by scanning nothing. */
function selfTest() {
  if (scanString('— Bom dia. TODO. Até logo.') !== 'TODO') {
    console.error('CONTENT-LINT SELF-TEST: FAIL — scanner missed a planted TODO marker');
    process.exit(1);
  }
  if (scanString('Todo o mercado parou. Está tudo bem.') !== null) {
    console.error('CONTENT-LINT SELF-TEST: FAIL — scanner false-positived on legit content');
    process.exit(1);
  }
  console.log('CONTENT-LINT SELF-TEST: PASS — catches a planted marker, ignores legit capitalised words');
}

function main() {
  var projectsDir = process.argv[2];
  if (!projectsDir) {
    console.error('usage: node lint-content.js <projectsDir> [--self-test]');
    process.exit(2);
  }
  if (process.argv.indexOf('--self-test') !== -1) selfTest();

  var langs = fs.readdirSync(projectsDir).filter(function (d) {
    var base = path.join(projectsDir, d);
    return fs.existsSync(path.join(base, 'content')) || fs.existsSync(path.join(base, 'manifest.js'));
  }).sort();

  var allHits = [];
  langs.forEach(function (lang) {
    scanLang(path.join(projectsDir, lang), lang).forEach(function (h) { allHits.push(h); });
  });

  if (allHits.length) {
    console.error('CONTENT-LINT: FAIL — ' + allHits.length + ' editing marker(s) in learner-facing content:');
    allHits.forEach(function (h) {
      console.error('  ✗ [' + h.marker + '] at ' + h.at + '  «' + h.sample + '»');
    });
    process.exit(1);
  }
  console.log('CONTENT-LINT: PASS — no editing markers (' + langs.join('/') + ', all content strings scanned)');
}

main();
