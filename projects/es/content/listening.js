// DEMO PROJECT — sample Spanish listening lab: one drill, two stories,
// one digit-checkable dictation, one travel section.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.listening = {
  eyebrow: 'Demo listening lab · paste into ElevenReader with a Spanish voice',
  h1em: 'drills, stories & a dictation',
  sub: 'Same lab as the Portuguese course: play with the device voice or copy into ElevenReader. Slow speed first, then shadow.',
  footer: '<b>Pro move:</b> keep each drill as a separate item in your ElevenReader library, named by section ("ñ and ll", "Track 1 — numbers"). One drill + one story + a course text = a perfect 10-minute ears session.',
  dictPerfect: '¡perfecto! 🎉',
  travelIntro: 'Frases de viaje',
  sections: {
    pron:    { h:'1 · Pronunciation lab', sub:'One sample drill: the two sounds English speakers miss first.' },
    stories: { h:'2 · Story library', sub:'Two micro-stories using only the demo material.' },
    dict:    { h:'3 · Numbers dictation', sub:'Listen WITHOUT reading, type the digits, check yourself.' },
    travel:  { h:'4 · Travel phrasebook', sub:'A sample survival section — each phrase read twice in the listening version.' }
  },
  pron: [
    {h:"ñ and ll — the two new sounds", why:"ñ = ny in canyon; ll = y in yes. Get these and 'me llamo' stops sounding English.",
     t:"mañana … mañana. español … español.\nme llamo … me llamo. ella … ella.\nEl señor español se llama Íñigo. El señor español se llama Íñigo."}
  ],
  stories: [
    {w:1,h:"En el café", t:"¡Buenos días! Un café, por favor. ¿Uno? No — ¡dos! Dos cafés. ¿Cuánto cuesta? Son tres euros. Gracias. ¡Hasta mañana!"},
    {w:1,h:"Mucho gusto", t:"— ¡Hola! Me llamo Sara. ¿Y tú?\n— Me llamo Tomás. Soy de Inglaterra.\n— ¡Mucho gusto, Tomás! ¿Un café?\n— Sí, por favor. ¡Gracias!"}
  ],
  dict: [
    {h:"Track 1 — numbers & prices", t:"Tres euros. … Siete euros. … Dos cafés. … Diez euros. … Cinco, seis, siete. … Un euro.",
     k:"1. 3 €  2. 7 €  3. 2 coffees  4. 10 €  5. 5, 6, 7  6. 1 €"}
  ],
  travel: [
    {h:"☕ Café survival", rows:[
      ["Quería un café, por favor.","I'd like a coffee, please"],
      ["¿Cuánto cuesta?","how much is it?"],
      ["La cuenta, por favor.","the bill, please"],
      ["¿Tiene té?","do you have tea?"],
      ["¡Gracias! ¡Adiós!","thanks! bye!"]]}
  ]
};
