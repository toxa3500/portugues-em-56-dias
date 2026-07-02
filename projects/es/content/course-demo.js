// DEMO PROJECT — sample Spanish course pack (3 days). Schema: API.md §7.
// Deliberately 1 week × 3 days: it proves the engine derives all week/day math from data.
window.COURSE_PACKS = window.COURSE_PACKS || {};
window.COURSE_PACKS['demo'] = {
  id: 'demo',
  level: 'Demo',
  htmlTitle: 'Español — 3-Day Demo Course',
  eyebrow: 'Demo course · 3 sample days · shows how any language plugs into the engine',
  h1: 'Español en 3 días — <em>a demo study pack</em>',
  lede: 'Three real beginner days of Spanish, wired into the same engine as the full Portuguese course: type-in exercises, device audio, Claude prompts, progress tiles. A full course would simply ship more weeks.',
  sectionHeading: 'The 3 demo days',
  searchPlaceholder: 'Search the demo — try: hola, café, números…',
  dayOffset: 0,
  weekOffset: 0,
  totalDays: 3,
  storageKey: 'es-course-demo',
  inboxApp: 'book',
  nextLevel: null,
  day1Note: 'Nothing yet — this is day 1 of the demo. Skip the recap warm-up and start with today\'s material.',
  historyPreamble: null,
  courseDesc: 'a 3-day Spanish demo course (total beginner, A1 sample)',
  strictClose: 'Keep it warm and brisk, and strictly within this demo material.',
  stage: 'A1 demo, end of week {W}',
  speakLevel: 'A1-level',
  milestoneHalf: 'Two of three demo days done! 🎉',
  milestoneFull: 'Demo complete — ¡enhorabuena! 🎓',
  milestoneWeek: '¡Semana {W} completa! 🎉',
  countComplete: 'Demo complete — ¡enhorabuena! 🎉',
  audioVocab: 'Día {N}. Vocabulario.',
  audioPhrases: 'Frases del día.',
  podName: 'Episodio',
  progressTitle: 'Paint the panel',
  progressSub: 'A checked day fills the week tile. Progress saves automatically (separately from Portuguese).',
  sectionSub: 'Tap the week, then tap a day to open its full lesson. Check the box when the day is done. Day 3 ends with a mini-test.',
  footerHtml: '<strong>Demo rules:</strong> this pack exists to prove the engine — a real Spanish course would ship 8 weeks in exactly this shape. ¡Buena suerte! 🇪🇸',
  howHtml: '<div class="h"><b>1 · Learn</b>Read the mini-lesson and tap through the vocabulary (tap a row to reveal the translation).</div>'
    +'<div class="h"><b>2 · Do</b>Type your answers into the exercises and check them; day 3 ends with a mini-test.</div>'
    +'<div class="h"><b>3 · Listen</b>Play the dialogue with the ▶ button or copy it into ElevenReader with a Spanish voice.</div>'
    +'<div class="h"><b>4 · Speak</b>Do the speaking task out loud, or paste the Claude prompt into a chat for a live drill.</div>',
  routineHtml: '<h3>🔁 The listening routine</h3>'
    +'<p>Same method as the Portuguese course: keep every text in your ElevenReader library, replay yesterday\'s audio at normal speed, today\'s at 0.8×, and rotate between at least two Spanish voices.</p>',
  weeks: [
  {title:'Primeros pasos', goal:'Greet people, introduce yourself, and survive a café — in Spanish.', days:[
    {t:'Day 1 — ¡Hola!', f:'Greetings and first sounds',
     les:['Spanish <b>ñ</b> = ny in canyon: ma<b>ñ</b>ana, espa<b>ñ</b>ol.','<b>ll</b> sounds like y: me <b>ll</b>amo → "me yamo".','Questions open with ¿ and exclamations with ¡ — they warn you the melody changes.'],
     voc:[['hola','hello'],['buenos días','good morning'],['buenas tardes','good afternoon'],['buenas noches','good evening / night'],['gracias','thank you'],['por favor','please'],['sí / no','yes / no'],['adiós','goodbye']],
     ex:[['Say hello + good morning →','¡Hola! ¡Buenos días!'],['Thank someone politely →','Gracias'],['Say goodbye →','Adiós']],
     lis:'— ¡Hola! ¡Buenos días!\n— ¡Buenos días! ¿Un café?\n— Sí, por favor. ¡Gracias!\n— De nada. ¡Adiós!',
     spk:'Say all four greetings out loud, one for each time of day. Then shadow the dialogue line by line.'},
    {t:'Day 2 — Me llamo…', f:'Introducing yourself',
     les:['<b>Me llamo…</b> = my name is…; <b>¿Cómo te llamas?</b> = what\'s your name?','<b>Soy de…</b> = I am from… (city or country).','<b>Mucho gusto</b> = nice to meet you.'],
     voc:[['me llamo…','my name is…'],['¿cómo te llamas?','what is your name?'],['soy de…','I am from…'],['Polonia','Poland'],['mucho gusto','nice to meet you'],['¿y tú?','and you?']],
     ex:[['Introduce yourself: name + city →','Me llamo Ana. Soy de Varsovia'],['Ask someone\'s name →','¿Cómo te llamas?'],['Nice to meet you →','Mucho gusto']],
     lis:'— ¡Hola! Me llamo Marta. ¿Y tú?\n— Me llamo Piotr. Soy de Polonia.\n— ¡Mucho gusto, Piotr!\n— Mucho gusto, Marta.',
     spk:'Introduce yourself out loud three times: name, city, country. Vary the order each time.'},
    {t:'Day 3 — Números y el café', f:'Numbers 1–10 and ordering',
     les:['Numbers 1–10: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.','<b>Quería…</b> = I would like… (polite ordering).','<b>¿Cuánto cuesta?</b> = how much is it? Answer: <b>Son … euros.</b>'],
     voc:[['uno, dos, tres','one, two, three'],['cuatro, cinco, seis','four, five, six'],['siete, ocho, nueve, diez','seven, eight, nine, ten'],['un café','a coffee'],['quería…','I would like…'],['¿cuánto cuesta?','how much is it?']],
     ex:[['Order a coffee politely →','Quería un café, por favor'],['Ask the price →','¿Cuánto cuesta?'],['Count 1-2-3 in Spanish →','uno, dos, tres']],
     test:[['Good evening →','buenas noches'],['My name is Eva →','Me llamo Eva'],['I would like two coffees →','Quería dos cafés, por favor']],
     lis:'— ¡Buenos días! Quería un café, por favor.\n— ¿Uno o dos?\n— Dos, por favor. ¿Cuánto cuesta?\n— Son tres euros.\n— Gracias. ¡Adiós!',
     spk:'Order at an imaginary café out loud: greet, order two things, ask the price, say thanks and goodbye.'}
  ]}
  ],
  extras: [
  {pod:'¡Hola! Este es el episodio uno. Me llamo Sofía. Soy de Madrid. Me gusta el café — ¡un café, dos cafés, tres cafés! Por la mañana: ¡buenos días! Por la tarde: ¡buenas tardes! Por la noche: ¡buenas noches! ¿Y tú? ¿Cómo te llamas? Mucho gusto. Hasta el próximo episodio. ¡Adiós!',
   dict:['Quería un café, por favor.','Son cinco euros.','Me llamo Carmen y soy de Sevilla.'],
   scen:{title:'En el café', setup:'You walk into a café in Madrid. The waiter greets you; you have to greet back, order for two people, and ask the price.', role:'the waiter',
     dlg:'— ¡Buenos días! ¿Qué quería?\n— ¡Buenos días! Quería dos cafés, por favor.\n— ¿Algo más?\n— No, gracias. ¿Cuánto cuesta?\n— Son cuatro euros.\n— Gracias. ¡Adiós!\n— ¡Adiós!'}}
  ]
};
