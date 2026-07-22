// Grammar compendium content: Portuguese — A1 + A2 printable sections (verbatim HTML).
// The engine injects `html` into the two-column layout; keep <section>/<table> structure.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.grammar = {
  eyebrow: 'Companion to «Português em 56 Dias» · the whole ladder, A1 + A2, on one page',
  h1em: 'the glance-at-it page',
  sub: 'Both variants shown side by side as 🇧🇷 / 🇵🇹. Print it, fold it, keep it next to your coffee during week-8 conversations.',
  html: `

<section>
  <h2>1 · Pronunciation quick map</h2>
  <table>
    <tr><th>Spelling</th><th>Sounds like</th><th>Example</th></tr>
    <tr><td>nh</td><td>ny in ca<b>ny</b>on</td><td>tenho, senhor</td></tr>
    <tr><td>lh</td><td>lli in mi<b>lli</b>on</td><td>filho, trabalho</td></tr>
    <tr><td>ão / ãe / õe</td><td>nasal ow / eye / oy</td><td>não, mãe, limões</td></tr>
    <tr><td>em, im, um</td><td>nasal vowels</td><td>bem, sim, um</td></tr>
    <tr><td>s between vowels</td><td>z</td><td>casa, mesa</td></tr>
    <tr><td>ç / s / ss</td><td>s</td><td>caça, sete, isso</td></tr>
    <tr><td>final -o</td><td>u</td><td>obrigado → obrigadu</td></tr>
    <tr><td>rr / initial r</td><td>strong (throat)</td><td>carro, rua</td></tr>
    <tr><td>single r</td><td>flap (tt in bu<i>tt</i>er)</td><td>caro, era</td></tr>
    <tr><td>ó/é vs ô/ê</td><td>open vs closed</td><td>avó vs avô</td></tr>
  </table>
  <p class="flagline">🇧🇷 word-final de/te → <b>ji/chi</b> (cidade → cidadji) · 🇵🇹 unstressed vowels get swallowed (telefone → tlefón).</p>
</section>

<section>
  <h2>2 · Articles, gender, plural</h2>
  <table>
    <tr><th></th><th>masc.</th><th>fem.</th></tr>
    <tr><td>the (sg / pl)</td><td>o / os</td><td>a / as</td></tr>
    <tr><td>a, an (sg / pl)</td><td>um / uns</td><td>uma / umas</td></tr>
  </table>
  <p><b>Gender rule of thumb:</b> -o masc (o livro), -a fem (a casa). Learn noun + article as one word.</p>
  <p><b>Plural:</b> add <b>-s</b> (casa→casas); -ão often → <b>-ões</b> (limão→limões; but pão→pães, mão→mãos).</p>
  <h3>Contractions (preposition + article)</h3>
  <table>
    <tr><th></th><th>+ o</th><th>+ a</th><th>+ um</th><th>+ uma</th></tr>
    <tr><td>a (to)</td><td>ao</td><td>à</td><td>—</td><td>—</td></tr>
    <tr><td>de (of/from)</td><td>do</td><td>da</td><td>dum*</td><td>duma*</td></tr>
    <tr><td>em (in/at)</td><td>no</td><td>na</td><td>num</td><td>numa</td></tr>
  </table>
  <p class="flagline">*🇧🇷 usually keeps "de um / de uma" unmerged. Examples: vou <b>ao</b> trabalho · estou <b>na</b> mesa · sou <b>da</b> Inglaterra.</p>
</section>

<section>
  <h2>3 · Possessives & demonstratives</h2>
  <table>
    <tr><th></th><th>masc.</th><th>fem.</th></tr>
    <tr><td>my</td><td>(o) meu</td><td>(a) minha</td></tr>
    <tr><td>your (você)</td><td>(o) seu</td><td>(a) sua</td></tr>
    <tr><td>your (tu 🇵🇹)</td><td>(o) teu</td><td>(a) tua</td></tr>
    <tr><td>our</td><td>(o) nosso</td><td>(a) nossa</td></tr>
    <tr><td>his / her</td><td colspan="2">dele / dela (after noun: o carro dela)</td></tr>
  </table>
  <p><b>this / that:</b> este/esta (near me) · esse/essa (near you) · aquele/aquela (over there). "Quero este, por favor."</p>
</section>

<section>
  <h2>4 · SER vs ESTAR — the decision map</h2>
  <p><b>SER</b> = what it IS (identity, origin, profession, traits, time/dates): Sou médico · Ela é simpática · Hoje é sábado · Somos da Inglaterra.</p>
  <p><b>ESTAR</b> = how/where it is NOW (states, feelings, location, weather): Estou cansado · Ela está em casa · Está frio.</p>
  <table>
    <tr><th></th><th>ser</th><th>estar</th><th>ser (past)</th><th>estar (past)</th></tr>
    <tr><td>eu</td><td>sou</td><td>estou</td><td>fui</td><td>estive</td></tr>
    <tr><td>você/ele/ela</td><td>é</td><td>está</td><td>foi</td><td>esteve</td></tr>
    <tr><td>nós</td><td>somos</td><td>estamos</td><td>fomos</td><td>estivemos</td></tr>
    <tr><td>eles/elas</td><td>são</td><td>estão</td><td>foram</td><td>estiveram</td></tr>
  </table>
  <div class="note">Test yourself: doctor = ser. Tired = estar. At home = estar. From England = ser. Nice person = ser. Sick today = estar.</div>
</section>

<section>
  <h2>5 · Adjective agreement</h2>
  <p>Adjective follows the noun and matches it: o irmão alt<b>o</b> · a irmã alt<b>a</b> · os pais alt<b>os</b> · as casas bonit<b>as</b>.</p>
  <p>Adjectives in <b>-e</b> or a consonant don't change for gender: inteligente, grande, feliz (plural: inteligentes, grandes, felizes).</p>
</section>

<section>
  <h2>6 · Present tense — regular patterns</h2>
  <table>
    <tr><th></th><th>-AR falar</th><th>-ER comer</th><th>-IR abrir</th></tr>
    <tr><td>eu</td><td>falo</td><td>como</td><td>abro</td></tr>
    <tr><td>você/ele/ela</td><td>fala</td><td>come</td><td>abre</td></tr>
    <tr><td>nós</td><td>falamos</td><td>comemos</td><td>abrimos</td></tr>
    <tr><td>eles/elas</td><td>falam</td><td>comem</td><td>abrem</td></tr>
  </table>
  <p>Course -AR verbs: morar, trabalhar, estudar, cozinhar, acordar, almoçar, jantar, gostar, tomar, comprar, ficar, viajar. -ER/-IR: beber, viver, escrever, ler (eu <b>leio</b>), ver (eu <b>vejo</b>), ouvir (eu <b>ouço</b>), dormir (eu <b>durmo</b>).</p>
</section>

<section>
  <h2>7 · Present tense — the irregular seven</h2>
  <table>
    <tr><th></th><th>ter</th><th>ir</th><th>fazer</th><th>querer</th><th>poder</th></tr>
    <tr><td>eu</td><td>tenho</td><td>vou</td><td>faço</td><td>quero</td><td>posso</td></tr>
    <tr><td>você/ele/ela</td><td>tem</td><td>vai</td><td>faz</td><td>quer</td><td>pode</td></tr>
    <tr><td>nós</td><td>temos</td><td>vamos</td><td>fazemos</td><td>queremos</td><td>podemos</td></tr>
    <tr><td>eles/elas</td><td>têm</td><td>vão</td><td>fazem</td><td>querem</td><td>podem</td></tr>
  </table>
  <p><b>quero + infinitive</b> = want to (Quero aprender) · <b>posso + infinitive?</b> = may I (Posso abrir?) · <b>Tenho X anos</b> = I'm X years old.</p>
</section>

<section>
  <h2>8 · Pretérito perfeito (simple past)</h2>
  <table>
    <tr><th></th><th>-AR falar</th><th>-ER comer</th><th>-IR abrir</th></tr>
    <tr><td>eu</td><td>falei</td><td>comi</td><td>abri</td></tr>
    <tr><td>você/ele/ela</td><td>falou</td><td>comeu</td><td>abriu</td></tr>
    <tr><td>nós</td><td>falamos 🇧🇷 / falámos 🇵🇹</td><td>comemos</td><td>abrimos</td></tr>
    <tr><td>eles/elas</td><td>falaram</td><td>comeram</td><td>abriram</td></tr>
  </table>
  <h3>The irregular heavy-lifters</h3>
  <table>
    <tr><th></th><th>ser/ir (!)</th><th>fazer</th><th>ter</th><th>estar</th></tr>
    <tr><td>eu</td><td>fui</td><td>fiz</td><td>tive</td><td>estive</td></tr>
    <tr><td>você/ele/ela</td><td>foi</td><td>fez</td><td>teve</td><td>esteve</td></tr>
    <tr><td>eles/elas</td><td>foram</td><td>fizeram</td><td>tiveram</td><td>estiveram</td></tr>
  </table>
  <div class="note"><b>fui</b> = I went AND I was — ser and ir share their past. Context decides: Fui ao café (went) · Foi um dia bom (was).</div>
</section>

<section>
  <h2>9 · Negation & easy future</h2>
  <p><b>Negation:</b> não before the verb — Não bebo café. Não vou trabalhar. Nunca vejo televisão.</p>
  <p><b>Future = ir + infinitive:</b> Vou comer · Vamos viajar · Amanhã não vou fazer nada.</p>
</section>

<section>
  <h2>10 · Question words</h2>
  <table>
    <tr><td>o que</td><td>what</td><td>O que você faz?</td></tr>
    <tr><td>quem</td><td>who</td><td>Quem é ela?</td></tr>
    <tr><td>onde</td><td>where</td><td>Onde você mora?</td></tr>
    <tr><td>onde fica</td><td>where is (place)</td><td>Onde fica o banco?</td></tr>
    <tr><td>quando</td><td>when</td><td>Quando é o voo?</td></tr>
    <tr><td>como</td><td>how</td><td>Como está?</td></tr>
    <tr><td>quanto/quantos</td><td>how much/many</td><td>Quanto custa?</td></tr>
    <tr><td>por que 🇧🇷 / porquê 🇵🇹</td><td>why</td><td>…? Porque quero! (because)</td></tr>
  </table>
</section>

<section>
  <h2>11 · Numbers</h2>
  <p><b>0–15:</b> zero, um/uma, dois/duas, três, quatro, cinco, seis, sete, oito, nove, dez, onze, doze, treze, catorze, quinze.</p>
  <p><b>16–19:</b> dezesseis/dezessete/dezenove 🇧🇷 · dezasseis/dezassete/dezanove 🇵🇹 · dezoito (both).</p>
  <p><b>Tens:</b> vinte, trinta, quarenta, cinquenta, sessenta, setenta, oitenta, noventa, <b>cem</b>. Join with e: vinte e um, noventa e nove.</p>
  <p>um/uma & dois/duas agree: duas águas, dois cafés.</p>
</section>

<section>
  <h2>12 · Time, days, dates</h2>
  <p><b>Clock:</b> às sete (horas) · às sete e meia · ao meio-dia · à meia-noite · de manhã / à tarde / à noite · cedo / tarde.</p>
  <p><b>Days:</b> segunda-, terça-, quarta-, quinta-, sexta-feira · sábado · domingo. Hoje é… · no sábado · o fim de semana.</p>
  <p><b>Months (lowercase!):</b> janeiro … dezembro. O meu aniversário é em maio / no dia dez de maio.</p>
  <p><b>Past markers:</b> ontem, anteontem, a semana passada, o mês passado, o ano passado.</p>
</section>

<section>
  <h2>13 · Frequency, sequence, connectors</h2>
  <p><b>Frequency ladder:</b> sempre → muitas vezes → às vezes → raramente → nunca.</p>
  <p><b>Sequencing:</b> primeiro → depois → mais tarde → finalmente.</p>
  <p><b>Connectors:</b> e (and) · mas (but) · ou (or) · porque (because) · quando (when) · então (so/then) · também (also) · com (with).</p>
</section>

<section>
  <h2>14 · Opinions & likes</h2>
  <p><b>gostar de</b> + noun or verb (never drop the de!): Gosto de café · Gosto de ler.</p>
  <p>adoro (love) · prefiro (prefer) · detesto (hate) · não gosto de. Ask back: Você gosta de…?</p>
</section>

<section>
  <h2>15 · The rescue kit (memorize forever)</h2>
  <p>Não entendo 🇧🇷 / Não percebo 🇵🇹 · Pode repetir? · Pode falar mais devagar? · Como se diz … em português? · O que significa …? · Um momento… · Não sei · Fala inglês?</p>
</section>

<section>
  <h2>16 · 🇧🇷 vs 🇵🇹 — the differences that matter at A1</h2>
  <table>
    <tr><th>English</th><th>🇧🇷 Brazil</th><th>🇵🇹 Portugal</th></tr>
    <tr><td>my name is</td><td>eu me chamo</td><td>chamo-me</td></tr>
    <tr><td>bye</td><td>tchau</td><td>adeus / tchau</td></tr>
    <tr><td>I don't understand</td><td>não entendo</td><td>não percebo</td></tr>
    <tr><td>breakfast</td><td>o café da manhã</td><td>o pequeno-almoço</td></tr>
    <tr><td>juice</td><td>o suco</td><td>o sumo</td></tr>
    <tr><td>bus</td><td>o ônibus</td><td>o autocarro</td></tr>
    <tr><td>train</td><td>o trem</td><td>o comboio</td></tr>
    <tr><td>menu</td><td>o cardápio</td><td>a ementa</td></tr>
    <tr><td>mobile phone</td><td>o celular</td><td>o telemóvel</td></tr>
    <tr><td>sport</td><td>o esporte</td><td>o desporto</td></tr>
    <tr><td>ticket</td><td>a passagem</td><td>o bilhete</td></tr>
    <tr><td>it's raining</td><td>está chovendo</td><td>está a chover</td></tr>
  </table>
  <p class="flagline"><b>you:</b> 🇧🇷 uses você everywhere; 🇵🇹 uses tu with friends (tu falas) and o senhor/a senhora formally — você is understood everywhere. Both variants understand each other completely; pick one, stay consistent, smile at the other.</p>
</section>


<section class="lvl-divider">
  <h2>— A2 · weeks 9–16 —</h2>
</section>

<section>
  <h2>17 · Right now — the present continuous</h2>
  <table>
    <tr><th></th><th>🇧🇷 Brazil</th><th>🇵🇹 Portugal</th></tr>
    <tr><td>formula</td><td>estar + gerúndio (-ando/-endo/-indo)</td><td>estar a + infinitivo</td></tr>
    <tr><td>I am speaking</td><td>estou falando</td><td>estou a falar</td></tr>
    <tr><td>she is eating</td><td>ela está comendo</td><td>ela está a comer</td></tr>
    <tr><td>we are learning</td><td>estamos aprendendo</td><td>estamos a aprender</td></tr>
  </table>
  <p class="flagline">Use it only for NOW — agora, neste momento. Habits still take the plain present: Trabalho todos os dias (not the continuous) — that sentence never changes tense just because it's happening today too.</p>
</section>

<section>
  <h2>18 · Estar com — the feelings machine</h2>
  <table>
    <tr><th>estar com + noun</th><th>meaning</th></tr>
    <tr><td>fome</td><td>hungry</td></tr>
    <tr><td>sede</td><td>thirsty</td></tr>
    <tr><td>sono</td><td>sleepy</td></tr>
    <tr><td>frio / calor</td><td>cold / hot</td></tr>
    <tr><td>medo</td><td>scared</td></tr>
    <tr><td>pressa</td><td>in a hurry</td></tr>
  </table>
  <h3>Ouch — describing pain</h3>
  <table>
    <tr><th>English</th><th>🇧🇷 Brazil</th><th>🇵🇹 Portugal</th></tr>
    <tr><td>I have a headache</td><td>estou com dor de cabeça</td><td>dói-me a cabeça</td></tr>
    <tr><td>my throat hurts</td><td>estou com dor de garganta</td><td>dói-me a garganta</td></tr>
    <tr><td>my back hurts (plural!)</td><td>estou com dor nas costas</td><td>doem-me as costas</td></tr>
  </table>
  <p class="flagline">Body core: a cabeça, a garganta, a barriga, as costas. At the pharmacy: Preciso de um remédio · Tem alguma coisa para a dor de…? Negate and intensify like any noun: Não estou com fome · Estou com muito sono.</p>
</section>

<section>
  <h2>19 · Comparing everything — mais, menos, o mais</h2>
  <table>
    <tr><th></th><th>form</th><th>example</th></tr>
    <tr><td>more … than</td><td>mais … (do) que</td><td>mais caro (do) que</td></tr>
    <tr><td>less … than</td><td>menos … (do) que</td><td>menos barato (do) que</td></tr>
    <tr><td>as … as</td><td>tão … quanto 🇧🇷 / tão … como 🇵🇹</td><td>tão bonito quanto / tão bonito como</td></tr>
    <tr><td>the most …</td><td>o/a mais + adjective (+ de)</td><td>o mais bonito da loja</td></tr>
  </table>
  <h3>Four irregulars</h3>
  <table>
    <tr><th></th><th>comparative</th><th>superlative</th></tr>
    <tr><td>good</td><td>melhor</td><td>o melhor</td></tr>
    <tr><td>bad</td><td>pior</td><td>o pior</td></tr>
    <tr><td>big</td><td>maior</td><td>o maior</td></tr>
    <tr><td>small</td><td>menor</td><td>o menor</td></tr>
  </table>
  <p class="flagline">Add de for "in/of": o melhor café da cidade · a cidade mais bonita do mundo. In fast speech the "do" of "(do) que" often drops — both forms are correct, so don't sweat it.</p>
</section>

<section>
  <h2>20 · This, that, that over there</h2>
  <table>
    <tr><th></th><th>masc.</th><th>fem.</th><th>distance</th></tr>
    <tr><td>this</td><td>este</td><td>esta</td><td>near me</td></tr>
    <tr><td>that</td><td>esse</td><td>essa</td><td>near you</td></tr>
    <tr><td>that (over there)</td><td>aquele</td><td>aquela</td><td>far from both</td></tr>
  </table>
  <p>Alone, they mean "this one / that one": Prefiro aquele. Quero este, por favor. They agree in number too: estes sapatos, aquelas calças.</p>
  <p class="flagline">Neuter forms, for ideas rather than nouns: isto, isso, aquilo — O que é isso?</p>
</section>

<section>
  <h2>21 · How things were — the imperfeito</h2>
  <table>
    <tr><th></th><th>ser → era</th><th>ter → tinha</th><th>estar → estava</th></tr>
    <tr><td>eu / você / ele</td><td>era</td><td>tinha</td><td>estava</td></tr>
  </table>
  <h3>Regular imperfeito</h3>
  <table>
    <tr><th></th><th>-AR falar</th><th>-ER comer</th><th>-IR viver</th></tr>
    <tr><td>eu/você/ele</td><td>falava</td><td>comia</td><td>vivia</td></tr>
    <tr><td>nós</td><td>falávamos</td><td>comíamos</td><td>vivíamos</td></tr>
  </table>
  <p>Meaning: background, description, "used to" — never a one-time event. Quando era criança, tinha um cão e brincava na rua todos os dias.</p>
  <div class="note">eu and você/ele share the SAME form throughout the imperfeito (era, tinha, falava, comia) — context, not the verb ending, tells you who.</div>
</section>

<section>
  <h2>22 · Two pasts, one story — imperfeito vs perfeito</h2>
  <p><b>Imperfeito</b> = the scenery and habits (was, used to, background): Estava em casa, chovia, eu era feliz.</p>
  <p><b>Perfeito</b> = the events (happened once, done): O telefone tocou. Abri a porta. Um dia, encontrei um gato.</p>
  <table>
    <tr><th>if you can add…</th><th>use</th></tr>
    <tr><td>todos os dias / sempre / antigamente</td><td>imperfeito</td></tr>
    <tr><td>ontem / uma vez / de repente</td><td>perfeito</td></tr>
  </table>
  <p>The classic weave: scenery in imperfeito + event in perfeito — <b>Estava</b> em casa quando o telefone <b>tocou</b>.</p>
  <div class="note">Fairy-tale recipe: era uma vez + who (era) + what they had (tinha) + the scene (havia/estava) → then ONE event in perfeito: um dia, … → feliz para sempre.</div>
</section>

<section>
  <h2>23 · Me, te, o, a — object pronouns</h2>
  <table>
    <tr><th></th><th>direct (me/you/him/her/it)</th><th>indirect (to me/you/him…)</th></tr>
    <tr><td>me</td><td>me</td><td>me</td></tr>
    <tr><td>you (informal)</td><td>te</td><td>te</td></tr>
    <tr><td>him / her / it</td><td>o / a</td><td>lhe</td></tr>
    <tr><td>us</td><td>nos</td><td>nos</td></tr>
    <tr><td>them</td><td>os / as</td><td>lhes</td></tr>
  </table>
  <h3>Where does it go?</h3>
  <table>
    <tr><th>English</th><th>🇧🇷 Brazil (before the verb)</th><th>🇵🇹 Portugal (after, hyphenated)</th></tr>
    <tr><td>I love you</td><td>eu te amo</td><td>amo-te</td></tr>
    <tr><td>I know him</td><td>eu o conheço</td><td>conheço-o</td></tr>
    <tr><td>she saw me</td><td>ela me viu</td><td>ela viu-me</td></tr>
    <tr><td>she gave me…</td><td>ela me deu…</td><td>ela deu-me…</td></tr>
  </table>
  <p class="flagline">Escape hatches, always legal at A2: repeat the noun (Conheço o João) or use para + person (Dei o livro para ela · Isto é para mim?). One rule both variants share: after não, the pronoun moves before the verb — Não te vejo, Não te entendo.</p>
</section>

<section>
  <h2>24 · Two ways to know — conhecer vs saber</h2>
  <table>
    <tr><th></th><th>use for</th><th>example</th></tr>
    <tr><td>conhecer</td><td>people, places — be acquainted</td><td>Conheço o João · Conheço Lisboa</td></tr>
    <tr><td>saber</td><td>facts, skills</td><td>Sei o número · Sei cozinhar</td></tr>
  </table>
  <p>The classic pair: Você <b>conhece</b> a Ana? / Você <b>sabe</b> onde a Ana mora?</p>
  <p class="flagline"><b>saber + verb</b> = know how to: Sei fazer um bolo, mas mal! Both are irregular in eu: eu conheço, eu sei.</p>
</section>

<section>
  <h2>25 · The future — vou falar, será, falarei</h2>
  <table>
    <tr><th></th><th>form</th><th>example</th></tr>
    <tr><td>speaking future (your everyday tool)</td><td>ir + infinitivo</td><td>Vou falar · Vamos viajar</td></tr>
    <tr><td>futuro simples (recognize it, don't sweat producing it)</td><td>infinitivo + -ei/-á/-emos/-ão</td><td>falarei, será, teremos, irão</td></tr>
  </table>
  <p><b>Será que…?</b> = I wonder if…?: Será que vai chover? Será que ela vem?</p>
  <p class="flagline">Keep speaking with vou/vamos at A2 — just recognize será, terá, falaremos when natives use them: amanhã será um dia bom = amanhã vai ser um dia bom, same meaning, fancier outfit.</p>
</section>

<section>
  <h2>26 · Orders, requests & advice — the imperative kit</h2>
  <table>
    <tr><th></th><th>-AR falar</th><th>-ER comer</th><th>-IR abrir</th></tr>
    <tr><td>imperative (você)</td><td>fale</td><td>coma</td><td>abra</td></tr>
    <tr><td>negative</td><td>não fale</td><td>não coma</td><td>não abra</td></tr>
  </table>
  <h3>Politer than an order</h3>
  <table>
    <tr><th></th><th>meaning</th><th>example</th></tr>
    <tr><td>Podia + verb?</td><td>could you…?</td><td>Podia repetir, por favor?</td></tr>
    <tr><td>Queria + verb</td><td>I'd like to…</td><td>Queria pedir uma coisa…</td></tr>
    <tr><td>Você deveria 🇧🇷 / devia 🇵🇹 + verb</td><td>you should…</td><td>Você devia descansar mais</td></tr>
  </table>
  <p class="flagline">Stack the softeners for armor-plated politeness: Desculpe, podia falar mais devagar, por favor? Recipes and directions live in pure imperative — corte, misture, vire à esquerda, siga em frente, pronto!</p>
</section>

<section>
  <h2>27 · The A2 leap — what changed</h2>
  <p>A1 gave you the present and one past (fui, fiz, tive, estive). A2 gave you TIME in full: a second past for scenery and habits, the machinery to weave both into real stories, and the tools to shape the future.</p>
  <table>
    <tr><th>A1 could</th><th>A2 adds</th></tr>
    <tr><td>say what happens / happened once</td><td>say what's happening NOW (estar a + infinitivo / estar + -ndo) and what used to happen (imperfeito)</td></tr>
    <tr><td>name basic feelings (estou cansado)</td><td>estar com fome/sono/dor — and survive a pharmacy visit</td></tr>
    <tr><td>say things are cheap/expensive</td><td>compare and rank them (mais…do que, o melhor, o maior)</td></tr>
    <tr><td>point at "this"</td><td>point at exactly the right distance (este/esse/aquele)</td></tr>
    <tr><td>talk about people in the third person</td><td>drop them into the sentence as pronouns (te amo/amo-te, o conheço/conheço-o)</td></tr>
    <tr><td>ask "do you know X?"</td><td>choose the right verb for it (conhecer vs saber)</td></tr>
    <tr><td>invite with "quer"</td><td>negotiate a full plan: invite, decline, ter que, se-conditions, marcar, Combinado!</td></tr>
    <tr><td>ask politely (por favor)</td><td>request, instruct and advise (podia, o imperativo, devia)</td></tr>
    <tr><td>describe with adjectives</td><td>connect it into flowing stories with feelings and opinions (porque, enquanto, por isso, ficar + adj, acho que)</td></tr>
  </table>
  <p class="flagline">One hundred and twelve days, two pasts, one future, and a fifteen-minute conversation behind you — B1 is next, and it's mostly more of this, spoken longer and read for real.</p>
</section>

`
};
