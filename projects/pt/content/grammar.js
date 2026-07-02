// Grammar compendium content: Portuguese — 16 printable sections (verbatim HTML).
// The engine injects `html` into the two-column layout; keep <section>/<table> structure.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.grammar = {
  eyebrow: 'Companion to «Português em 56 Dias» · everything from weeks 1–8 on one page',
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
  <p class="flagline">*🇧🇷 usually keeps "de um / de uma" unmerged. Examples: vou <b>ao</b> trabalho · estou <b>na</b> mesa · sou <b>da</b> Polônia 🇧🇷 / Polónia 🇵🇹.</p>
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
  <p><b>SER</b> = what it IS (identity, origin, profession, traits, time/dates): Sou médico · Ela é simpática · Hoje é sábado · Somos da Polônia 🇧🇷 / Polónia 🇵🇹.</p>
  <p><b>ESTAR</b> = how/where it is NOW (states, feelings, location, weather): Estou cansado · Ela está em casa · Está frio.</p>
  <table>
    <tr><th></th><th>ser</th><th>estar</th><th>ser (past)</th><th>estar (past)</th></tr>
    <tr><td>eu</td><td>sou</td><td>estou</td><td>fui</td><td>estive</td></tr>
    <tr><td>você/ele/ela</td><td>é</td><td>está</td><td>foi</td><td>esteve</td></tr>
    <tr><td>nós</td><td>somos</td><td>estamos</td><td>fomos</td><td>estivemos</td></tr>
    <tr><td>eles/elas</td><td>são</td><td>estão</td><td>foram</td><td>estiveram</td></tr>
  </table>
  <div class="note">Test yourself: doctor = ser. Tired = estar. At home = estar. From Poland = ser. Nice person = ser. Sick today = estar.</div>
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

`
};
