// Writing journal: Spanish — 14 micro-prompts (one per course day) + weekly checking prompt.
// prompts[i] = [prompt, model answer] for day i+1; length defines the journal's day count.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.journal = {
  eyebrow: 'Companion to «Español en 14 Días» · the missing fourth skill',
  h1em: 'two lines a day',
  sub: 'One tiny writing task per course day, matched to that day\'s topic. Write your 2–3 lines (paper or notes app), peek at the model only afterwards, and once a week paste your collected lines to Claude with the checking prompt. Writing forces precision that speaking lets you fudge.',
  footer: '<b>The weekly ritual:</b> every day 7, gather the week\'s 6 entries and send them to Claude with the checking prompt. Keep the corrected versions — by day 14 you\'ll have a two-week diary written by you, in Spanish. That document IS your progress.',
  weekLen: 7,
  prompts: [
   // WEEK 1 — Primeros pasos
   ["Write the three time-of-day greetings in order, then the anytime one.","¡Buenos días! ¡Buenas tardes! ¡Buenas noches! ¡Hola!"],
   ["Introduce yourself in writing: name + where you are from.","¡Hola! Me llamo Mark. Soy de Londres, de Inglaterra."],
   ["Write a 3-line mini-dialogue: greeting → ¿qué tal? → answer.","— ¡Hola! ¿Qué tal?\n— Muy bien, gracias. ¿Y tú?\n— Regular…"],
   ["Write a two-line price scene: ask how much it costs, then answer in words.","— ¿Cuánto cuesta?\n— Son doce {euros||pesos}."],
   ["Write your age and the age of someone you know.","Tengo treinta años. Mi madre tiene cincuenta y ocho años."],
   ["Test day: write your full self-introduction — name, origin, age.","Me llamo Ana, soy de Inglaterra y tengo treinta años."],
   ["Copy your favourite sentence from this week's story — then change ONE word in it.","Soy de Inglaterra, de Londres. → Soy de Inglaterra, de Manchester."],
   // WEEK 2 — El kit de supervivencia
   ["Write today's day and tomorrow's day.","Hoy es martes. Mañana es miércoles."],
   ["Write your birthday as a full date.","Mi cumpleaños es el diez de mayo."],
   ["Write the two rescue phrases you'd need most in a fast conversation.","Más despacio, por favor. ¿Puede repetir?"],
   ["Write your dream café order (two items + please).","{Quería||Quisiera} un café con leche y una tarta, por favor."],
   ["Write a 2-line shop exchange: do you have X? / how much does it cost?","— ¿Tiene agua? — ¡Sí, claro!\n— ¿Cuánto cuesta? — Son dos {euros||pesos}."],
   ["Test day: write the café scene — order, ask for the total, thanks.","{Quería||Quisiera} un té y una tarta, por favor. ¿Cuánto es? Son cinco {euros||pesos}. ¡Gracias!"],
   ["Graduation: write 3 lines about your perfect Saturday using only weeks 1–2 words.","Hoy es sábado, mi día favorito. {Quería||Quisiera} un café con leche y una tarta, por favor. Mañana es domingo — ¡qué bien!"]
  ],
  check: 'You are my Spanish writing coach (Spanish of {Spain||Latin America}, A1, following the 14-day foundation course). Below are my journal entries for this week (day numbers included). For each: 1) correct it minimally, keeping MY sentence, not rewriting it; 2) explain each fix in a few words; 3) mark anything that was already perfect with a ✓. End with the ONE grammar pattern I should review, and one slightly upgraded (still A1) version of my best sentence.\n\nMY ENTRIES:\n[PASTE YOUR WEEK’S ENTRIES HERE]',
  weekTitles: ["Primeros pasos","El kit de supervivencia"]
};
