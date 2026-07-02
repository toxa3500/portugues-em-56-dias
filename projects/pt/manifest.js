/* Portuguese project manifest — schema documented in API.md §7.
   Cross-app facts for the 'pt' project: variants, levels, storage keys, dashboard tiles.
   pt keeps its original (v2.x) 'portuguese-*' storage key names so existing progress is untouched. */
window.STUDY_MANIFESTS = window.STUDY_MANIFESTS || {};
window.STUDY_MANIFESTS['pt'] = {
  id:'pt', name:'Português', flag:'🇵🇹', langName:'Portuguese',

  /* variants — ORDER IS LOAD-BEARING: content token {a||b} resolves a=variants[0], b=variants[1] */
  variants:[
    { id:'br', label:'🇧🇷 Brazilian', short:'🇧🇷 BR', ttsLocale:'pt-BR', promptName:'Brazilian',
      vnote:'Brazilian Portuguese selected — texts use eu me chamo, ônibus, café da manhã, entendo…' },
    { id:'eu', label:'🇵🇹 European', short:'🇵🇹 EU', ttsLocale:'pt-PT', promptName:'European',
      vnote:'European Portuguese selected — texts use chamo-me, autocarro, pequeno-almoço, percebo…' }
  ],
  defaultVariant:'br',
  variantLabel:'Which Portuguese?',
  variantHint:'Pick one — the lessons, dialogues, and listening texts below adapt automatically (word choice and forms differ slightly). Defaulting to Brazilian until you choose.',
  ttsLang:'pt',

  /* course levels — the book engine loads every level file and gates locked ones */
  levels:[
    { id:'a1', file:'content/course-a1.js', label:'A1 · days 1–56' },
    { id:'a2', file:'content/course-a2.js', label:'A2 · days 57–112',
      gate:{ prev:'a1', overrideKey:'portuguese-a2-unlocked', lockedLabel:'🔒 A2 · days 57–112',
             note:'A2 unlocks when all 56 A1 days are checked — keep painting the panel! Or <a href="#" data-unlock>unlock early</a> if you know what you\'re doing.' } }
  ],

  /* per-project localStorage names (per-level course progress keys live inside each course pack) */
  keys:{
    activeLevel:      'portuguese-active-level',
    flashcards:       'portuguese-flashcards-v1',
    journal:          'portuguese-writing-journal-v1',
    testScores:       'portuguese-test-bank-scores',
    testVariant:      'portuguese-test-bank-variant',
    listeningVariant: 'portuguese-listening-lab-variant',
    variantFallback:  'portuguese-study-plan-v3',
    dashCelebrated:   'portuguese-dash-56'
  },

  /* engines: content file, inbox routing tag, dashboard tile (course files come from levels[]) */
  apps:{
    course:    { tag:'book',
                 tile:{icon:'📘', title:'The Course Book — A1 + A2 study packs', desc:'every lesson, exercise, test, and listening text — type-in checking, device audio, search'} },
    flashcards:{ file:'content/flashcards.js', tag:'flashcards',
                 tile:{icon:'🃏', title:'Flashcards', desc:'all 245 course words with voice, hints, and real example dialogues — spaced repetition'} },
    journal:   { file:'content/journal.js', tag:'journal',
                 tile:{icon:'✏️', title:'Writing journal', desc:'one micro-prompt per day, written right in the app — bundle a week for Claude to check'} },
    listening: { file:'content/listening.js', tag:'listening',
                 tile:{icon:'🎧', title:'Listening lab', desc:'pronunciation drills, graded stories, and auto-checked dictations'} },
    grammar:   { file:'content/grammar.js', tag:'grammar',
                 tile:{icon:'📖', title:'Grammar compendium', desc:'every rule from the course on one printable page'} },
    tests:     { file:'content/tests.js', tag:'tests',
                 tile:{icon:'🧪', title:'Test bank', desc:'placement test, alternate weekly tests, and the final — tap ✓/✗ to score'} }
  },

  /* dashboard hero */
  dash:{
    title:'Português — Mission Control',
    eyebrow:'Português em 56 dias · study hub',
    lede:'Your whole Portuguese project at a glance: the tutor\'s log from Claude Code, the book panel, flashcards, and the writing journal. It refreshes live — tick a day in the book in another tab and watch this page follow.'
  }
};
