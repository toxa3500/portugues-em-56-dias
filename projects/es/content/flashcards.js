// DEMO PROJECT — sample Spanish flashcard deck (10 cards).
// ORDER IS LOAD-BEARING per project: saved SRS state is keyed by array index (API.md §6/§8).
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.flashcards = {
  eyebrow: 'Demo deck · the 10 sample Spanish words',
  h1em: 'spaced repetition',
  sub: 'Same trainer as the Portuguese deck — tap to flip, grade yourself, cards climb and fall between boxes. This demo deck has ten cards from the three sample days.',
  cards: [
    {"w":1,"d":1,"pt":"hola","en":"hello","img":"👋","ex":{"t":"¡Hola! ¡Buenos días!","d":1}},
    {"w":1,"d":1,"pt":"buenos días","en":"good morning","img":"🌅","ex":{"t":"¡Hola! ¡Buenos días!","d":1}},
    {"w":1,"d":1,"pt":"gracias","en":"thank you","img":"🙏","ex":{"t":"Sí, por favor. ¡Gracias!","d":1}},
    {"w":1,"d":1,"pt":"por favor","en":"please","img":"🤲","ex":{"t":"Sí, por favor.","d":1}},
    {"w":1,"d":1,"pt":"adiós","en":"goodbye","ex":{"t":"De nada. ¡Adiós!","d":1}},
    {"w":1,"d":2,"pt":"me llamo…","en":"my name is…","img":"📛","ex":{"t":"Me llamo Marta. ¿Y tú?","d":2}},
    {"w":1,"d":2,"pt":"soy de…","en":"I am from…","img":"🌍","ex":{"t":"Soy de Inglaterra.","d":2}},
    {"w":1,"d":2,"pt":"mucho gusto","en":"nice to meet you","img":"🤝","ex":{"t":"¡Mucho gusto, Peter!","d":2}},
    {"w":1,"d":3,"pt":"quería un café","en":"I would like a coffee","img":"☕","ex":{"t":"Quería un café, por favor.","d":3}},
    {"w":1,"d":3,"pt":"¿cuánto cuesta?","en":"how much is it?","img":"💰","ex":{"t":"¿Cuánto cuesta? — Son tres euros.","d":3}}
  ]
};
