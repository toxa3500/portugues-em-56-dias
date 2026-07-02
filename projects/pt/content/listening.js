// Listening lab content: Portuguese — pronunciation drills, graded stories,
// dictation tracks (digit-checkable keys), travel phrasebook.
// Any of the four arrays may be empty — the engine hides that section.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.listening = {
  eyebrow: 'ElevenReader companion · Português A1 · works alongside «Português em 56 Dias»',
  h1em: 'drills, stories, dictations & travel audio',
  sub: 'Everything here is written to be pasted into ElevenReader with a Portuguese voice. Slow speed (0.8×) for first listens, 1× for shadowing, 1.1× for review. Reveal buttons hide answer keys until you\'ve listened.',
  footer: '<b>Pro move:</b> keep each drill as a separate item in your ElevenReader library, named by section ("Nasal bootcamp", "Track 2 — phones"). Your library becomes a mixing desk: one drill + one story + yesterday\'s course text = a perfect 10-minute ears session.',
  dictPerfect: 'perfeito! 🎉',
  travelIntro: 'Frases de viagem',
  sections: {
    pron:    { h:'1 · Pronunciation lab', sub:'Loop these until your mouth stops negotiating. Minimal pairs train your ear to hear differences that English ignores; the chants automate verb endings so conversation doesn\'t have to think about them.' },
    stories: { h:'2 · Bonus story library', sub:'Sixteen extra micro-stories, two per week, using only that week\'s cumulative material. When a week\'s course texts wear out, come here. First listen slow, second reading along, third shadowing.' },
    dict:    { h:'3 · Numbers & dates dictation tracks', sub:'Numbers are the last thing beginners catch at full speed — pure drilling fixes it. Copy a track, listen WITHOUT reading, write the digits, then reveal the key. Redo any track until you score 8/8.' },
    travel:  { h:'4 · Travel phrasebook album', sub:'Situations the course skips, for when a real trip appears. Each section shows phrase + meaning; the copy button sends a listening version (every phrase twice) to ElevenReader. New words beyond the course are fair game here — that\'s the point.' }
  },
  pron: [
   {h:"Minimal pairs A — nasal vs oral", why:"The single most Portuguese thing about Portuguese. If mau and mão sound the same to you, start here.",
    t:"mau … mão. mau … mão.\npau … pão. pau … pão.\nvi … vim. vi … vim.\nla … lã. la … lã.\nsei … sem. sei … sem.\ntu … tom. tu … tom.\nAgora rápido: mau, mão, pau, pão, vi, vim, sei, sem!"},
   {h:"Minimal pairs B — r vs rr", why:"Single r flaps like the tt in butter; rr is a strong sound from the throat. Hear it, then copy it.",
    t:"caro … carro. caro … carro.\ncoro … corro. coro … corro.\nera … erra. era … erra.\ncaro, carro. coro, corro. era, erra.\nO carro é caro. O carro é caro. Eu corro para o carro!"},
   {h:"Minimal pairs C — open vs closed vowels", why:"avó (grandma) and avô (grandpa) differ only in the vowel. Get this wrong at a family dinner at your peril.",
    t:"avó … avô. avó … avô.\nsó … sou. só … sou.\npé … pê. pé … pê.\nele … é. ele … é.\nA avó e o avô. A avó e o avô.\nSó sou eu. Só sou eu. O pé. É o pé!"},
   {h:"Minimal pairs D — lh and nh", why:"Two consonants English doesn't have. lh = the lli in million; nh = the ny in canyon.",
    t:"filho … fino. filho … fino.\ntenho … teno? Não! Tenho!\nolho, folha, trabalho, filho.\ntenho, ninho, senhor, amanhã.\nO meu filho trabalha amanhã. O senhor tem um filho? Tenho!"},
   {h:"Minimal pairs E — s, z, ç", why:"casa has a z-sound, caça has an s-sound. One letter, two worlds.",
    t:"casa … caça. casa … caça.\ndoze … doce. doze … doce.\npreço … preso. preço … preso.\nA casa. A caça. Doze doces! Doze doces!\nO preço do doce. O preço do doce."},
   {h:"Nasal bootcamp", why:"All the nasal families in one loop. Do it daily in week 1–2, weekly after.",
    t:"ão: não, pão, mão, cão, coração, então.\nnão … pão … mão … coração.\nões: limões, corações, aviões.\nãe: mãe, pães, cães. mãe … mãe.\nem: bem, também, cem, quem. bem … também.\nim: sim, assim, jardim. sim … assim.\num: um, algum, comum. um … algum.\nEntão: não, mãe, bem, sim, um! Outra vez: não, mãe, bem, sim, um!"},
   {h:"Conjugation chants — present", why:"Chant until the endings are muscle memory. March rhythm optional but recommended.",
    t:"Falar! falo, fala, falamos, falam. falo, fala, falamos, falam.\nComer! como, come, comemos, comem. como, come, comemos, comem.\nAbrir! abro, abre, abrimos, abrem.\nTer! tenho, tem, temos, têm. tenho, tem, temos, têm.\nIr! vou, vai, vamos, vão. vou, vai, vamos, vão.\nFazer! faço, faz, fazemos, fazem.\nQuerer! quero, quer, queremos, querem.\nPoder! posso, pode, podemos, podem.\nMais uma vez, tudo: falo, como, abro, tenho, vou, faço, quero, posso!"},
   {h:"Conjugation chants — past", why:"The pretérito perfeito, drummed in. Extra reps for fui, fiz, tive — they carry half of all past conversation.",
    t:"Falar! falei, falou, falaram. falei, falou, falaram.\nComer! comi, comeu, comeram. comi, comeu, comeram.\nAbrir! abri, abriu, abriram.\nSer e ir! fui, foi, foram. fui, foi, foram. fui, foi, foram!\nFazer! fiz, fez, fizeram. fiz, fez, fizeram!\nTer! tive, teve, tiveram. tive, teve, tiveram!\nEstar! estive, esteve, estiveram.\nOntem: falei, comi, fui, fiz, tive! Outra vez: falei, comi, fui, fiz, tive!"}
  ],
  stories: [
   {w:1,h:"A chegada", t:"Olá! Boa noite! Sim, boa noite — é tarde. Estou no aeroporto. — Boa noite! Passaporte, por favor. — Aqui está. — Obrigado. Bem-vindo! — Obrigada! Uau, uma palavra nova: bem-vindo. Que bom! Tudo bem? Sim, tudo bem. Estou cansada, mas estou feliz. Amanhã… não, hoje não. Hoje: boa noite!"},
   {w:1,h:"A festa", t:"Bom dia! Hoje é um dia especial. É o aniversário do meu amigo. Ele tem trinta anos! Trinta! — Parabéns! — Obrigado, obrigado! Na festa, uma pessoa nova: — Olá! {Eu me chamo||Chamo-me} Rita. E você? — Prazer, Rita! Quantos anos você tem? — Ah, não, não! É a festa dele, não é a minha festa!"},
   {w:2,h:"Segunda-feira de manhã", t:"Hoje é segunda-feira. Segunda-feira… Estou num café, claro. — Bom dia! Um café, por favor. Um café grande. Muito grande. — Mais alguma coisa? — Sim: um bolo. E… outro café. — Dois cafés?! — Sim. É segunda-feira. — Ah, {entendo||percebo}! São quatro euros. — Obrigada. Até amanhã. E até quarta. E até sexta…"},
   {w:2,h:"O presente", t:"O aniversário da minha mãe é no sábado, dia vinte de junho. Quero um presente bom. Estou numa loja pequena. — Boa tarde! Quanto custa este livro? — Doze euros. — Hum… é um pouco caro. E este? — Sete euros. — Barato! Quero este, por favor. Com cartão. Um livro para a minha mãe. Perfeito!"},
   {w:3,h:"O gato da família", t:"A minha família tem um gato. O gato chama-se… não, não. O nome do gato é Rei. Rei! Ele é pequeno, mas é o rei da casa. O Rei é bonito e muito inteligente. A minha mãe é simpática com o Rei. O meu pai… mais ou menos. O Rei está sempre feliz: está na mesa, está na cadeira, está no sofá. A casa é dele. Nós somos os convidados."},
   {w:3,h:"Duas cidades", t:"Varsóvia e Lisboa. Varsóvia é grande e moderna. Lisboa é antiga e bonita. Em Varsóvia, o inverno é frio. Muito frio! Em Lisboa, o sol está sempre presente. A minha amiga é de Lisboa. Ela é alta e engraçada. Eu sou de Varsóvia. Sou… simpático! As duas cidades são diferentes, mas são especiais. E a sua cidade? Como é?"},
   {w:4,h:"O domingo perfeito", t:"No domingo, não trabalho. Acordo tarde, às dez horas. Não tomo café — tomo dois cafés! Depois, leio um livro no sofá. Ao meio-dia, cozinho. Cozinho mal, mas cozinho com amor. À tarde, vou ao parque a pé. À noite, vejo um filme e como chocolate. Vou dormir feliz. O domingo é o meu dia. E o seu domingo, como é?"},
   {w:4,h:"A colega nova", t:"Temos uma colega nova no escritório. O nome dela é Inês. Ela fala quatro línguas! Quatro! Eu falo duas… mais ou menos. A Inês mora perto e vai ao trabalho a pé. Ela bebe chá, não bebe café. Estranho, não é? Ao meio-dia, almoçamos juntos. Ela faz perguntas, eu faço perguntas. Quero aprender uma língua nova. Ela quer aprender {polonês||polaco}. Perfeito!"},
   {w:5,h:"O piquenique", t:"Amanhã vamos fazer um piquenique no parque! O que vamos comer? Boa pergunta. Eu vou fazer sanduíches: pão, queijo e… mais queijo. Adoro queijo! A Rita vai levar fruta: maçãs e laranjas. O Pedro não vai cozinhar — ele não cozinha, ele come! E para beber? Água e {suco||sumo}. Se está sol, vai ser perfeito. E você, o que vai levar?"},
   {w:5,h:"No café com a Rita", t:"— O que você quer comer? — Não sei… Você gosta de peixe? — Adoro peixe! Mas hoje prefiro uma sopa. — Sopa?! Eu detesto sopa. — {Por quê||Porquê}?! A sopa é boa! — Não gosto e não gosto. Prefiro um bolo. — Bolo não é almoço! — Na minha vida, é. — Está bem, está bem. Para mim, a sopa. E para o senhor bolo… um bolo. — Obrigado!"},
   {w:6,h:"A viagem de ontem", t:"Ontem fui a outra cidade. Acordei cedo, às seis — que horror! — e fui de {ônibus||autocarro}. Na cidade, primeiro visitei o centro. Depois, comi num restaurante pequeno: peixe com arroz, excelente. À tarde, comprei um livro e dois presentes. Falei com uma pessoa simpática no parque. Finalmente, à noite, fui para casa, cansada mas feliz. Foi um dia perfeito. Quase: o {ônibus||autocarro} chegou tarde!"},
   {w:6,h:"O bolo desastre", t:"No sábado, fiz um bolo. Bem… tentei! Primeiro, comprei chocolate, ovos e leite. Depois, trabalhei na cozinha durante duas horas. Duas horas! O resultado? Um desastre. O bolo… não foi um bolo. Foi uma sopa de chocolate. O meu irmão comeu e falou: está… interessante! Comemos a sopa de chocolate juntos. Não foi um bolo bom, mas foi uma noite excelente."},
   {w:7,h:"O passeio", t:"Hoje está sol e não está frio — perfeito para um passeio. Saio de casa e vou em frente, depois à esquerda, até ao parque. O parque fica perto, a dez minutos a pé. No parque, ouço música e leio. Às vezes, compro um café no quiosque. O senhor do quiosque é muito simpático. — Bom dia! O tempo está bom, não está? — Está excelente! Quando está sol, a vida é fácil."},
   {w:7,h:"Os domingos do Senhor António", t:"O Senhor António tem setenta anos e mora perto da minha casa. Nos tempos livres, ele cozinha — cozinha muito bem! Ele nunca vê televisão. Nunca! Prefere ler e ouvir música antiga. Aos domingos, vai sempre ao mercado de manhã e depois cozinha para a família. Ele fala: o domingo é sagrado. Eu gosto muito do Senhor António. Quero um domingo como o dele."},
   {w:8,h:"A entrevista", t:"— Boa tarde! Umas perguntas rápidas: como {você se chama||te chamas}? — Sou a Ana. — De onde você é? — Da {Polônia||Polónia}, de Varsóvia. — O que você faz? — Trabalho num escritório e estudo português. — Há quanto tempo? — Oito semanas! — Oito semanas?! Você fala muito bem! — Obrigada… mais devagar, por favor! — Claro! Última pergunta: o que você vai fazer amanhã? — Amanhã? Vou falar português, claro!"},
   {w:8,h:"Uma carta para você", t:"Olá. Sim, você! Esta história é sobre você. Há oito semanas, você não falou nada. Zero palavras. Hoje, você fala do presente, do passado, da família, da comida. Você fez testes, ouviu histórias, falou com as paredes — e as paredes agradecem! Não foi fácil. Você estudou de manhã, à noite, cansado, feliz. E agora? Agora é só o começo. O português é seu. Parabéns — e até à próxima história!"}
  ],
  dict: [
   {h:"Track 1 — prices", t:"Quatro euros e cinquenta. … Dois euros e vinte. … Sete euros. … Onze euros e noventa. … Um euro e cinco. … Quinze euros e setenta e cinco. … Trinta e três euros. … Noventa e nove euros e noventa e nove.",
    k:"1. 4,50 €  2. 2,20 €  3. 7 €  4. 11,90 €  5. 1,05 €  6. 15,75 €  7. 33 €  8. 99,99 €"},
   {h:"Track 2 — phone numbers", t:"Nove, um, dois … três, quatro, cinco … seis, sete, oito. … Seis, seis, um … zero, dois, nove … quatro, quatro, três. … Sete, oito, nove … um, um, cinco … dois, seis, zero. … Nove, nove, oito … sete, seis, cinco … quatro, três, dois.",
    k:"1. 912 345 678  2. 661 029 443  3. 789 115 260  4. 998 765 432"},
   {h:"Track 3 — clock times", t:"Às sete horas. … Às sete e meia. … Ao meio-dia. … Às nove da noite. … Às seis da manhã. … À meia-noite. … Às onze e meia. … Às quatro da tarde.",
    k:"1. 7:00  2. 7:30  3. 12:00 (noon)  4. 21:00  5. 6:00  6. 0:00 (midnight)  7. 11:30  8. 16:00"},
   {h:"Track 4 — dates", t:"No dia dez de maio. … No dia vinte e cinco de dezembro. … No dia primeiro de janeiro. … No dia quinze de agosto. … No dia trinta e um de outubro. … No dia sete de março. … No dia {dezenove||dezanove} de junho. … No dia dois de novembro.",
    k:"1. 10/05  2. 25/12  3. 01/01  4. 15/08  5. 31/10  6. 07/03  7. 19/06  8. 02/11"},
   {h:"Track 5 — ages & quantities", t:"Tenho vinte e nove anos. … Ela tem sessenta e quatro anos. … Duas águas e três cafés. … Quarenta e sete livros. … O meu avô tem oitenta e oito anos. … Cinco maçãs e doze ovos. … Ele tem {dezessete||dezassete} anos. … Cem euros!",
    k:"1. 29 years  2. 64 years  3. 2 waters + 3 coffees  4. 47 books  5. 88 years  6. 5 apples + 12 eggs  7. 17 years  8. 100 €"},
   {h:"Track 6 — mixed boss level", t:"O {ônibus||autocarro} chega às oito e meia. … A conta: vinte e um euros e sessenta. … O meu aniversário é no dia treze de fevereiro. … Ela tem trinta e um anos e dois filhos. … O {trem||comboio} das seis… não, das sete! … Quinze de julho, às nove da manhã. … Setenta e seis euros e dez. … Três chás, quatro bolos, uma conta!",
    k:"1. bus at 8:30  2. bill 21,60 €  3. birthday 13/02  4. 31 years old, 2 kids  5. train: 7:00 (not 6)  6. 15/07 at 9:00  7. 76,10 €  8. 3 teas, 4 cakes, 1 bill"}
  ],
  travel: [
   {h:"✈️ Airport & border", rows:[
     ["o passaporte","passport"],["Aqui está o meu passaporte.","here is my passport"],["Onde é o portão B doze?","where is gate B12?"],["A que horas é o voo?","what time is the flight?"],["Perdi a minha mala.","I lost my suitcase"],["Estou aqui de férias.","I'm here on holiday"]]},
   {h:"💊 Pharmacy & health", rows:[
     ["Estou doente.","I am sick"],["Tem alguma coisa para a dor de cabeça?","do you have something for a headache?"],["a dor de garganta / de barriga","sore throat / stomach ache"],["Estou com febre.","I have a fever"],["Preciso de um médico.","I need a doctor"],["Sou alérgico / alérgica a…","I'm allergic to…"]]},
   {h:"📱 Phone & SIM card", rows:[
     ["Queria um cartão SIM, por favor.","I'd like a SIM card, please"],["Tem internet?","does it have internet / is there internet?"],["Qual é a senha do wi-fi?","what's the wi-fi password?"],["O meu {celular||telemóvel} não funciona.","my phone doesn't work"],["Pode escrever o número, por favor?","can you write the number down, please?"]]},
   {h:"🚨 Emergencies", rows:[
     ["Socorro!","help!"],["Preciso de ajuda!","I need help!"],["Chame a polícia, por favor!","call the police, please!"],["É uma emergência.","it's an emergency"],["Onde é o hospital?","where is the hospital?"],["O número de emergência na Europa é o cento e doze.","the emergency number in Europe is 112"]]},
   {h:"🏨 Hotel problems", rows:[
     ["O chuveiro não funciona.","the shower doesn't work"],["Não há água quente.","there's no hot water"],["O quarto é muito barulhento.","the room is very noisy"],["Pode ajudar, por favor?","can you help, please?"],["A que horas é o check-out?","what time is check-out?"],["Muito obrigado pela ajuda!","thank you very much for the help!"]]}
  ]
};
