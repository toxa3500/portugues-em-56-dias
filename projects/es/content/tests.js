// Test bank content: Spanish — placement test, 16 alternate weekly tests (A1 + A2), no final.
// The in-course week tests (day 6 of each week) live in content/course-a1.js + course-a2.js; every question here is NEW.
// The placement covers the full 16-week span (A1 + A2), pt-style: 48 questions, 3 per week, in
// course order, each block testing that week's NEW core material (fresh questions, not the weekly
// tests). placementWeek buckets them 3-per-week and returns the first week with < 2/3 correct.
// placement/final may be null — the engine skips those blocks. Score ids stay place/t{w}/final.
// Variant tokens: {España form||Latinoamérica form} — resolved by the engine per the student's variant.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.tests = {
  eyebrow: 'Companion to «Español en 56 Días» · all questions are NEW (not from the course)',
  h1em: 'placement + a second set of everything',
  sub: 'Coming back after a break? Take the placement test and land on the right re-entry day. Want to re-test a week without seeing questions you\'ve memorized? Every weekly test here is a fresh B-version. Answer everything on paper first, then reveal.',
  placement:
{weeks:16, h:"Placement test — where should I start?", why:"48 questions, 3 per week, in course order (A1 + A2). Do them ALL on paper, then reveal. Find the FIRST week-block where you got fewer than 2 of 3 right — start (or restart) at that week, day 1. Everything before it is yours.",
   q:[
    ["W1 · Say hello and good afternoon →","¡Hola! ¡Buenas tardes!"],
    ["W1 · Say: I am from Mexico →","Soy de México"],
    ["W1 · Say: I am 28 years old →","Tengo veintiocho años"],
    ["W2 · Wednesday →","miércoles"],
    ["W2 · Say: my birthday is the 3rd of June →","Mi cumpleaños es el tres de junio"],
    ["W2 · Ask politely for a coffee with milk →","{Quería||Quisiera} un café con leche, por favor"],
    ["W3 · Yo ___ (escribir) una carta. →","escribo"],
    ["W3 · Say: I am thirsty →","tengo sed"],
    ["W3 · Order: for second course, fish →","De segundo, pescado"],
    ["W4 · Plural of 'el autobús' →","los autobuses"],
    ["W4 · Make it agree: las camisas son ___ (rojo) →","rojas"],
    ["W4 · Say: turn left →","gire a la izquierda"],
    ["W5 · Say: 315 →","trescientos quince"],
    ["W5 · Say: we want to buy bread →","queremos comprar pan"],
    ["W5 · Ask: how much do the shoes cost? →","¿Cuánto cuestan los zapatos?"],
    ["W6 · Say: our house →","nuestra casa"],
    ["W6 · Say: my father is a doctor (ser/estar) →","mi padre es médico"],
    ["W6 · Say: it's sunny today →","hoy hace sol"],
    ["W7 · Conjugate: (yo) levantarse →","me levanto"],
    ["W7 · Say: I don't like getting up early →","no me gusta levantarme temprano"],
    ["W7 · Say: we love the beach (encantar) →","nos encanta la playa"],
    ["W8 · Say: tomorrow I am going to visit the cathedral →","mañana voy a visitar la catedral"],
    ["W8 · Invite (tú): shall we have dinner together tonight? →","¿Cenamos juntos esta noche?"],
    ["W8 · Say: yesterday I arrived late →","ayer llegué tarde"],
    ["W9 · Say: I am reading a book right now →","estoy leyendo un libro ahora mismo"],
    ["W9 · Gerundio of leer →","leyendo"],
    ["W9 · Say: we have already had breakfast →","ya hemos desayunado"],
    ["W10 · Say: yesterday I traveled to Seville →","ayer viajé a Sevilla"],
    ["W10 · Say: we ate paella and drank water →","comimos paella y bebimos agua"],
    ["W10 · Say: she came early and said everything (venir/decir) →","vino temprano y lo dijo todo"],
    ["W11 · Say: I have them (las entradas) →","las tengo"],
    ["W11 · Say: I bought him a gift →","le compré un regalo"],
    ["W11 · Say: this restaurant is more expensive than that one →","este restaurante es más caro que ese"],
    ["W12 · Conjugate: nosotros (comer, imperfecto) →","comíamos"],
    ["W12 · Say: as a child I read a lot →","de niño leía mucho / de niña leía mucho"],
    ["W12 · Say: I was sleeping when the phone rang →","dormía cuando sonó el teléfono"],
    ["W13 · Say: my head hurts →","me duele la cabeza"],
    ["W13 · Tell a friend: eat fruit and sleep well (tú) →","come fruta y duerme bien"],
    ["W13 · Tell a friend: don't worry →","no te preocupes"],
    ["W14 · Say: this gift is for you (tú) →","este regalo es para ti"],
    ["W14 · Say: tomorrow it will rain →","mañana lloverá"],
    ["W14 · Say: we have a reservation in the name of López →","tenemos una reserva a nombre de López"],
    ["W15 · Say: I feel a little sad (sentirse) →","me siento un poco triste"],
    ["W15 · Say: I think that Spanish is difficult →","creo que el español es difícil / pienso que el español es difícil"],
    ["W15 · Say: I have been working here for two years (llevar) →","llevo dos años trabajando aquí"],
    ["W16 · Futuro — say: next week I will call the doctor →","la semana que viene llamaré al médico"],
    ["W16 · Say: this restaurant is worse than that one →","este restaurante es peor que ese"],
    ["W16 · Say: I have been studying Spanish for six months (llevar) →","llevo seis meses estudiando español"]
   ],
   score:"<b>Reading your result:</b> the first block where you got fewer than 2 of 3 = your re-entry week (that week, day 1). Everything before it is yours. All 16 blocks solid? You've finished A1 + A2 — go straight to real conversation and native material, or ask your tutor for a B2 plan."}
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
   {"w":8,"q":[["Say: tomorrow I am going to walk to Santiago →","mañana voy a caminar a Santiago"],["Say: we are going to have dinner together →","vamos a cenar juntos"],["Ask: what are you going to do tonight? (tú) →","¿Qué vas a hacer esta noche? / Qué vas a hacer esta noche"],["Propose: shall we meet at nine in the square? →","¿Quedamos a las nueve en la plaza? / Quedamos a las nueve en la plaza"],["Invite: do you want to have a drink? →","¿Quieres tomar algo? / Quieres tomar algo"],["Say: yesterday I slept very well →","ayer dormí muy bien / dormí muy bien ayer"],["Say: I left at seven and arrived at three →","salí a las siete y llegué a las tres"],["Say: last week I was in León →","la semana pasada estuve en León / estuve en León la semana pasada"],["Answer '¿Qué tal la etapa?': I loved it →","me encantó"],["Say: I started in Madrid →","empecé en Madrid"]]},
   {"w":9,"q":[["Say: I am working right now.","estoy trabajando ahora mismo"],["Ask (tú): what are you reading?","¿qué estás leyendo?"],["Gerundio of dormir?","durmiendo"],["Say: I have already had breakfast.","ya he desayunado"],["Participio of poner?","puesto"],["Say: we have opened the windows.","hemos abierto las ventanas"],["Ask (tú): have you ever tried Spanish tortilla?","¿alguna vez has probado la tortilla española? / ¿has probado la tortilla española alguna vez?"],["Say: I haven't finished the report yet.","todavía no he terminado el informe"],["Say: we have just had dinner.","acabamos de cenar"],["Say: this week I have cleaned the house and I have already done the laundry.","esta semana he limpiado la casa y ya he hecho la colada"]]},
   {"w":10,"q":[["Say: last week I traveled to Madrid.","la semana pasada viajé a madrid / viajé a madrid la semana pasada"],["Say: she arrived home very late last night.","anoche llegó a casa muy tarde / llegó a casa muy tarde anoche"],["Say: we ate tapas and drank wine.","comimos tapas y bebimos vino"],["Say: I looked for a cheap hotel and paid in cash. (buscar/pagar)","busqué un hotel barato y pagué en efectivo"],["Say: he asked for the key and slept well. (pedir/dormir)","pidió la llave y durmió bien"],["Say: they read the menu and started to laugh. (leer/empezar)","leyeron el menú y empezaron a reír"],["Say: I went to the market and was there two hours. (ir/estar)","fui al mercado y estuve dos horas / fui al mercado y estuve allí dos horas"],["Say: we had a problem and couldn't leave. (tener/poder)","tuvimos un problema y no pudimos salir"],["Say: he came late and said nothing. (venir/decir)","vino tarde y no dijo nada"],["Say: I put the keys on the table and I wanted to rest. (poner/querer)","puse las llaves en la mesa y quise descansar"]]},
   {"w":11,"q":[["Say: I have it. (el pasaporte)","lo tengo"],["Ask (tú): do you have them? (las llaves)","¿las tienes?"],["Say: I bought him a souvenir.","le compré un recuerdo"],["Replace both nouns with pronouns: 'Le doy la tarjeta a Juan' →","se la doy"],["Say: I'm going to give it (el dinero) to you (tú) — attach to the infinitive.","voy a dártelo"],["Say: I am buying it (la chaqueta) right now — attach to the gerundio.","estoy comprándola / la estoy comprando"],["Say: this backpack is cheaper than that one over there (aquella).","esta mochila es más barata que aquella"],["Say: I don't have as much money as you (tú).","no tengo tanto dinero como tú"],["Say: it's the most expensive shop in the neighbourhood.","es la tienda más cara del barrio"],["muy or mucho? 'Hay ___ ofertas hoy.'","muchas"]]},
   {"w":12,"q":[["Conjugate: yo (vivir, imperfecto)","vivía"],["Conjugate: nosotros (ser, imperfecto)","éramos"],["Say: as a child I played in the park every day.","de niño jugaba en el parque todos los días / de niña jugaba en el parque todos los días"],["Say: there were many shops in my street. (había)","había muchas tiendas en mi calle"],["Say: before I used to smoke, now I don't smoke.","antes fumaba, ahora no fumo / antes fumaba ahora no fumo"],["Choose: Mientras (leía/leí) el periódico, sonó el teléfono.","leía"],["Choose: Ayer (veía/vi) a mi vecino en la calle.","vi"],["Say: it was raining when we left the house.","llovía cuando salimos de casa"],["Say: suddenly someone knocked on the door.","de repente alguien llamó a la puerta"],["Say: I used to get up late, now I get up early. (soler)","solía levantarme tarde, ahora me levanto temprano"]]},
   {"w":13,"q":[["Say: my back hurts.","me duele la espalda"],["Say: my legs hurt a lot.","me duelen mucho las piernas / me duelen las piernas mucho"],["Say: I have had a cough for three days. (present + desde hace)","tengo tos desde hace tres días"],["Say: I fell this morning. (España, perfecto)","me he caído esta mañana / esta mañana me he caído"],["Tell a friend: rest and drink water. (tú)","descansa y bebe agua"],["Tell a friend: do more exercise and come to the doctor with me. (hacer/venir)","haz más ejercicio y ven al médico conmigo"],["Say formally: take it twice a day. (usted, attach the pronoun)","tómelo dos veces al día"],["Tell a friend: don't eat that, it's not healthy.","no comas eso, no es sano"],["Tell a friend: don't worry, don't smoke.","no te preocupes, no fumes"],["Doctor to patient (usted): you have to rest and you should drink more water.","tiene que descansar y debe beber más agua"]]},
   {"w":14,"q":[["Complete: Este autobús pasa ___ Toledo. (route)","por"],["Complete: Este billete es ___ ti. (recipient)","para"],["Say: I study Spanish (in order) to work in Spain.","estudio español para trabajar en españa"],["Say: next week I will buy the tickets.","la semana que viene compraré {los billetes||los boletos}"],["Say: there will be fog tomorrow.","mañana habrá niebla"],["Say: I will leave at eight and I will arrive at ten. (salir/llegar)","saldré a las ocho y llegaré a las diez"],["Say: we will be able to travel by bus. (poder)","podremos viajar en autobús"],["Say: we have a reservation in the name of Martín.","tenemos una reserva a nombre de martín"],["Promise (hotel): we will fix it right away.","lo arreglaremos enseguida"],["Say politely: I wanted to change my appointment.","quería cambiar mi cita"]]},
   {"w":15,"q":[["Say: I am a bit worried today.","hoy estoy un poco preocupado / hoy estoy un poco preocupada"],["Say: he got nervous before the exam. (ponerse, indefinido)","se puso nervioso antes del examen"],["Say: I feel very tired. (sentirse)","me siento muy cansado / me siento muy cansada"],["Say: I miss my friends.","echo de menos a mis amigos / extraño a mis amigos"],["Say: I think that this city is beautiful.","creo que esta ciudad es bonita / pienso que esta ciudad es bonita"],["Complete (contrast): Quiero salir ___ hace frío.","aunque"],["Complete (so/therefore): Estaba cansado, ___ me quedé en casa.","así que"],["Hoy (yo, escribir) ___ tres correos.","he escrito"],["Ayer (nosotros, llegar) ___ tarde.","llegamos"],["Say: I have been living in this city for five years. (llevar + gerundio)","llevo cinco años viviendo en esta ciudad"]]},
   {"w":16,"q":[["Perfecto — Say: today I have worked a lot.","hoy he trabajado mucho"],["Indefinido — Say: yesterday I walked ten kilometres.","ayer caminé diez kilómetros"],["Imperfecto — Say: before, I lived in a village.","antes vivía en un pueblo"],["Futuro — Say: tomorrow I will call you. (tú)","mañana te llamaré"],["Se lo/se la — Say: I gave it (the postcard) to her.","se la di"],["Imperative (tú) — Say: tell me the truth!","¡dime la verdad!"],["Por or para — Say: thanks for your help.","gracias por tu ayuda"],["Comparison — Say: this hotel is better than that one.","este hotel es mejor que ese / este hotel es mejor que aquel"],["Say: I have been studying Spanish for four months. (llevar)","llevo cuatro meses estudiando español"],["Production: say one thing you will do next year and one thing you have learned this year (futuro + perfecto).","el año que viene viajaré a españa y este año he aprendido mucho español"]]}
  ],
  final: null
};
