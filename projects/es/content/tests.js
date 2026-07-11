// Test bank content: Spanish — placement test, 2 alternate weekly tests (B-versions), no final.
// The in-course tests (days 6 and 13) live in content/course-a1.js; every question here is NEW.
// placement/final may be null — the engine skips those blocks. Score ids stay place/t{w}/final.
// Variant tokens: {España form||Latinoamérica form} — resolved by the engine per the student's variant.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.tests = {
  eyebrow: 'Companion to «Español en 56 Días» · all questions are NEW (not from the course)',
  h1em: 'placement + a second set of everything',
  sub: 'Coming back after a break? Take the placement test and land on the right re-entry day. Want to re-test a week without seeing questions you\'ve memorized? Both weekly tests here are fresh B-versions. Answer everything on paper first, then reveal.',
  placement:
{h:"Placement test — where should I start?", why:"6 questions, 3 per week, in course order. Do them ALL on paper, then reveal. Find the FIRST week-block where you got fewer than 2 of 3 right — start (or restart) at that week, day 1. Everything before it is yours.",
   q:[
    ["W1 · Say hello + good morning →","¡Hola! ¡Buenos días!"],
    ["W1 · I am from London →","Soy de Londres"],
    ["W1 · I am 25 years old →","Tengo veinticinco años"],
    ["W2 · Thursday →","jueves"],
    ["W2 · Ask a stranger to repeat →","¿Puede repetir?"],
    ["W2 · I'd like a coffee with milk and the bill, please →","{Quería||Quisiera} un café con leche y la cuenta, por favor"]
   ],
   score:"<b>Reading your result:</b> fewer than 2 right in the W1 block = true beginner — perfect, start at day 1. W1 solid but W2 shaky = jump straight to day 8. Both blocks ≥2? You've outgrown the foundation — do day 14's story as a victory lap, then ask your tutor what comes next."}
  ,
  tests: [
   {w:1,q:[
    ["Good evening →","buenas noches"],
    ["Ask: what's your name? →","¿Cómo te llamas?"],
    ["I am from Spain →","Soy de España"],
    ["You are a man meeting someone. Say: nice to meet you →","Encantado / Mucho gusto"],
    ["So-so →","regular"],
    ["Agree: OK! →","{vale||está bien}"],
    ["It's 19 {euros||pesos} →","Son diecinueve {euros||pesos}"],
    ["47 →","cuarenta y siete"],
    ["Ask: how old are you? →","¿Cuántos años tienes?"],
    ["See you later →","hasta luego"]
   ]},
   {w:2,q:[
    ["Friday →","viernes"],
    ["Tomorrow is Sunday →","Mañana es domingo"],
    ["My birthday is on the 10th of May →","Mi cumpleaños es el diez de mayo"],
    ["You didn't understand. Say so →","No entiendo"],
    ["Ask: what does churro mean? →","¿Qué significa churro?"],
    ["Order an orange juice politely →","{Quería||Quisiera} un {zumo||jugo} de naranja, por favor"],
    ["Ask for the total: how much is it? →","¿Cuánto es?"],
    ["It's very expensive! →","¡Es muy caro!"],
    ["Say you'll pay in cash →","En efectivo(, por favor)"],
    ["Say \"the car\" in your Spanish →","{el coche||el carro}"]
   ]},
   {"w":3,"q":[["Yo ___ (leer) mucho. →","leo"],["Ella ___ (beber) agua. →","bebe"],["Nosotros ___ (abrir) la puerta. →","abrimos"],["Say: they live in a city →","viven en una ciudad / ellos viven en una ciudad"],["Say: I am cold →","tengo frío"],["Say: we are hungry →","tenemos hambre"],["Say: I have to walk a lot →","tengo que caminar mucho"],["Ask the waiter to bring the menu →","¿Me trae la carta, por favor? / Me trae la carta, por favor"],["Order: for first course, salad →","De primero, ensalada / De primero ensalada"],["Ask: where are the toilets? →","¿Dónde están los servicios? / Dónde están los servicios"]]},
   {"w":4,"q":[["Plural of 'el mapa' →","los mapas"],["Plural of 'el calcetín' →","los calcetines"],["Make it agree: la camiseta es ___ (blanco) →","blanca"],["Say: 'the new boots' →","las botas nuevas"],["Yo ___ (ir) a la catedral. →","voy"],["Say: she is going to the pharmacy →","va a la farmacia / ella va a la farmacia"],["Say: I am going to the bank →","voy al banco"],["Say: 'turn right' →","gire a la derecha"],["¿Hay o está? — ___ un bar en la esquina. →","hay"],["Say: the fountain is next to the church →","la fuente está al lado de la iglesia"]]},
   {"w":5,"q":[["Say: 84 →","ochenta y cuatro"],["Say: 750 →","setecientos cincuenta"],["Say the price: 2,50 € →","dos euros con cincuenta / dos con cincuenta"],["Ask: how much does the jacket cost? →","¿Cuánto cuesta la chaqueta? / Cuánto cuesta la chaqueta"],["Conjugate: ella (querer) →","quiere"],["Say: we want to buy fruit →","queremos comprar fruta"],["Ask: can I charge my phone here? →","¿Puedo cargar el {móvil||celular} aquí? / Puedo cargar el {móvil||celular} aquí"],["Say: those apples (over there) →","esas manzanas"],["Order: a kilo of tomatoes, please →","Un kilo de tomates, por favor"],["Say: the trousers fit me well →","los pantalones me quedan bien"]]},
   {"w":6,"q":[["Say: her cat →","su gato"],["Say: I have a brother and two sisters →","tengo un hermano y dos hermanas"],["Ask: how many children do you have? (tú) →","¿Cuántos hijos tienes? / Cuántos hijos tienes"],["Say: my mother is tall →","mi madre es alta"],["Say: he has green eyes →","tiene los ojos verdes / tiene ojos verdes / él tiene los ojos verdes"],["Ser or estar? Mi hermano ___ muy divertido. (always) →","es"],["Ser or estar? Hoy nosotros ___ cansados. →","estamos"],["Say: it's hot today →","hoy hace calor / hace calor hoy / hace calor"],["Say 'the glasses' in your Spanish →","{las gafas||los lentes}"],["Say: she is sad because it is raining →","está triste porque llueve / ella está triste porque llueve"]]},
   {"w":7,"q":[["Conjugate: (yo) despertarse →","me despierto"],["Conjugate: (él) acostarse →","se acuesta"],["Say: I shower at seven →","me ducho a las siete"],["Say: afterwards I rest →","después descanso"],["Say: I read every day →","leo todos los días"],["gusta or gustan? Me ___ el paisaje. →","gusta"],["Say: I don't like cooking →","no me gusta cocinar"],["Say: we love the mountains (encantar) →","nos encantan las montañas"],["Your friend says 'Me encanta bailar'. Agree: me too →","a mí también"],["Say: I never walk at night (nunca first) →","nunca camino por la noche"]]},
   {"w":8,"q":[["Say: tomorrow I am going to walk to Santiago →","mañana voy a caminar a Santiago"],["Say: we are going to have dinner together →","vamos a cenar juntos"],["Ask: what are you going to do tonight? (tú) →","¿Qué vas a hacer esta noche? / Qué vas a hacer esta noche"],["Propose: shall we meet at nine in the square? →","¿Quedamos a las nueve en la plaza? / Quedamos a las nueve en la plaza"],["Invite: do you want to have a drink? →","¿Quieres tomar algo? / Quieres tomar algo"],["Say: yesterday I slept very well →","ayer dormí muy bien / dormí muy bien ayer"],["Say: I left at seven and arrived at three →","salí a las siete y llegué a las tres"],["Say: last week I was in León →","la semana pasada estuve en León / estuve en León la semana pasada"],["Answer '¿Qué tal la etapa?': I loved it →","me encantó"],["Say: I started in Madrid →","empecé en Madrid"]]}
  ],
  final: null
};
