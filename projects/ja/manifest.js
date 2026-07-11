// Japanese project manifest — schema documented in API.md §7.
// Cross-app facts for the 'ja' project: single variant (polite desu/masu style),
// one 56-day foundation level, storage keys all prefixed ja-.
// WRITING CONVENTION (critical, applies to ALL ja content): Japanese is shown in
// kana (hiragana/katakana, no kanji) always paired with romaji + English, but
// every exercise/test/dictation ANSWER is ROMAJI ONLY so the Latin type-in
// checker works. Single variant on purpose — no {a||b} tokens anywhere.
window.STUDY_MANIFESTS = window.STUDY_MANIFESTS || {};
window.STUDY_MANIFESTS['ja'] = {
  id:'ja', langName:'Japanese',   /* display name + flag live in projects/registry.js */

  /* variants — single variant: the polite です/ます register, Tokyo standard.
     ORDER IS LOAD-BEARING in general, but with one variant the pill row auto-hides. */
  variants:[
    { id:'polite', label:'🇯🇵 Polite (です・ます)', short:'🇯🇵 JA', ttsLocale:'ja-JP', promptName:'polite (desu/masu)',
      vnote:'' }
  ],
  defaultVariant:'polite',
  variantLabel:'Variant',
  variantHint:'',
  ttsLang:'ja',

  /* course levels — the 56-day foundation + its A2 sequel (gated behind A1) */
  levels:[
    { id:'a1', file:'content/course-a1.js', label:'Foundation · days 1–56' },
    { id:'a2', file:'content/course-a2.js', label:'A2 · days 57–112',
      gate:{ prev:'a1', overrideKey:'japanese-a2-unlocked', lockedLabel:'🔒 A2 · days 57–112' } }
  ],

  /* per-project localStorage names.
     variantFallback MUST equal the first level's storageKey (API.md §7) —
     the course pack in content/course-a1.js declares storageKey:'ja-study-plan'. */
  keys:{
    activeLevel:      'ja-active-level',
    flashcards:       'ja-flashcards-v1',
    journal:          'ja-journal-v1',
    testScores:       'ja-test-bank-scores',
    testVariant:      'ja-test-bank-variant',
    listeningVariant: 'ja-listening-lab-variant',
    variantFallback:  'ja-study-plan',
    dashCelebrated:   'ja-dash-56'
  },

  /* engines: content file, inbox routing tag, dashboard tile (course files come from levels[]) */
  apps:{
    course:    { tag:'book',
                 tile:{icon:'📘', title:'The Course Book — 56-day foundation', desc:'every lesson, exercise, test, and listening text — kana with romaji, type-in checking (romaji answers), device audio'} },
    flashcards:{ file:'content/flashcards.js', tag:'flashcards',
                 tile:{icon:'🃏', title:'Flashcards', desc:'every course word in kana + romaji with voice, hints, and real example lines — spaced repetition'} },
    journal:   { file:'content/journal.js', tag:'journal',
                 tile:{icon:'✏️', title:'Writing journal', desc:'one micro-prompt per day, written in romaji right in the app — bundle a week for Claude to check'} },
    listening: { file:'content/listening.js', tag:'listening',
                 tile:{icon:'🎧', title:'Listening lab', desc:'pronunciation drills (mora rhythm, long vowels), graded kana stories, and auto-checked number dictations'} },
    grammar:   { file:'content/grammar.js', tag:'grammar',
                 tile:{icon:'📖', title:'Grammar compendium', desc:'every particle and pattern from the course on one printable page'} },
    tests:     { file:'content/tests.js', tag:'tests',
                 tile:{icon:'🧪', title:'Test bank', desc:'placement test + fresh B-versions of both weekly tests — answers in romaji, tap ✓/✗ to score'} }
  },

  /* shared course-book furniture — the course pack falls back to these (a pack may override any) */
  courseDefaults:{
    milestoneWeek: 'Week {W} complete — yoku dekimashita! 🎉',
    audioVocab: 'レッスン{N}。きょうの たんご。',
    audioPhrases: 'きょうの フレーズ。',
    podName: 'エピソード',
    progressTitle: 'Light the lanterns',
    progressSub: '7 checked days = 1 glowing chōchin lantern. Progress saves automatically.',
    sectionSub: 'Tap a week, then tap a day to open its full lesson. Check the box when the day is done. Day 6 of each week = test day, day 7 = story day (your big ElevenReader session). Type exercise answers in ROMAJI (Latin letters).',
    footerHtml: '<strong>Rules of the lanterns:</strong> never miss two days in a row · the speaking task counts double · a repeated week is progress, a skipped week isn\'t · answers are typed in romaji, but always READ the kana first — your eyes are learning too · when stuck, ask Claude. がんばって — ganbatte! 🇯🇵',
    howHtml: '<div class="h"><b>1 · Learn (8 min)</b>Open today\'s card: read the mini-lesson, tap through the vocabulary (tap a row to reveal the meaning). Read the kana out loud, lean on the romaji only when you must.</div>'
      +'<div class="h"><b>2 · Do (7 min)</b>Answer the exercises — type your answers in ROMAJI (Latin letters, e.g. "konnichiwa"). Day 6 of every week is a real test.</div>'
      +'<div class="h"><b>3 · Listen (5 min)</b>Copy the day\'s kana dialogue into ElevenReader (Japanese voice), listen 2–3×, shadow it — then loop the Audio Lesson (vocab + key sentences) on any walk or commute.</div>'
      +'<div class="h"><b>4 · Speak (5 min)</b>Do the speaking task out loud. Any day, paste the Claude prompt into a chat with me for drills, corrections, or conversation.</div>',
    routineHtml: '<h3>🔁 Your ElevenReader listening routine (the smooth-study secret)</h3>'
      +'<p><b>Keep everything you paste in your ElevenReader library</b> — it becomes your personal graded audio archive. Layer it: play <b>today\'s</b> texts slow (0.8–0.9×), replay <b>yesterday\'s audio lesson</b> at normal speed during breakfast, and replay <b>one story from 3–4 days ago</b> slightly faster (1.1×). Japanese rhythm is built on equal-length beats (morae) — slow listening is where your ear learns to count them.</p>'
      +'<p><b>Rotate voices</b> — alternate between at least two Japanese voices (one male, one female) so you don\'t get fluent in only one speaker. Each week ends with an <b>エピソード</b>: a ~2-minute podcast at exactly your level, plus a dictation pack and a surprise scene. Loop the episode during chores all week — it deliberately previews one item from the next week so your ear meets it before your eyes do.</p>'
  },

  /* dashboard hero */
  dash:{
    title:'Nihongo — Mission Control',
    eyebrow:'にほんご · 56-day foundation · study hub',
    lede:'Your whole Japanese project at a glance: the tutor\'s log from Claude Code, the lantern panel, flashcards, and the writing journal. Eight weeks from zero to a full A1 foundation — greetings, self-intro, existence, daily life, the past tense, adjectives, plans, and getting around a Japanese town.'
  }
};
