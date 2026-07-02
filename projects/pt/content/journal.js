// Writing journal: Portuguese — 56 micro-prompts (one per course day) + weekly checking prompt.
// prompts[i] = [prompt, model answer] for day i+1; length defines the journal's day count.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.journal = {
  eyebrow: 'Companion to «Português em 56 Dias» · the missing fourth skill',
  h1em: 'two lines a day',
  sub: 'One tiny writing task per course day, matched to that day\'s topic. Write your 2–3 lines (paper or notes app), peek at the model only afterwards, and once a week paste your collected lines to Claude with the checking prompt. Writing forces precision that speaking lets you fudge.',
  footer: '<b>The weekly ritual:</b> every day 7, gather the week\'s 6 entries and send them to Claude with the checking prompt. Keep the corrected versions — by day 56 you\'ll have a 100-line diary written by you, in Portuguese. That document IS your progress.',
  weekLen: 7,
  prompts: [
   // WEEK 1
   ["Write the 4 greetings for the 4 times of day, in order.","Bom dia! Boa tarde! Boa noite! Olá — a qualquer hora!"],
   ["Introduce yourself in writing: name + city.","{Eu me chamo||Chamo-me} Marek. Sou de Varsóvia."],
   ["Write a 3-line mini-dialogue: greeting → tudo bem? → answer.","— Olá! Tudo bem?\n— Tudo bem, obrigada. E você?\n— Mais ou menos…"],
   ["Write out, in words, three numbers you saw today (a price, a time, anything).","Sete. Quinze. Vinte e três."],
   ["Write your age and the age of someone you know.","Tenho trinta anos. A minha mãe tem sessenta e um anos."],
   ["Test day: write your full self-introduction — name, origin, age.","{Eu me chamo||Chamo-me} Ana, sou da {Polônia||Polónia} e tenho vinte e nove anos."],
   ["Copy your favourite sentence from this week's story — then change ONE word in it.","Sou da {Polônia||Polónia}, de Varsóvia. → Sou da {Polônia||Polónia}, de Cracóvia."],
   // WEEK 2
   ["Write today's day and tomorrow's day.","Hoje é terça-feira. Amanhã é quarta-feira."],
   ["Write your birthday as a full date.","O meu aniversário é no dia dez de maio."],
   ["Write the two rescue phrases you'd need most in a fast conversation.","Pode falar mais devagar? Não {entendo||percebo}."],
   ["Write your dream café order (two items + please).","Queria um café grande e um bolo de chocolate, por favor."],
   ["Write a 2-line shop exchange: do you have X? / how much?","— Tem água? — Sim! — Quanto custa? — Um euro."],
   ["Test day: write the café scene — order, price question, thanks.","Queria um chá e um pastel, por favor. Quanto custa? São três euros. Obrigado!"],
   ["Write 3 sentences about your perfect Saturday using only week 1–2 words.","No sábado, não trabalho. Um café, um bolo, e… mais um café. O sábado é bom!"],
   // WEEK 3
   ["Write 3 true sentences with SER: who you are, where from, one trait.","Sou engenheira. Sou da {Polônia||Polónia}. Sou simpática — acho eu!"],
   ["Write 3 true sentences with ESTAR: feeling + location + one more.","Estou cansado. Estou em casa. Estou feliz com o meu português."],
   ["List 6 objects around you WITH their articles.","o telefone, a mesa, o livro, a chave, a janela, o café"],
   ["Describe your family in 2 lines: who exists + one age.","A minha família é pequena: os meus pais e uma irmã. A minha irmã tem vinte e seis anos."],
   ["Describe two people with two adjectives each (mind the gender!).","O meu pai é alto e engraçado. A minha amiga é inteligente e simpática."],
   ["Test day: describe yourself in 3 lines mixing ser and estar.","Sou polaco e sou estudante. Sou baixo, mas simpático. Hoje estou muito feliz."],
   ["Write 3 lines about your home: size + one room detail + your feeling.","A minha casa é pequena, mas bonita. Tenho uma mesa grande e muitos livros. Estou bem em casa."],
   // WEEK 4
   ["Write 3 true -AR sentences: live, work/study, speak.","Moro em Varsóvia. Trabalho num escritório. Falo inglês e um pouco de português."],
   ["Write what you eat and drink in the morning.","De manhã, como pão com queijo e bebo dois cafés."],
   ["Write how you get to work/school and one thing you have.","Vou ao trabalho de {ônibus||autocarro}. Tenho uma bicicleta, mas está frio!"],
   ["Write one wish and one permission question.","Quero aprender português bem. Posso fazer uma pausa?"],
   ["Write your morning routine with two clock times.","Acordo às sete. Tomo o {café da manhã||pequeno-almoço} às sete e meia e vou ao trabalho."],
   ["Test day: your full day in 5 lines with times.","Acordo às sete. Trabalho das nove às cinco. Almoço ao meio-dia. À noite, leio. Durmo às onze."],
   ["Halfway! Write a 3-line note to your day-1 self.","Olá! Você não fala português. Eu falo um pouco. Estuda todos os dias — funciona!"],
   // WEEK 5
   ["Write 3 questions you'd ask a new Portuguese-speaking friend.","Onde você mora? O que você faz? Quantos anos você tem?"],
   ["Write 2 plans for tomorrow (one negative).","Amanhã vou estudar português. Não vou acordar cedo!"],
   ["Write your fridge inventory — 5 foods with articles.","o leite, os ovos, o queijo, a fruta, os legumes"],
   ["Write your restaurant order: main + drink + dessert.","Para mim, o peixe com arroz. Para beber, uma água. E de sobremesa, bolo!"],
   ["Write 4 food opinions with 4 different verbs.","Adoro café. Gosto de pão. Não gosto de sopa. Prefiro chá de manhã… não, é mentira. Prefiro café."],
   ["Test day: a 4-line restaurant dialogue, both roles.","— Boa noite! Uma mesa para um?\n— Sim! Queria a carne com legumes.\n— E para beber?\n— Um {suco||sumo}, por favor."],
   ["Write tonight's dinner plan with vou/vamos (3 lines).","Hoje vou jantar em casa. Vou cozinhar arroz com legumes. Depois, vou comer chocolate. Equilíbrio!"],
   // WEEK 6
   ["Write 3 things you did yesterday (-AR verbs).","Ontem trabalhei muito. Estudei português à tarde. À noite, cozinhei uma sopa."],
   ["Write what you ate and drank yesterday (past!).","Ontem comi pão com ovo e bebi três cafés. Três! Foi demais."],
   ["Write where you went and what you did last weekend (fui/fiz/tive).","No sábado, fui ao mercado e fiz compras. No domingo, tive um dia calmo em casa."],
   ["Write your last week in 3 sequenced lines (primeiro/depois/finalmente).","Primeiro, trabalhei muito. Depois, na quinta, fui ao cinema. Finalmente, no domingo, dormi doze horas."],
   ["Transform your day-26 routine entry into the past.","Acordei às sete. Trabalhei das nove às cinco. Almocei ao meio-dia. À noite, li. Dormi às onze."],
   ["Test day: yesterday as a 5-line diary entry.","Ontem acordei tarde. Tomei um café e fui ao supermercado. Comprei fruta. À noite, falei com uma amiga. Foi um dia bom."],
   ["Write the best moment of your week — 3 lines, past tense.","Na sexta-feira, o meu amigo fez um jantar. Comemos e {falamos||falámos} durante horas. Foi excelente!"],
   // WEEK 7
   ["Write directions from your home to the nearest shop.","Da minha casa: em frente, depois à esquerda. A loja fica perto, ao lado da farmácia."],
   ["Write 3 activity preferences (gostar/adorar/detestar + verb).","Gosto de ler à noite. Adoro viajar. Detesto acordar cedo!"],
   ["Write your week in frequencies: sempre / às vezes / nunca.","Ouço música sempre. Às vezes cozinho para amigos. Nunca vejo televisão de manhã."],
   ["Write today's weather + tomorrow's guess.","Hoje está sol, mas está frio. Amanhã vai chover — que pena!"],
   ["Draft one extra line for your 1-minute talk — something not in the skeleton.","Adoro a música portuguesa, mas não {entendo||percebo} as palavras… ainda!"],
   ["Test day: write your complete 1-minute talk, clean.","Olá! {Eu me chamo||Chamo-me} … Tenho … anos e moro em … Gosto de … e adoro … Todos os dias, estudo português."],
   ["Write a 3-line postcard from an imaginary trip.","Olá de Lisboa! Está sol e está calor. Ontem comi um pastel excelente. Adoro esta cidade!"],
   // WEEK 8
   ["Write your 3 weakest topics — in Portuguese, as sentences you got wrong, now corrected.","Ontem FUI ao mercado (não: fui no). Ela ESTÁ cansada (não: é). Gosto DE ler (não: gosto ler)."],
   ["Write your answers to conversation questions 1–5 (name, origin, home, age, work).","{Eu me chamo||Chamo-me} … Sou da {Polônia||Polónia}. Moro em Varsóvia. Tenho … anos. Trabalho como …"],
   ["Write your 5 questions for THEM.","De onde você é? O que você faz? Você gosta de música? O que você fez ontem? Vamos tomar um café?"],
   ["Write the 5 rescue phrases from memory — no peeking.","Mais devagar, por favor. Pode repetir? Como se diz…? Não {entendo||percebo}. Um momento…"],
   ["Write 3 sentences you WANT to say in the conversation.","Estudo português há oito semanas. Adoro a língua. Quero visitar o seu país!"],
   ["Game day: after the conversation, write 3 lines about how it went — in Portuguese.","Hoje falei português com uma pessoa! Foi difícil, mas foi real. Estou muito feliz."],
   ["Graduation: write a 5-line letter to your future B1 self.","Olá! Hoje é o dia cinquenta e seis. Falo um pouco de português. Você fala muito mais. Continua — funciona! Um abraço do passado."]
  ],
  check: 'You are my Portuguese writing coach ({Brazilian||European} Portuguese, A1, following the 56-day course). Below are my journal entries for this week (day numbers included). For each: 1) correct it minimally, keeping MY sentence, not rewriting it; 2) explain each fix in a few words; 3) mark anything that was already perfect with a ✓. End with the ONE grammar pattern I should review, and one slightly upgraded (still A1) version of my best sentence.\n\nMY ENTRIES:\n[PASTE YOUR WEEK\u2019S ENTRIES HERE]',
  weekTitles: ["Sounds & first words","Polite survival kit","Ser & estar","Verbs in the present","Questions, no\u2019s & food","The past","Getting around & opinions","The conversation"]
};
