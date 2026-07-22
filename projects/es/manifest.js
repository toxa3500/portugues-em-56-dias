/* Spanish project manifest — schema documented in API.md §7.
   Cross-app facts for the 'es' project: variants, levels, storage keys, dashboard tiles.
   Real 56-day A1 foundation (replaces the old 3-day demo; fresh storage keys, old
   'es-course-demo' progress is intentionally abandoned). */
window.STUDY_MANIFESTS = window.STUDY_MANIFESTS || {};
window.STUDY_MANIFESTS['es'] = {
  id:'es', langName:'Spanish',   /* display name + flag live in projects/registry.js */

  /* variants — ORDER IS LOAD-BEARING: content token {a||b} resolves a=variants[0] (España), b=variants[1] (Latinoamérica) */
  variants:[
    { id:'es', label:'🇪🇸 España', short:'🇪🇸 ES', ttsLocale:'es-ES', promptName:'Peninsular',
      vnote:'Peninsular Spanish selected — texts use vale, quería, zumo, ordenador, coche, and euros…' },
    { id:'lat', label:'🌎 Latinoamérica', short:'🌎 LAT', ttsLocale:'es-MX', promptName:'Latin American',
      vnote:'Latin American Spanish (es-419) selected — texts use está bien, quisiera, jugo, computadora, carro, and pesos…' }
  ],
  defaultVariant:'es',
  variantLabel:'Which Spanish?',
  variantHint:'Pick one — the lessons, dialogues, and listening texts below adapt automatically (vale vs está bien, zumo vs jugo, ordenador vs computadora…). Defaulting to España until you choose.',
  ttsLang:'es',

  /* course levels — the book engine loads every level file and gates locked ones */
  levels:[
    { id:'a1', file:'content/course-a1.js', label:'A1 foundation · days 1–56' },
    { id:'a2', file:'content/course-a2.js', label:'A2 · days 57–112',
      gate:{ prev:'a1', overrideKey:'spanish-a2-unlocked', lockedLabel:'🔒 A2 · days 57–112',
             note:'A2 unlocks when all 56 A1 days are checked — keep painting the panel! Or <a href="#" data-unlock>unlock early</a> if you know what you\'re doing.' } }
  ],

  /* per-project localStorage names (per-level course progress keys live inside each course pack).
     variantFallback MUST equal the first level's storageKey: it's the course
     state where the student's ES/LAT choice lives, and the other apps inherit
     their initial variant from it (API.md §7). */
  keys:{
    activeLevel:      'es-active-level',
    /* v2: the deck was rebuilt 10 -> 375 cards with mid-array inserts (commit faef1ac),
       which shifts card identities under an index-keyed SRS store. Bumping the storageKey
       abandons any v1 state instead of mapping it onto the wrong cards (fix H5). Any future
       non-append rebuild MUST bump this again — the deck is append-only under a fixed key. */
    flashcards:       'es-flashcards-v2',
    journal:          'es-journal-v1',
    testScores:       'es-test-bank-scores',
    testVariant:      'es-test-bank-variant',
    listeningVariant: 'es-listening-lab-variant',
    variantFallback:  'es-study-plan-v1',
    dashCelebrated:   'es-dash-56'
  },

  /* engines: content file, inbox routing tag, dashboard tile (course files come from levels[]) */
  apps:{
    course:    { tag:'book',
                 tile:{icon:'📘', title:'The Course Book — A1 foundation pack', desc:'every lesson, exercise, test, and listening text of the 56 days — type-in checking, device audio, search'} },
    flashcards:{ file:'content/flashcards.js', tag:'flashcards',
                 tile:{icon:'🃏', title:'Flashcards', desc:'every course word with voice, hints, and real example dialogues — spaced repetition'} },
    journal:   { file:'content/journal.js', tag:'journal',
                 tile:{icon:'✏️', title:'Writing journal', desc:'one micro-prompt per day, written right in the app — bundle a week for Claude to check'} },
    listening: { file:'content/listening.js', tag:'listening',
                 tile:{icon:'🎧', title:'Listening lab', desc:'pronunciation drills, graded stories, and auto-checked dictations'} },
    grammar:   { file:'content/grammar.js', tag:'grammar',
                 tile:{icon:'📖', title:'Grammar compendium', desc:'every rule from the course on one printable page'} },
    tests:     { file:'content/tests.js', tag:'tests',
                 tile:{icon:'🧪', title:'Test bank', desc:'placement test, alternate weekly tests, and the final — tap ✓/✗ to score'} }
  },

  /* shared course-book furniture — every course pack falls back to these (a pack may override any) */
  courseDefaults:{
    milestoneWeek: '¡Semana {W} completa — tile painted! 🎉',
    audioVocab: 'Día {N}. Vocabulario.',
    audioPhrases: 'Frases del día.',
    podName: 'Episodio',
    progressTitle: 'Paint the panel',
    progressSub: '7 checked days = 1 painted tile. Progress saves automatically (separately from your other languages).',
    sectionSub: 'Tap a week, then tap a day to open its full lesson. Check the box when the day is done. Day 6 = test day, day 7 = story day (your big ElevenReader session).',
    footerHtml: '<strong>Rules of the panel:</strong> never miss two days in a row · the speaking task counts double · a repeated week is progress, a skipped week isn\'t · when stuck, ask Claude — that\'s what I\'m here for. ¡Buena suerte! 🇪🇸🌎',
    howHtml: '<div class="h"><b>1 · Learn (8 min)</b>Open today\'s card: read the mini-lesson, tap through the vocabulary (tap a row to reveal the translation — that\'s your flashcard drill).</div>'
      +'<div class="h"><b>2 · Do (7 min)</b>Answer the exercises out loud or on paper, then hit "Show answers" and score yourself. Day 6 of every week is a real test.</div>'
      +'<div class="h"><b>3 · Listen (5 min)</b>Copy the day\'s dialogue into ElevenReader (Spanish voice — match your variant), listen 2–3×, shadow it — then loop the Audio Lesson (vocab + key sentences) on any walk or commute.</div>'
      +'<div class="h"><b>4 · Speak (5 min)</b>Do the speaking task out loud. Any day, paste the Claude prompt into a chat with me for drills, corrections, or conversation.</div>',
    routineHtml: '<h3>🔁 Your ElevenReader listening routine (the smooth-study secret)</h3>'
      +'<p><b>Keep everything you paste in your ElevenReader library</b> — it becomes your personal graded audio archive. Then layer it: play <b>today\'s</b> texts at slow speed (0.8–0.9×), replay <b>yesterday\'s audio lesson</b> at normal speed during breakfast, and replay <b>one story from 3–4 days ago</b> slightly faster (1.1×). That\'s spaced repetition for your ears at zero extra study cost.</p>'
      +'<p><b>Rotate voices</b> — alternate between at least two Spanish voices (one male, one female), and keep them on your side of the Atlantic: a Madrid voice for España, a Mexico City or Bogotá voice for Latinoamérica. Each week ends with an <b>Episodio</b>: a 2–3 minute podcast at exactly your level, plus a dictation pack and a surprise scene. Loop the Episodio during chores all week — it deliberately previews one item from the next week so your ear meets it before your eyes do.</p>'
  },

  /* dashboard hero */
  dash:{
    title:'Español — Mission Control',
    eyebrow:'Español en 56 días · study hub',
    lede:'Your whole Spanish project at a glance: the tutor\'s log from Claude Code, the two-week foundation panel, flashcards, and the writing journal. It refreshes live — tick a day in the book in another tab and watch this page follow.'
  }
};
