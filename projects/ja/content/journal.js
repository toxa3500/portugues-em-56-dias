// Writing journal: Japanese — 14 micro-prompts (one per course day) + weekly checking prompt.
// prompts[i] = [prompt, model answer] for day i+1; length defines the journal's day count.
// WRITING CONVENTION (iron rule): the student WRITES their entries in ROMAJI
// (Hepburn without macrons, long vowels kana-faithful: arigatou, kyuu, koohii,
// keeki; particles as pronounced: wa / o / e). Model answers are DISPLAYED the
// course way — kana first, romaji in parentheses, never kanji — and use ONLY
// vocabulary/grammar from days <= that prompt's day (source: projects/ja/syllabus.md).
// Single variant — no {a||b} tokens anywhere.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.journal = {
  eyebrow: 'Companion to «Nihongo Foundation» · the missing fourth skill',
  h1em: 'two lines a day',
  sub: 'One tiny writing task per course day, matched to that day\'s topic. Type your 2–3 lines in romaji (long vowels count: arigatou, koohii!), peek at the model only afterwards, and once a week send your collected lines to Claude with the checking prompt. Writing forces precision that speaking lets you fudge — especially the particles.',
  footer: '<b>The weekly ritual:</b> every day 7, gather the week\'s entries and send them to Claude with the checking prompt. Keep the corrected versions — by day 14 you\'ll have a two-week diary written by you, in Japanese. That document IS your progress.',
  weekLen: 7,
  prompts: [
   // WEEK 1 — First sounds, first bows
   ["Write the greetings for morning, midday, and evening — then the one for bedtime.","おはようございます。 (ohayou gozaimasu)\nこんにちは。 (konnichiwa)\nこんばんは。 (konbanwa)\nおやすみなさい。 (oyasuminasai)"],
   ["Write your full self-introduction: nice to meet you → name → nationality → the polite closer.","はじめまして。わたしは マーク です。ポーランドじん です。どうぞよろしくおねがいします。 (hajimemashite. watashi wa maaku desu. poorando-jin desu. douzo yoroshiku onegaishimasu)"],
   ["Write a 4-line mini-dialogue: greeting → how are you? → answer with thanks → see you tomorrow.","— こんにちは。おげんきですか。 (konnichiwa. ogenki desu ka)\n— はい、げんきです。ありがとうございます。 (hai, genki desu. arigatou gozaimasu)\n— じゃ、また あした。 (ja, mata ashita)\n— さようなら。 (sayounara)"],
   ["Write out, in words, three numbers you saw today (a price, a floor, a bus — anything 0–99).","なな。にじゅうご。きゅうじゅうきゅう。 (nana. nijuugo. kyuujuukyuu — 7, 25, 99)"],
   ["Write a 2-line desk scene: ask \"what is this?\" → answer with a real object near you (watch the kore→sore flip!).","— これは なん ですか。 (kore wa nan desu ka)\n— それは ペン です。 (sore wa pen desu)"],
   ["Test day: write your three-sentence self-introduction from memory — greeting, name + nationality, polite closer.","こんにちは。わたしは マーク です。ポーランドじん です。どうぞよろしくおねがいします。 (konnichiwa. watashi wa maaku desu. poorando-jin desu. douzo yoroshiku onegaishimasu)"],
   ["Copy your favourite sentence from this week's story — then change ONE word in it.","これは おちゃ です。 → これは みず です。 (kore wa ocha desu → kore wa mizu desu)"],
   // WEEK 2 — Particles, verbs & the yen
   ["Write: \"I am not a teacher\", then ask WHO is — and answer with a name (mind は vs が!).","わたしは せんせい じゃありません。 (watashi wa sensei ja arimasen)\nだれが せんせい ですか。 (dare ga sensei desu ka)\nたなかさんが せんせい です。 (tanaka-san ga sensei desu)"],
   ["Write two things you really do every day (verb LAST!) and one thing you don't (〜ません).","にほんごを べんきょうします。 (nihongo o benkyou shimasu)\nおちゃを のみます。 (ocha o nomimasu)\nごはんは たべません。 (gohan wa tabemasen)"],
   ["Write two true likes and one dislike (remember: が for the liked thing).","コーヒーが すきです。 (koohii ga suki desu)\nすしが とても すきです。 (sushi ga totemo suki desu)\nラーメンは すきじゃありません。 (raamen wa suki ja arimasen)"],
   ["Write your dream café order: two items joined with と + please, ask the price, then invent a friendly round answer in yen.","コーヒーと ケーキを ください。 (koohii to keeki o kudasai)\nいくらですか。 (ikura desu ka)\n— ごひゃくえん です。 (gohyaku en desu)"],
   ["Write a 3-line shop exchange: do you have X? → the price → your reaction (たかい/やすい + ね) and the buy.","— かばんは ありますか。 (kaban wa arimasu ka)\n— はい、あります。にせんえん です。 (hai, arimasu. nisen en desu)\n— やすいですね！ これを ください。 (yasui desu ne! kore o kudasai)"],
   ["Test day: write the whole café scene from memory — order with と, price question, the answer in yen, thanks.","コーヒーと ケーキを ください。いくらですか。 (koohii to keeki o kudasai. ikura desu ka)\n— ごひゃくえん です。 (gohyaku en desu)\n— ありがとうございます！ (arigatou gozaimasu)"],
   ["Graduation: write YOUR Tokyo morning in 3–4 lines — who you are, what you study, what you like, and your breakfast order.","わたしは マーク です。にほんごを べんきょうします。 (watashi wa maaku desu. nihongo o benkyou shimasu)\nコーヒーが とても すきです。 (koohii ga totemo suki desu)\nコーヒーと パンを ください。いくらですか。 (koohii to pan o kudasai. ikura desu ka)"]
  ],
  check: 'You are my Japanese writing coach (polite です・ます style, absolute beginner, following the 14-day Nihongo foundation course — kana + romaji only, no kanji). I write my entries in romaji (Hepburn without macrons, long vowels spelled out: arigatou, koohii; particles as pronounced: wa, o). Below are my journal entries for this week (day numbers included). For each: 1) correct it minimally, keeping MY sentence, not rewriting it; 2) explain each fix in a few words; 3) mark anything that was already perfect with a ✓. Watch especially the particles (wa/ga/o/to/ka/ne), verb-last word order, and long vowels in my romaji. End with the ONE grammar pattern I should review, and one slightly upgraded (still absolute-beginner) version of my best sentence, in kana + romaji.\n\nMY ENTRIES:\n[PASTE YOUR WEEK’S ENTRIES HERE]',
  weekTitles: ["First sounds, first bows","Particles, verbs & the yen"]
};
