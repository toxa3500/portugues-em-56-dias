// DEMO PROJECT — sample Spanish content proving the multi-language engine.
// Replace with a real course to actually study. Schema: API.md §7.
// Single variant on purpose: it exercises the engines' no-variant-pills path.
window.STUDY_MANIFESTS = window.STUDY_MANIFESTS || {};
window.STUDY_MANIFESTS['es'] = {
  id:'es', langName:'Spanish',   /* display name + flag live in projects/registry.js */

  variants:[
    { id:'es', label:'🇪🇸 Español', short:'🇪🇸 ES', ttsLocale:'es-ES', promptName:'European',
      vnote:'' }
  ],
  defaultVariant:'es',
  variantLabel:'Variant',
  variantHint:'',
  ttsLang:'es',

  levels:[
    { id:'demo', file:'content/course-demo.js', label:'Demo · 3 days' }
  ],

  /* variantFallback = first level's storageKey (same invariant as pt, API.md §7) */
  keys:{
    activeLevel:      'es-active-level',
    flashcards:       'es-flashcards-v1',
    journal:          'es-journal-v1',
    testScores:       'es-test-bank-scores',
    testVariant:      'es-test-bank-variant',
    listeningVariant: 'es-listening-lab-variant',
    variantFallback:  'es-course-demo',
    dashCelebrated:   'es-dash-complete'
  },

  apps:{
    course:    { tag:'book',
                 tile:{icon:'📘', title:'The Course Book — demo pack', desc:'three sample Spanish days with exercises, audio, and tests'} },
    flashcards:{ file:'content/flashcards.js', tag:'flashcards',
                 tile:{icon:'🃏', title:'Flashcards', desc:'ten sample Spanish cards — voice, hints, examples'} },
    journal:   { file:'content/journal.js', tag:'journal',
                 tile:{icon:'✏️', title:'Writing journal', desc:'one micro-prompt per demo day'} },
    listening: { file:'content/listening.js', tag:'listening',
                 tile:{icon:'🎧', title:'Listening lab', desc:'a pronunciation drill, two stories, and a checkable dictation'} },
    grammar:   { file:'content/grammar.js', tag:'grammar',
                 tile:{icon:'📖', title:'Grammar compendium', desc:'two sample sections, printable'} },
    tests:     { file:'content/tests.js', tag:'tests',
                 tile:{icon:'🧪', title:'Test bank', desc:'one sample weekly test — tap ✓/✗ to score'} }
  },

  dash:{
    title:'Español — Mission Control (demo)',
    eyebrow:'Español · demo project',
    lede:'A tiny Spanish sample proving the whole suite swaps language per project: three course days, ten flashcards, a dictation, a test. Switch back to Português any time — each project keeps its own saved progress.'
  }
};
