// DEMO PROJECT — sample Spanish journal (one prompt per demo day).
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.journal = {
  eyebrow: 'Demo journal · one line per demo day',
  h1em: 'two lines a day',
  sub: 'Same journal as the Portuguese course: one micro-prompt per course day, written right here, bundled weekly for Claude to check.',
  footer: '<b>The ritual:</b> when the demo days are written, send them to Claude with the checking prompt. A real Spanish course would grow this into a diary written by you, in Spanish.',
  weekLen: 7,
  prompts: [
    ["Write the four Spanish greetings, in time order.","¡Buenos días! ¡Buenas tardes! ¡Buenas noches! ¡Hola — a cualquier hora!"],
    ["Introduce yourself in writing: name + where you are from.","Me llamo Mark. Soy de Londres, de Inglaterra."],
    ["Write a café order for two things and ask the price.","Quería un café y un té, por favor. ¿Cuánto cuesta?"]
  ],
  check: 'You are my Spanish writing coach (A1, following a short demo course: greetings, introductions, numbers 1–10, café ordering). Below are my journal entries (day numbers included). For each: 1) correct it minimally, keeping MY sentence; 2) explain each fix in a few words; 3) mark anything already perfect with a ✓. End with the ONE pattern I should review.\n\nMY ENTRIES:\n[PASTE YOUR WEEK’S ENTRIES HERE]',
  weekTitles: ["Primeros pasos"]
};
