// Grammar compendium content: Spanish — 38 printable sections (verbatim HTML), spanning the full course days 1–56.
// The engine injects `html` into the two-column layout; keep <section>/<table> structure.
// NOTE: the grammar page renders this HTML as-is (no {ES||LAT} token resolution), so — like the
// pt compendium — both variants are shown side by side, labeled 🇪🇸 (España) / 🌎 (Latinoamérica).
// Everything here comes from projects/es/syllabus.md, days 1–56.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.grammar = {
  eyebrow: 'Companion to «Español en 56 Días» · everything from weeks 1–8 on one page',
  h1em: 'the glance-at-it page',
  sub: 'Both variants shown side by side as 🇪🇸 / 🌎. Print it, fold it, keep it next to your café con leche — it is your whole first two weeks.',
  html: `

<section>
  <h2>1 · Pronunciation quick map</h2>
  <table>
    <tr><th>Spelling</th><th>Sounds like</th><th>Example</th></tr>
    <tr><td>a e i o u</td><td>five pure vowels — always the same, never gliding</td><td>hola, adiós</td></tr>
    <tr><td>ñ</td><td>ny in ca<b>ny</b>on</td><td>mañana, español, años</td></tr>
    <tr><td>ll</td><td>y in <b>y</b>es</td><td>me llamo → "me YA-mo"</td></tr>
    <tr><td>h</td><td>always silent</td><td>hola → "OH-la", hasta</td></tr>
    <tr><td>j / ge / gi</td><td>strong breathy h</td><td>Juan, gente, jueves</td></tr>
    <tr><td>z / ce / ci</td><td>🇪🇸 th in <i>think</i> · 🌎 plain s</td><td>gracias = GRA-thias 🇪🇸 / GRA-sias 🌎; cero, cinco</td></tr>
  </table>
  <p class="flagline">¿ and ¡ open questions and exclamations — they warn you the melody changes from the very first word. And read every vowel exactly as written: Spanish never mumbles.</p>
</section>

<section>
  <h2>2 · Greetings, courtesy &amp; goodbyes</h2>
  <table>
    <tr><th>When</th><th>Say</th></tr>
    <tr><td>morning</td><td>buenos días</td></tr>
    <tr><td>afternoon</td><td>buenas tardes</td></tr>
    <tr><td>evening / night</td><td>buenas noches</td></tr>
    <tr><td>any time</td><td>hola</td></tr>
  </table>
  <p><b>Courtesy set:</b> sí · no · por favor · gracias → the automatic reply is <b>de nada</b> (you're welcome).</p>
  <p><b>perdón</b> = sorry / excuse me (bumping into someone, getting attention) · <b>lo siento</b> = I'm sorry (sympathy, real apologies).</p>
  <p><b>OK:</b> vale 🇪🇸 (in Spain you'll hear it every third sentence) / está bien 🌎.</p>
  <p><b>How are you:</b> ¿Qué tal? / ¿Cómo estás? → Estoy bien · Muy bien, gracias · Regular (so-so).</p>
  <p><b>The goodbye chain:</b> hasta luego (see you later) → hasta mañana (see you tomorrow) → adiós. Informal: chao.</p>
</section>

<section>
  <h2>3 · Introducing yourself</h2>
  <table>
    <tr><td>Me llamo Ana / Soy Ana</td><td>my name is Ana / I'm Ana</td></tr>
    <tr><td>¿Cómo te llamas?</td><td>what's your name?</td></tr>
    <tr><td>Soy de Londres · Soy de Inglaterra</td><td>I'm from London / England</td></tr>
    <tr><td>¿De dónde eres?</td><td>where are you from?</td></tr>
    <tr><td>¿Y tú?</td><td>and you?</td></tr>
  </table>
  <p><b>Nice to meet you:</b> encantad<b>o</b> said by a man, encantad<b>a</b> said by a woman — it agrees with the SPEAKER. <b>Mucho gusto</b> works everywhere and is the everyday choice in Latin America 🌎.</p>
</section>

<section>
  <h2>4 · ser · estar · tener — the only three verbs you need</h2>
  <table>
    <tr><th></th><th>ser (be — what)</th><th>estar (be — how)</th><th>tener (have)</th></tr>
    <tr><td>yo</td><td>soy</td><td>estoy</td><td>tengo</td></tr>
    <tr><td>tú (a friend)</td><td>eres</td><td>estás</td><td>tienes</td></tr>
    <tr><td>él / ella / usted</td><td>es</td><td>está</td><td>tiene</td></tr>
  </table>
  <p><b>SER</b> = who you are, where you're from, what day it is: Soy Ana · Soy de Inglaterra · Pedro es de Sevilla · Hoy es lunes.</p>
  <p><b>ESTAR</b> = how (and where) you are right now: Estoy bien · ¿Cómo estás? · Estoy en una cafetería.</p>
  <p><b>TENER</b> = have — including your age: Tengo treinta años · ¿Cuántos años tienes? · ¿Tiene agua? (do you have…, in a shop).</p>
  <div class="note"><b>usted</b> (the polite "you") borrows the él/ella form — that's why polite questions look third-person: ¿Puede repetir? · ¿Habla inglés? · ¿Tiene café? · ¿Qué desea? And you already know <b>son</b> from prices — Son ocho euros 🇪🇸 / pesos 🌎 — literally "they are eight".</div>
</section>

<section>
  <h2>5 · Articles, gender &amp; the agua quirk</h2>
  <table>
    <tr><th></th><th>masc.</th><th>fem.</th></tr>
    <tr><td>the</td><td>el</td><td>la</td></tr>
    <tr><td>a, an</td><td>un</td><td>una</td></tr>
  </table>
  <p><b>Rule of thumb:</b> -o masc (el zumo 🇪🇸 / el jugo 🌎), -a fem (la tarta, la tienda). Famous rebel: <b>el día</b> (buenos días, mi día favorito). Learn noun + article as one word.</p>
  <p><b>uno</b> shrinks before a noun: un café · una tarta. <b>This one:</b> quiero este (masc) / quiero esta (fem).</p>
  <div class="note"><b>agua</b> is feminine but takes un/el (the stressed-a rule): un agua, el agua. And watch the Atlantic article flip: el ordenador 🇪🇸 but <b>la</b> computadora 🌎.</div>
</section>

<section>
  <h2>6 · Numbers 0–100</h2>
  <p><b>0–10:</b> cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.</p>
  <p><b>11–15 have their own shapes:</b> once, doce, trece, catorce, quince. <b>16–19 glue dieci- on:</b> dieciséis, diecisiete, dieciocho, diecinueve. <b>20:</b> veinte.</p>
  <p><b>21–29 are ONE word:</b> veintiuno, veintidós… veintinueve.</p>
  <p><b>Tens:</b> treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, <b>cien</b>. From 31 up it's tens + y + unit: treinta y uno, cuarenta y siete, noventa y nueve.</p>
  <p><b>Prices:</b> ¿Cuánto cuesta? = how much does it cost? → Son ocho euros 🇪🇸 / pesos 🌎. With cents you'll hear: Son cinco euros 🇪🇸 / pesos 🌎 cincuenta.</p>
</section>

<section>
  <h2>7 · Your age — tener, never ser</h2>
  <p><b>Tengo treinta años</b> = I am 30 — literally "I have 30 years". Ask back: <b>¿Cuántos años tienes?</b></p>
  <p>Other people: Mi padre tiene sesenta y cinco años · Mi madre tiene cincuenta y ocho años.</p>
  <div class="note">Say the ñ in <b>años</b> — "AH-nyos". The ñ is load-bearing.</div>
</section>

<section>
  <h2>8 · Days of the week</h2>
  <p><b>lunes, martes, miércoles, jueves, viernes, sábado, domingo</b> — all lowercase, and the Spanish week starts on Monday.</p>
  <p>Days use <b>ser</b>: Hoy es lunes · Mañana es viernes. "On Monday" = just <b>el lunes</b>, no extra word: El sábado no trabajo · Mi día favorito es el sábado.</p>
  <p><b>hoy</b> = today · <b>mañana</b> = tomorrow · <b>ayer</b> = yesterday · <b>el fin de semana</b> = the weekend.</p>
  <div class="note"><b>mañana</b> = tomorrow AND morning (la mañana) — context decides. Hasta mañana = see you tomorrow.</div>
</section>

<section>
  <h2>9 · Months &amp; dates</h2>
  <p><b>enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre</b> — all lowercase, like the days.</p>
  <p>Month only: <b>Mi cumpleaños es en mayo</b>. Full date: <b>el diez de mayo</b> — plain numbers, no "th". Ask: <b>¿Cuándo es tu cumpleaños?</b></p>
  <p><b>el mes</b> = month · <b>el año</b> = year.</p>
</section>

<section>
  <h2>10 · Question words — your collection so far</h2>
  <table>
    <tr><td>¿cómo?</td><td>how</td><td>¿Cómo estás? · ¿Cómo te llamas? · ¿Cómo se dice…?</td></tr>
    <tr><td>¿de dónde?</td><td>from where</td><td>¿De dónde eres?</td></tr>
    <tr><td>¿qué?</td><td>what</td><td>¿Qué tal? · ¿Qué significa…?</td></tr>
    <tr><td>¿cuánto?</td><td>how much</td><td>¿Cuánto cuesta? · ¿Cuánto es?</td></tr>
    <tr><td>¿cuántos?</td><td>how many</td><td>¿Cuántos años tienes?</td></tr>
    <tr><td>¿cuándo?</td><td>when</td><td>¿Cuándo es tu cumpleaños?</td></tr>
  </table>
  <p class="flagline">Every question word wears its accent (cómo, qué, cuánto…), and every question opens with ¿ — the melody warning.</p>
</section>

<section>
  <h2>11 · The rescue kit (memorize forever)</h2>
  <p><b>No entiendo</b> · <b>¿Puede repetir?</b> (¿puedes repetir? to a friend) · <b>Más despacio, por favor</b> · <b>¿Cómo se dice … en español?</b> · <b>¿Qué significa …?</b> — bonus: <b>¿Habla inglés?</b></p>
  <p>These five keep every future conversation alive. Overlearn them: say them from memory, twice through, faster the second time.</p>
</section>

<section>
  <h2>12 · At the café — the transaction script</h2>
  <table>
    <tr><th>You hear</th><th>You say</th></tr>
    <tr><td>¿Qué desea? (what would you like?)</td><td>Quería 🇪🇸 / Quisiera 🌎 un café con leche, por favor.</td></tr>
    <tr><td>¿Algo más? (anything else?)</td><td>No, gracias. ¿Cuánto es? — or: Sí, un agua, por favor. · Para mí, una tarta.</td></tr>
    <tr><td>Son cinco euros 🇪🇸 / pesos 🌎 cincuenta.</td><td>Aquí tiene. ¡Gracias!</td></tr>
    <tr><td>¡A usted! (thank YOU!)</td><td>(walk away caffeinated and victorious)</td></tr>
  </table>
  <p><b>Quería 🇪🇸 / Quisiera 🌎 + noun, por favor</b> = I would like… — the magic polite formula. Simplest valid order: Un café, por favor. The bill: <b>La cuenta, por favor</b>.</p>
  <p><b>¿Cuánto es?</b> = how much is it all (the total) · <b>¿Cuánto cuesta?</b> = how much is this one (an item).</p>
  <p><b>Menu anchors:</b> el café con leche · el té · un agua · el zumo de naranja 🇪🇸 / el jugo de naranja 🌎 · la tarta. The person bringing them: el camarero 🇪🇸 / el mesero 🌎.</p>
</section>

<section>
  <h2>13 · Shopping — prices &amp; paying</h2>
  <p><b>¿Tiene…?</b> = do you have…? (polite, to a shopkeeper): ¿Tiene agua? → <b>Quiero este / esta</b> = I want this one.</p>
  <p><b>caro</b> = expensive · <b>barato</b> = cheap · ¡Es muy caro! = that's really expensive! · ¡Qué barato! = how cheap! (¡Qué + adjective! = how…!)</p>
  <p><b>Paying:</b> con tarjeta = by card · en efectivo = in cash · ¿Puedo pagar con tarjeta? (recognize it) · el dinero = money · la tienda = the shop.</p>
</section>

<section>
  <h2>14 · 🇪🇸 vs 🌎 — the differences that matter at A1</h2>
  <table>
    <tr><th>English</th><th>🇪🇸 España</th><th>🌎 Latinoamérica</th></tr>
    <tr><td>OK</td><td>vale</td><td>está bien</td></tr>
    <tr><td>I would like…</td><td>quería…</td><td>quisiera…</td></tr>
    <tr><td>juice</td><td>el zumo</td><td>el jugo</td></tr>
    <tr><td>computer</td><td>el ordenador</td><td>la computadora</td></tr>
    <tr><td>mobile phone</td><td>el móvil</td><td>el celular</td></tr>
    <tr><td>car</td><td>el coche</td><td>el carro</td></tr>
    <tr><td>waiter</td><td>el camarero</td><td>el mesero</td></tr>
    <tr><td>prices come in</td><td>euros</td><td>pesos</td></tr>
    <tr><td>gracias sounds like</td><td>GRA-thias (z/ce/ci = th)</td><td>GRA-sias (z/ce/ci = s)</td></tr>
    <tr><td>nice to meet you</td><td>encantado / encantada</td><td>mucho gusto (favored)</td></tr>
  </table>
  <p class="flagline"><b>Plural "you":</b> 🇪🇸 vosotros with friends (ustedes formally) · 🌎 ustedes for everybody. At A1 you only need tú — but now your ear knows. Both sides of the Atlantic understand each other completely: pick one, stay consistent, smile at the other. <b>One honest cheat:</b> prices in this course stay euro-sized on both sides — real peso prices run 10–20× bigger (a café is 50–70 pesos in Mexico), but the words and grammar are identical.</p>
</section>

<section>
  <h2>15 · The three verb families — hablar, comer, vivir</h2>
  <table>
    <tr><th></th><th>-ar (hablar)</th><th>-er (comer)</th><th>-ir (vivir)</th></tr>
    <tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr>
    <tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr>
    <tr><td>él / ella / usted</td><td>habla</td><td>come</td><td>vive</td></tr>
    <tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr>
    <tr><td>vosotros 🇪🇸</td><td>habláis</td><td>coméis</td><td>vivís</td></tr>
    <tr><td>ellos / ellas / ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr>
  </table>
  <p><b>The whole system in one line:</b> the yo form is always -o (hablo, como, vivo); after that -ar takes <b>a</b>, -er takes <b>e</b>, and -ir copies -er except <b>vivimos / vivís</b>.</p>
  <p><b>Your -er verbs:</b> comer (eat) · beber (drink) · leer (read) · aprender (learn). <b>Your -ir verbs:</b> vivir (live) · escribir (write) · abrir (open) · compartir (share — the albergue verb).</p>
  <p><b>Where you live:</b> ¿Dónde vives? — Vivo en Italia, en un piso 🇪🇸 / un departamento 🌎, en una ciudad grande.</p>
  <div class="note"><b>Plural you:</b> 🇪🇸 vosotros coméis with friends · 🌎 ustedes comen for everybody (it borrows the ellos form). <b>The three meals:</b> el desayuno (breakfast) · la comida 🇪🇸 / el almuerzo 🌎 (lunch) · la cena (dinner).</div>
</section>

<section>
  <h2>16 · tener — have, feel, have to</h2>
  <table>
    <tr><td>yo</td><td>tengo</td><td>nosotros</td><td>tenemos</td></tr>
    <tr><td>tú</td><td>tienes</td><td>vosotros 🇪🇸</td><td>tenéis</td></tr>
    <tr><td>él / ella / usted</td><td>tiene</td><td>ellos / ustedes</td><td>tienen</td></tr>
  </table>
  <p><b>Possession:</b> Tengo una mochila. ¿Tienes agua? — and the pilgrim kit: la mochila, las botas, la credencial (pilgrim passport), la botella.</p>
  <p><b>How a walker feels — tener + noun, literally "I have hunger":</b> tengo <b>hambre</b> (hungry) · tengo <b>sed</b> (thirsty) · tengo <b>calor / frío</b> (hot / cold) · tengo <b>sueño</b> (sleepy).</p>
  <p><b>Age — the week-1 rule, now with the full verb:</b> Tengo diecinueve años · ¿Cuántos años tienes?</p>
  <div class="note"><b>tener que + infinitive</b> = to have to: Tengo que comer. Tenemos que caminar. Your first "must" — and the most honest sentence on the Camino.</div>
</section>

<section>
  <h2>17 · Bar and restaurant — the golden chunks</h2>
  <table>
    <tr><th>You want</th><th>You say</th></tr>
    <tr><td>the politest order</td><td>Quisiera un café, por favor.</td></tr>
    <tr><td>very 🇪🇸 bar style</td><td>Me pone una caña, por favor. (a caña = small draft beer)</td></tr>
    <tr><td>for me, …</td><td>Para mí, una tortilla.</td></tr>
    <tr><td>is there …?</td><td>¿Hay menú del día? · ¿Hay tortilla?</td></tr>
    <tr><td>the menu</td><td>¿Me trae la carta, por favor?</td></tr>
    <tr><td>the bill</td><td>La cuenta, por favor.</td></tr>
  </table>
  <p><b>hay vs está:</b> <b>hay</b> introduces something new or unknown (¿Hay sopa? Hay menú del peregrino) · <b>está / están</b> locates a specific, known thing (¿Dónde están los servicios? — Están allí). New thing → hay; known thing's place → está.</p>
  <p><b>The pilgrim's menu has three acts:</b> el primer plato, el segundo plato, el postre — bread and wine often included. Order by course: <b>De primero</b>, sopa. <b>De segundo</b>, pollo. <b>De postre</b>, flan. Ask: ¿Qué hay de postre?</p>
  <div class="note">A Spanish bar is not a nightclub: it is a café, a breakfast spot and a tapas place — the pilgrim's best friend. Anchors: la tortilla (potato omelette) · el bocadillo (baguette sandwich) · las tapas · los servicios (the toilets).</div>
</section>

<section>
  <h2>18 · Plurals — one backpack, two backpacks</h2>
  <table>
    <tr><th>Noun ends in</th><th>Rule</th><th>Example</th></tr>
    <tr><td>vowel</td><td>add -s</td><td>la mochila → las mochilas · el mapa → los mapas</td></tr>
    <tr><td>consonant</td><td>add -es</td><td>el bastón → los bastones (the written accent drops!)</td></tr>
    <tr><td>-z</td><td>→ -ces</td><td>el lápiz → los lápices</td></tr>
  </table>
  <p><b>Plural articles:</b> el → los · la → las · un → unos · una → unas. <b>unos / unas</b> = some: unos calcetines (some socks).</p>
  <p>Article and noun always agree in number: las botas, unos calcetines, los mapas.</p>
  <div class="note"><b>el mapa</b> is masculine despite the -a — a rebel like el día. Learn it as one word: el mapa, los mapas.</div>
</section>

<section>
  <h2>19 · Adjectives agree — with everything</h2>
  <table>
    <tr><th>Adjective type</th><th>Forms</th><th>Example</th></tr>
    <tr><td>ends in -o</td><td>4 forms</td><td>pequeño / pequeña / pequeños / pequeñas</td></tr>
    <tr><td>ends in -e or a consonant</td><td>2 forms</td><td>grande / grandes · azul / azules</td></tr>
  </table>
  <p><b>Position:</b> adjectives usually go AFTER the noun: un albergue pequeño, una ciudad bonita, las botas nuevas.</p>
  <p><b>Intensifiers:</b> muy (very) · bastante (quite) · un poco (a little — for negative qualities: un poco caro).</p>
  <p><b>Colors are adjectives too</b> and agree the same way: la camiseta roja, los calcetines blancos. Palette: rojo, azul, verde, blanco, negro, amarillo.</p>
  <div class="note">Gear adjectives: ligero (light) vs pesado (heavy) · cómodo (comfortable) · nuevo (new): Mi mochila es verde y bastante ligera. Las botas son nuevas y muy cómodas.</div>
</section>

<section>
  <h2>20 · ir — where are you going?</h2>
  <table>
    <tr><td>yo</td><td>voy</td><td>nosotros</td><td>vamos</td></tr>
    <tr><td>tú</td><td>vas</td><td>vosotros 🇪🇸</td><td>vais</td></tr>
    <tr><td>él / ella / usted</td><td>va</td><td>ellos / ustedes</td><td>van</td></tr>
  </table>
  <p><b>ir + a + place:</b> Voy a la farmacia. Ella va a la plaza. Ask: <b>¿Adónde vas?</b> — and <b>¡Vamos!</b> on its own = let's go!</p>
  <p><b>a + el = al</b> — always, never "a el": Voy al supermercado. Voy al albergue.</p>
  <div class="note">Town collection: la iglesia · la plaza · la farmacia · el supermercado · la estación · el banco · la oficina de turismo · la catedral.</div>
</section>

<section>
  <h2>21 · Asking the way</h2>
  <table>
    <tr><th>Chunk</th><th>Meaning</th></tr>
    <tr><td>Perdone, ¿dónde está la estación?</td><td>excuse me, where is the station? (location = estar)</td></tr>
    <tr><td>siga todo recto</td><td>go straight on</td></tr>
    <tr><td>gire a la derecha / a la izquierda</td><td>turn right / left</td></tr>
    <tr><td>coja 🇪🇸 / tome 🌎 la primera calle a la derecha</td><td>take the first street on the right</td></tr>
    <tr><td>está cerca / está lejos</td><td>it's near / it's far</td></tr>
    <tr><td>está a diez minutos</td><td>it's ten minutes away</td></tr>
  </table>
  <p>Learn these as whole chunks — mostly you need to RECOGNIZE them when a local fires them at you. Landmarks in the answers: la esquina (corner) · el semáforo (traffic light) · la calle (street).</p>
  <p class="flagline">Open politely with <b>Perdone…</b>, close with <b>muchas gracias</b> — the two bookends of every direction request.</p>
</section>

<section>
  <h2>22 · Where things are — hay, está and the place words</h2>
  <table>
    <tr><td>en</td><td>in / on / at</td><td>en la plaza</td></tr>
    <tr><td>entre</td><td>between</td><td>entre el banco y el mercado</td></tr>
    <tr><td>delante de</td><td>in front of</td><td>delante de la iglesia</td></tr>
    <tr><td>detrás de</td><td>behind</td><td>detrás del mercado</td></tr>
    <tr><td>enfrente de</td><td>opposite, facing</td><td>enfrente de la catedral</td></tr>
    <tr><td>al lado de</td><td>next to</td><td>al lado del banco</td></tr>
  </table>
  <p><b>de + el = del</b> — the twin of a + el = al: al lado del banco, detrás del mercado.</p>
  <p><b>hay vs está, the full rule:</b> hay introduces something new or unknown (En la plaza <b>hay</b> una fuente) · está locates a specific, known thing (La fuente <b>está</b> en la plaza).</p>
  <div class="note"><b>Camino waymarks:</b> la flecha amarilla (the yellow arrow) and el mojón (the stone marker with the shell). Follow them and you are never lost. New town words: la fuente · el puente · el mercado · correos 🇪🇸 / el correo 🌎 (post office).</div>
</section>

<section>
  <h2>23 · Numbers to 1000 and real prices</h2>
  <p><b>100 alone = cien;</b> with a number after it = <b>ciento</b>: ciento diez. <b>Hundreds:</b> doscientos, trescientos, cuatrocientos, <b>quinientos</b> (!), seiscientos, <b>setecientos</b> (!), ochocientos, <b>novecientos</b> (!). <b>1000 = mil.</b></p>
  <p><b>Refresher:</b> 21–29 are one word (veintiuno… veintinueve) — and veintiuno shortens before a noun: veintiún euros. From 31 up: tens + y + unit (treinta y uno, noventa y nueve).</p>
  <p><b>costar changes o→ue:</b> ¿Cuánto <b>cuesta</b> el pan? (one thing) · ¿Cuánto <b>cuestan</b> las manzanas? (several things) · the total: ¿Cuánto es?</p>
  <p><b>Cents use con:</b> 3,50 € = tres euros con cincuenta. Spain writes prices with a comma, not a dot.</p>
  <div class="note">Money kit: la moneda (coin) · el billete (banknote) · el cambio (your change back) · con tarjeta / en efectivo · gratis = free.</div>
</section>

<section>
  <h2>24 · querer and poder — the stem-change family</h2>
  <table>
    <tr><th></th><th>querer (e→ie) — want</th><th>poder (o→ue) — can</th></tr>
    <tr><td>yo</td><td>quiero</td><td>puedo</td></tr>
    <tr><td>tú</td><td>quieres</td><td>puedes</td></tr>
    <tr><td>él / ella / usted</td><td>quiere</td><td>puede</td></tr>
    <tr><td>nosotros</td><td>queremos</td><td>podemos</td></tr>
    <tr><td>vosotros 🇪🇸</td><td>queréis</td><td>podéis</td></tr>
    <tr><td>ellos / ustedes</td><td>quieren</td><td>pueden</td></tr>
  </table>
  <p><b>The family rule:</b> the nosotros (and 🇪🇸 vosotros) form never changes its vowel: queremos, podemos. Members so far: querer (e→ie), poder and costar (o→ue).</p>
  <p><b>querer + noun</b> (Quiero un café) <b>or + infinitive</b> (Quiero comprar pan). And now you know where <b>quisiera</b> comes from — it is the polite form of quiero: Quisiera dos sellos, por favor.</p>
  <p><b>poder + infinitive:</b> ¿Puedo pagar con tarjeta? ¿Puedo dejar la mochila aquí? — and the polite request to someone else (usted): ¿<b>Puede</b> ayudarme?</p>
  <div class="note"><b>necesitar</b> (to need) is a plain regular -ar verb: Necesito agua. Necesito crema solar 🇪🇸 / protector solar 🌎.</div>
</section>

<section>
  <h2>25 · This one, that one — and does it fit?</h2>
  <table>
    <tr><th></th><th>masc.</th><th>fem.</th><th>masc. pl.</th><th>fem. pl.</th></tr>
    <tr><td>this / these (near me)</td><td>este</td><td>esta</td><td>estos</td><td>estas</td></tr>
    <tr><td>that / those (further away)</td><td>ese</td><td>esa</td><td>esos</td><td>esas</td></tr>
  </table>
  <p>este tomate · esta manzana · esos plátanos · esas naranjas. Don't know the word? Point and ask: <b>¿Qué es esto?</b></p>
  <p><b>Market quantities:</b> un kilo de tomates · medio kilo de uvas · cien gramos de jamón · un poco de queso.</p>
  <p><b>Clothes:</b> me queda bien / me queda mal = it fits me well / badly — plural things: me quedan bien (los pantalones). Size: ¿Qué talla? — La M. Need bigger? <b>¿Tiene una talla más grande?</b></p>
  <div class="note"><b>Pharmacy survival:</b> Tengo una ampolla en el pie (a blister!) · Necesito tiritas 🇪🇸 / curitas 🌎 · una crema para el dolor. Market swaps: la patata 🇪🇸 / la papa 🌎 · el melocotón 🇪🇸 / el durazno 🌎.</div>
</section>

<section>
  <h2>26 · Family and the possessives</h2>
  <table>
    <tr><th>Owner</th><th>One thing</th><th>Several things</th></tr>
    <tr><td>my</td><td>mi hermano</td><td>mis hermanos</td></tr>
    <tr><td>your (tú)</td><td>tu hermana</td><td>tus hermanas</td></tr>
    <tr><td>his / her / their / your (usted)</td><td>su perro</td><td>sus perros</td></tr>
    <tr><td>our</td><td>nuestro hijo / nuestra hija</td><td>nuestros hijos / nuestras hijas</td></tr>
    <tr><td>your (plural)</td><td>vuestro padre 🇪🇸 / su padre 🌎</td><td>vuestros padres 🇪🇸 / sus padres 🌎</td></tr>
  </table>
  <p><b>The iron rule:</b> possessives match the THING owned, not the owner: mi hermano, mis hermanos. Only nuestro / vuestro also change gender: nuestra familia.</p>
  <p><b>su</b> covers a lot — his, her, their, formal your. Context decides: su perro = his dog / her dog / their dog.</p>
  <p><b>Family runs on tener:</b> Tengo dos hermanos. No tengo hijos. Ask: ¿Cuántos hermanos tienes? ¿Cuántas hijas tiene usted?</p>
  <div class="note"><b>los padres</b> = parents (not "fathers") · <b>los hermanos</b> = brothers OR brothers and sisters. Wife: la mujer 🇪🇸 / la esposa 🌎.</div>
</section>

<section>
  <h2>27 · What people look like — ser and tener</h2>
  <p><b>Permanent looks take ser</b> — and agree with the person: Mi hermana es alta y delgada. Mis padres son bajos. Ellas son altas.</p>
  <p><b>Adjectives in -e or a consonant have ONE form for both genders:</b> joven, grande — plural jóvenes, grandes.</p>
  <p><b>Features take tener:</b> Tiene los ojos azules. Tengo el pelo corto. Mi padre tiene barba y gafas 🇪🇸 / lentes 🌎.</p>
  <p><b>Word order, as always, noun + adjective:</b> el pelo largo, los ojos verdes, la barba blanca.</p>
  <div class="note"><b>mayor</b> is the polite word for "old" with people: mi abuela es mayor. <b>guapo / guapa</b> = good-looking. Hair colours: rubio (blond) · moreno (dark) · gris · blanco.</div>
</section>

<section>
  <h2>28 · ser vs estar, round two — character vs mood</h2>
  <table>
    <tr><th>ser — what someone IS</th><th>estar — how someone is RIGHT NOW</th></tr>
    <tr><td>Mi madre es amable. Juan es serio.</td><td>Hoy estoy cansado. Está triste.</td></tr>
    <tr><td>es alegre = a cheerful person</td><td>está alegre = in a good mood today</td></tr>
  </table>
  <p><b>Quick test:</b> still true next month? → ser. Just today? → estar.</p>
  <p><b>Character with ser:</b> simpático · amable · serio · divertido · tranquilo · alegre. <b>Classic walker states with estar:</b> cansado · contento · triste · nervioso · enfermo.</p>
  <p>Agreement never sleeps, with either verb: Ellas están cansadas. Nosotros somos tranquilos.</p>
</section>

<section>
  <h2>29 · hacer and the weather</h2>
  <p><b>hacer</b> (to do / to make) is irregular only in yo: <b>hago</b>, haces, hace, hacemos, hacéis 🇪🇸, hacen. Ask: ¿Qué haces? = what are you doing / what do you do?</p>
  <table>
    <tr><th>Weather chunk</th><th>Meaning</th></tr>
    <tr><td>hace sol / calor / frío / viento</td><td>it's sunny / hot / cold / windy</td></tr>
    <tr><td>hace buen / mal tiempo</td><td>the weather is nice / bad</td></tr>
    <tr><td>llueve · nieva</td><td>it's raining · it's snowing (fixed chunks)</td></tr>
    <tr><td>está nublado</td><td>it's cloudy (the one that takes estar)</td></tr>
  </table>
  <p><b>Seasons:</b> la primavera · el verano · el otoño · el invierno — En invierno hace mucho frío. En verano hace calor.</p>
  <div class="note"><b>Pilgrim phrase of the year:</b> hacer el Camino — Hacemos el Camino de Santiago. Rain gear: el chubasquero 🇪🇸 / el impermeable 🌎.</div>
</section>

<section>
  <h2>30 · Describing a whole person — the recipe</h2>
  <p><b>The recipe:</b> name → origin → looks → character → mood today → weather. Se llama Chiara. Es de Roma. Es baja y tiene el pelo corto. Es simpática. Hoy está cansada. Hace calor.</p>
  <table>
    <tr><td>y</td><td>and</td><td>Es alto y simpático.</td></tr>
    <tr><td>pero</td><td>but</td><td>Es joven, pero hoy está muy cansado.</td></tr>
    <tr><td>porque</td><td>because</td><td>Está contenta porque hace sol.</td></tr>
    <tr><td>también</td><td>also, too</td><td>También tiene un perro.</td></tr>
  </table>
  <p class="flagline"><b>pero</b> loves the ser/estar contrast (who they are vs how they are today) · <b>porque</b> loves the weather. Four verbs (ser, tener, estar, hace) + four connectors = a full portrait of anyone on the Camino.</p>
</section>

<section>
  <h2>31 · Reflexive verbs — the 6 a.m. albergue routine</h2>
  <table>
    <tr><td>yo</td><td>me levanto</td><td>nosotros</td><td>nos levantamos</td></tr>
    <tr><td>tú</td><td>te levantas</td><td>vosotros 🇪🇸</td><td>os levantáis</td></tr>
    <tr><td>él / ella / usted</td><td>se levanta</td><td>ellos / ustedes</td><td>se levantan</td></tr>
  </table>
  <p><b>The pronouns me, te, se, nos, os, se go BEFORE the conjugated verb:</b> me ducho, te vistes, se acuesta. You have used one since day 2: me llamo (llamarse).</p>
  <p><b>The stem changes you already know come along:</b> despertarse (e→ie: me despierto) · acostarse (o→ue: me acuesto) · vestirse (e→i: me visto) · dormirse (o→ue: me duermo).</p>
  <div class="note"><b>Reflexive vs not — same verb, different target:</b> lavo la ropa (I wash the clothes) but me lavo (I wash myself): me lavo las manos, me lavo los dientes.</div>
</section>

<section>
  <h2>32 · Your day, hour by hour</h2>
  <p><b>Sequencers glue a day together:</b> primero (first) → luego (then) → después (afterwards) → por último (finally).</p>
  <p><b>Parts of the day, no clock needed:</b> por la mañana · por la tarde · por la noche. With clock time use <b>a las</b>: me levanto a las seis, desayuno a las seis y media.</p>
  <p><b>Meal verbs:</b> desayunar · comer · cenar. In Spain 🇪🇸, <b>comer</b> on its own often means to have LUNCH — the meal itself is la comida 🇪🇸 / el almuerzo 🌎. Dinner is always cenar.</p>
  <div class="note"><b>A pilgrim's day in one line:</b> me levanto → desayuno → camino la etapa → llego al albergue → descanso → ceno → me acuesto. Tell yours with three clock times and all four sequencers.</div>
</section>

<section>
  <h2>33 · gustar and encantar — the upside-down verbs</h2>
  <table>
    <tr><td>me gusta</td><td>I like</td><td>nos gusta</td><td>we like</td></tr>
    <tr><td>te gusta</td><td>you like</td><td>os gusta 🇪🇸 / les gusta (ustedes) 🌎</td><td>you all like</td></tr>
    <tr><td>le gusta</td><td>he / she likes</td><td>les gusta</td><td>they like</td></tr>
  </table>
  <p><b>It works upside-down:</b> me gusta el vino literally = "the wine pleases me". The verb agrees with the THING, not with you: me gust<b>a</b> el café (singular noun or infinitive: me gusta caminar) · me gust<b>an</b> las montañas (plural).</p>
  <p><b>Negative:</b> no me gusta(n). <b>Question:</b> ¿te gusta…? <b>Clarify or emphasize with a:</b> a mí me gusta, a Juan le gusta, a nosotros nos gusta.</p>
  <p><b>encantar = to love (things):</b> me encanta el Camino, me encantan las montañas. Never say "me encanta mucho" — encantar is already maximum.</p>
  <div class="note"><b>Agreeing and disagreeing:</b> a mí también (me too) · a mí no (I don't) · after a negative: a mí tampoco (me neither). — No me gusta el pescado. — ¡A mí tampoco!</div>
</section>

<section>
  <h2>34 · How often? The frequency ladder</h2>
  <table>
    <tr><td>siempre</td><td>always</td></tr>
    <tr><td>normalmente</td><td>normally</td></tr>
    <tr><td>a menudo</td><td>often</td></tr>
    <tr><td>a veces</td><td>sometimes</td></tr>
    <tr><td>casi nunca</td><td>almost never</td></tr>
    <tr><td>nunca</td><td>never</td></tr>
  </table>
  <p><b>Placement:</b> usually before the verb — normalmente me levanto a las siete; siempre desayuno café.</p>
  <p><b>The double negative is CORRECT Spanish:</b> no me acuesto nunca antes de las once. If nunca comes first, drop the no: nunca como pescado.</p>
  <div class="note"><b>Fixed expressions:</b> todos los días (every day) · una vez a la semana (once a week) · dos veces al día (twice a day). Compare your two lives: en casa me levanto a las ocho; en el Camino me levanto a las seis.</div>
</section>

<section>
  <h2>35 · Tomorrow — ir a + infinitive</h2>
  <p><b>The near future needs no new tense:</b> ir + a + infinitive. Voy a caminar = I am going to walk. Vamos a dormir en Sarria. Ask: ¿Qué vas a hacer mañana?</p>
  <p>You already own ir (voy, vas, va, vamos, vais 🇪🇸, van) — just add <b>a</b> + any infinitive you know: comer, descansar, visitar…</p>
  <p><b>Future time words:</b> mañana · pasado mañana (the day after tomorrow) · esta tarde · esta noche · la próxima semana.</p>
  <p><b>Careful:</b> mañana = tomorrow, but la mañana = the morning. "Tomorrow morning" = <b>mañana por la mañana</b>.</p>
  <div class="note"><b>Plan a stage like a pro:</b> La etapa tiene veinte kilómetros. La salida es a las siete y la llegada a las dos. Tengo una reserva en el albergue.</div>
</section>

<section>
  <h2>36 · Making plans together</h2>
  <table>
    <tr><th>Move</th><th>Say</th></tr>
    <tr><td>ask their plan</td><td>¿Qué vas a hacer mañana? · ¿Qué vais 🇪🇸 / van ustedes 🌎 a hacer?</td></tr>
    <tr><td>suggest (shall we…?)</td><td>¿Vamos a visitar la catedral?</td></tr>
    <tr><td>set time and place</td><td>¿Quedamos a las diez en la plaza?</td></tr>
    <tr><td>invite</td><td>¿Quieres tomar algo?</td></tr>
    <tr><td>accept</td><td>¡Claro (que sí)! · ¡Vale! 🇪🇸 / ¡OK! 🌎</td></tr>
    <tr><td>refuse kindly</td><td>Lo siento, no puedo.</td></tr>
    <tr><td>negotiate</td><td>No puedo a las ocho. ¿Puedes a las nueve? — Sí, perfecto.</td></tr>
  </table>
  <p class="flagline"><b>quedar</b> = to arrange to meet — the most social verb in Spain. Rest-day menu: visitar la catedral · tomar algo · descansar · comer juntos.</p>
</section>

<section>
  <h2>37 · Yesterday — your first past chunks</h2>
  <table>
    <tr><th>Chunk (all = "I …")</th><th>Meaning</th></tr>
    <tr><td>fui</td><td>I went / I was</td></tr>
    <tr><td>estuve</td><td>I was (somewhere)</td></tr>
    <tr><td>caminé · llegué · salí</td><td>I walked · I arrived · I left</td></tr>
    <tr><td>comí · dormí · vi</td><td>I ate · I slept · I saw</td></tr>
    <tr><td>empecé · conocí a…</td><td>I started · I met…</td></tr>
  </table>
  <p><b>The pattern — time marker + chunk:</b> Ayer caminé veinte kilómetros. Anoche dormí muy bien. Salí a las siete y llegué a las dos. Markers: ayer · anoche · el otro día · la semana pasada.</p>
  <p><b>Three timeframes, one story:</b> Normalmente camino veinte kilómetros al día (habit) · Ayer caminé hasta Melide (past chunk) · Mañana voy a llegar a Santiago (plan).</p>
  <p><b>The question every pilgrim hears:</b> ¿Qué tal la etapa? — Fue increíble. / Me encantó. / Muy dura, pero bonita.</p>
  <div class="note">These are fixed chunks, not a paradigm — the full past tense is where A2 begins. For now, steal exactly what a pilgrim needs and sound a level better than you are.</div>
</section>

<section>
  <h2>38 · The graduation kit — Santiago, the exam and goodbye</h2>
  <p><b>The full-course chain:</b> check in — ¿Hay camas libres? ¿Cuánto es? ¿A qué hora cierra? · shop — ¿Me pone 🇪🇸 / ¿Me da 🌎 un kilo de manzanas? · dinner — Para mí, la sopa y el pollo. La cuenta, por favor. · pilgrim chat — family, routine, ayer caminé…, mañana voy a…</p>
  <p><b>The postcard skeleton (~40 words):</b> Querida…: Estoy en Santiago. Ayer… La etapa fue… Mañana voy a… Un abrazo.</p>
  <p><b>Victory and goodbye:</b> ¡Lo conseguí! (I did it!) · la Compostela (the pilgrim certificate) · ¡Enhorabuena! 🇪🇸 / ¡Felicidades! 🌎 · gracias por todo · hasta siempre — and the one that never really says goodbye: ¡Buen Camino!</p>
  <p class="flagline"><b>The checklist you now own:</b> ser/estar · tener, ir, hacer, querer, poder · the three verb families · plurals and agreement · reflexives · gustar · ir a + infinitive · the past chunks. That is all of A1 — the full past tense is where A2 begins, whenever you are ready.</p>
</section>


<section class="lvl-divider">
  <h2>— A2 · semanas 9–16 —</h2>
</section>

<section>
  <h2>39 · Ahora mismo — estar + gerundio</h2>
  <table>
    <tr><th>Infinitive ending</th><th>Gerundio</th><th>Example</th></tr>
    <tr><td>-ar</td><td>-ando</td><td>hablar → habl<b>ando</b></td></tr>
    <tr><td>-er / -ir</td><td>-iendo</td><td>comer → com<b>iendo</b> · vivir → viv<b>iendo</b></td></tr>
  </table>
  <p><b>estar + gerundio</b> = happening right now: <b>Estoy hablando</b> = I am speaking (at this moment). You already own estar: estoy, estás, está, estamos, vosotros estáis 🇪🇸 / ustedes están 🌎, están.</p>
  <p><b>Irregular gerunds to memorise:</b> leer → <b>leyendo</b> · dormir → <b>durmiendo</b> · pedir → <b>pidiendo</b> · decir → <b>diciendo</b> · oír → <b>oyendo</b> · venir → <b>viniendo</b>.</p>
  <div class="note">Careful: Spanish keeps the plain present for habits (<b>Trabajo en casa</b> todos los días) and reserves the continuous for THIS moment only (<b>Estoy trabajando</b> ahora mismo). Never swap tense just because a habit is also happening today.</div>
</section>

<section>
  <h2>40 · Hoy he hecho muchas cosas — el pretérito perfecto</h2>
  <table>
    <tr><td>yo</td><td>he</td><td>nosotros</td><td>hemos</td></tr>
    <tr><td>tú</td><td>has</td><td>vosotros 🇪🇸</td><td>habéis</td></tr>
    <tr><td>él / ella / usted</td><td>ha</td><td>ellos / ustedes</td><td>han</td></tr>
  </table>
  <p><b>Formula:</b> haber + participio. -ar → <b>-ado</b> (hablar → habl<b>ado</b>) · -er/-ir → <b>-ido</b> (comer → com<b>ido</b>, vivir → viv<b>ido</b>). Nothing goes between the two: <b>No he comido. ¿Has terminado?</b></p>
  <p><b>The eight rebel participles</b> — chant them: hacer → <b>hecho</b> · ver → <b>visto</b> · decir → <b>dicho</b> · escribir → <b>escrito</b> · poner → <b>puesto</b> · volver → <b>vuelto</b> · abrir → <b>abierto</b> · romper → <b>roto</b>.</p>
  <p><b>Life-experience &amp; today markers:</b> <b>ya</b> (already) · <b>todavía no</b> (not yet) · <b>nunca</b> (never) · <b>alguna vez</b> (ever, in questions): ¿Alguna vez has estado en Galicia? — Sí, una vez. / No, nunca.</p>
  <p><b>acabar de + infinitivo</b> = to have JUST done something: <b>Acabo de llegar.</b> Always the bare infinitive after acabar de, never a participle.</p>
  <div class="note">🇪🇸 España reaches for the perfecto with hoy, esta semana, últimamente — <b>Hoy he ido al banco.</b> 🌎 Latinoamérica prefers the simple past even for today — <b>Hoy fui al banco.</b> Both are correct Spanish; this course follows the España habit.</div>
</section>

<section>
  <h2>41 · Ayer caminé — el pretérito indefinido</h2>
  <table>
    <tr><th></th><th>-ar caminar</th><th>-er comer</th><th>-ir salir</th></tr>
    <tr><td>yo</td><td>caminé</td><td>comí</td><td>salí</td></tr>
    <tr><td>tú</td><td>caminaste</td><td>comiste</td><td>saliste</td></tr>
    <tr><td>él / ella / usted</td><td>caminó</td><td>comió</td><td>salió</td></tr>
    <tr><td>nosotros</td><td>caminamos</td><td>comimos</td><td>salimos</td></tr>
    <tr><td>vosotros 🇪🇸</td><td>caminasteis</td><td>comisteis</td><td>salisteis</td></tr>
    <tr><td>ellos / ustedes</td><td>caminaron</td><td>comieron</td><td>salieron</td></tr>
  </table>
  <p><b>The accent IS the meaning:</b> camino (I walk) vs <b>caminé</b> (I walked); caminó = he/she walked. <b>Nosotros trap:</b> caminamos means both "we walk" and "we walked" — only the time marker tells you which.</p>
  <p><b>Yo-form spelling guards</b> (the sound never changes, only the spelling): -gar → <b>llegué, pagué</b> · -car → <b>busqué</b> · -zar → <b>empecé</b>. Every other person stays plain: llegaste, pagó, buscamos, empezaron.</p>
  <p><b>3rd-person-only changes:</b> vowel-before-ending verbs take <b>y</b> — leer → <b>leyó, leyeron</b>; oír → <b>oyó, oyeron</b>. -ir stem-changers shift only in 3rd person — pedir → <b>pidió, pidieron</b>; dormir → <b>durmió, durmieron</b>. Yo and tú stay regular: pedí, pediste.</p>
  <div class="note">Markers that call the indefinido: <b>ayer, anoche, la semana pasada, el año pasado, en 2020</b> — a closed, finished time. For anything still inside today, España prefers the perfecto (section 40): <b>hoy he caminado</b>, not <b>hoy caminé</b>.</div>
</section>

<section>
  <h2>42 · Fui, estuve, tuve — los reyes irregulares</h2>
  <table>
    <tr><th></th><th>ser / ir</th><th>estar</th><th>tener</th><th>hacer</th></tr>
    <tr><td>yo</td><td>fui</td><td>estuve</td><td>tuve</td><td>hice</td></tr>
    <tr><td>tú</td><td>fuiste</td><td>estuviste</td><td>tuviste</td><td>hiciste</td></tr>
    <tr><td>él / ella / usted</td><td>fue</td><td>estuvo</td><td>tuvo</td><td>hizo</td></tr>
    <tr><td>nosotros</td><td>fuimos</td><td>estuvimos</td><td>tuvimos</td><td>hicimos</td></tr>
    <tr><td>ellos / ustedes</td><td>fueron</td><td>estuvieron</td><td>tuvieron</td><td>hicieron</td></tr>
  </table>
  <p><b>ser and ir share ONE past:</b> context decides — <b>fui</b> a Madrid (went) vs el viaje <b>fue</b> largo (was). None of these irregulars carry a written accent — unlike caminé, caminó.</p>
  <p><b>More kings, same no-accent rule:</b> poder → <b>pude, pudo, pudieron</b> · poner → <b>puse, puso</b> · venir → <b>vine, vino, vinieron</b> · querer → <b>quise, quiso</b> · decir → <b>dije, dijo, dijeron</b> (never dijieron).</p>
  <p><b>Excuse nuance:</b> <b>no pude</b> = I couldn't · <b>quise</b> venir = I tried/meant to · <b>no quise</b> = I refused. A whole apology in three verbs: <b>tuve un imprevisto, no pude salir, quise llamar pero no pude.</b></p>
  <div class="note"><b>Biography formula:</b> nací en... (nacer is regular) · me mudé a... · fui a... · estuve en... — four verbs, a whole life story.</div>
</section>

<section>
  <h2>43 · Cuando era niño — el imperfecto</h2>
  <table>
    <tr><th></th><th>-ar jugar</th><th>-er/-ir comer / vivir</th><th>ser</th><th>ir</th><th>ver</th></tr>
    <tr><td>yo / él / usted</td><td>jugaba</td><td>comía / vivía</td><td>era</td><td>iba</td><td>veía</td></tr>
    <tr><td>nosotros</td><td>jugábamos</td><td>comíamos / vivíamos</td><td>éramos</td><td>íbamos</td><td>veíamos</td></tr>
  </table>
  <p><b>Only three irregulars in the whole tense:</b> ser → era, ir → iba, ver → veía — everything else is 100% regular, with NO stem changes ever. Note: yo and él/ella/usted always share the same form (jugaba, comía, era) — context tells you who.</p>
  <p><b>Core use — repeated habits:</b> <b>De pequeño jugaba al fútbol todos los días.</b> <b>soler + infinitivo</b> in the imperfecto = used to: <b>Solía levantarme tarde.</b></p>
  <p><b>Painting the scene:</b> <b>había</b> = there was/were (hay's past, singular or plural) · <b>era</b> (identity) · <b>tenía</b> (features) · <b>estaba</b> (location/state): <b>La casa era antigua, tenía un balcón y estaba cerca del río.</b> Weather too: <b>hacía frío, llovía, nevaba.</b></p>
  <div class="note"><b>antes + imperfecto, ahora + presente</b> contrasts then and now: <b>Antes fumaba, ahora no fumo.</b> <b>ya no</b> = no longer · <b>todavía</b> = still. Note: <b>la gente</b> takes a singular verb — <b>la gente escribía cartas.</b></div>
</section>

<section>
  <h2>44 · Los tres pasados — background, event o impacto en el hoy</h2>
  <table>
    <tr><th>Tense</th><th>Use</th><th>Markers</th></tr>
    <tr><td>perfecto (he comido)</td><td>today, recent, life experience</td><td>hoy, esta semana, ya, alguna vez</td></tr>
    <tr><td>indefinido (comí)</td><td>a finished, completed event</td><td>ayer, anoche, en 2020, de repente</td></tr>
    <tr><td>imperfecto (comía)</td><td>background, habit, description</td><td>antes, todos los días, mientras, de niño</td></tr>
  </table>
  <p><b>The classic weave — scene then event:</b> <b>Caminaba</b> tranquilo cuando, de repente, <b>vi</b> la catedral. Self-test: "what WAS HAPPENING?" → imperfecto; "what HAPPENED next?" → indefinido.</p>
  <p><b>Storyteller's glue:</b> <b>primero → luego/después → entonces → al final</b> (sequence) · <b>mientras</b> (while, parallel backgrounds) · <b>de repente</b> (suddenly, triggers the indefinido) · <b>sin embargo</b> (however) · <b>además</b> (besides) · <b>así que</b> (so, therefore).</p>
  <p><b>Duration and "since when":</b> <b>desde</b> + date (vivo aquí <b>desde</b> 2023) · <b>desde hace</b> + duration, with the PRESENT tense (estudio español <b>desde hace</b> dos años) · same idea, flipped: <b>hace dos años que</b> estudio español · <b>llevar + gerundio</b>: <b>llevo</b> dos años <b>estudiando</b> español.</p>
  <div class="note">Careful: <b>hace dos años</b> ALONE (no que, no desde) means two years AGO, a plain past marker — <b>llegué hace dos años</b>, not an ongoing duration.</div>
</section>

<section>
  <h2>45 · Lo, la, le, se lo — los pronombres de objeto</h2>
  <table>
    <tr><th></th><th>direct (it / him / her / them)</th><th>indirect (to me / him / her / them)</th></tr>
    <tr><td>sg.</td><td>lo, la</td><td>le</td></tr>
    <tr><td>pl.</td><td>los, las</td><td>les</td></tr>
  </table>
  <p><b>Direct object</b> replaces the thing already mentioned, BEFORE the conjugated verb: ¿Tienes el jersey? — Sí, <b>lo</b> tengo. ¿Ves la tarta? — Sí, <b>la</b> veo.</p>
  <p><b>Indirect object</b> = who you do it FOR/TO: <b>Le</b> compré un regalo. Le/les is ambiguous, so Spanish loves clarifying AND keeping the pronoun: <b>Le</b> di el libro <b>a Juan</b> (never just "di el libro a Juan").</p>
  <p><b>Golden rule for both together:</b> indirect first, direct second, and <b>le/les → se</b> before lo/la/los/las — never "le lo". Le di el recibo → <b>Se lo di.</b></p>
  <p><b>Placement:</b> before the conjugated verb (<b>Te lo</b> doy) OR attached to an infinitive/gerundio with a written accent: voy a <b>dárselo</b>, estoy <b>comprándolo</b> (= lo estoy comprando — both positions are correct).</p>
  <div class="note">Escape hatch, always legal: repeat the noun (Conozco a Juan) or use <b>para + person</b> (¿Esto es para mí?).</div>
</section>

<section>
  <h2>46 · Más... que, tan... como, el mejor — comparar y exagerar</h2>
  <table>
    <tr><th></th><th>form</th><th>example</th></tr>
    <tr><td>more / -er... than</td><td>más... que</td><td>más barato que aquel</td></tr>
    <tr><td>less... than</td><td>menos... que</td><td>menos caro que ese</td></tr>
    <tr><td>as... as (adjective)</td><td>tan... como</td><td>tan bonito como Santiago</td></tr>
    <tr><td>as much as (verb)</td><td>tanto como</td><td>no gasto tanto como tú</td></tr>
    <tr><td>the most...</td><td>el/la más + adj. (+ de)</td><td>el mejor bar de la ciudad</td></tr>
  </table>
  <p><b>Four irregulars</b> skip más/menos entirely: <b>mejor / peor</b> (better/worse, best/worst) · <b>mayor / menor</b> = older/younger (people) — for size, prefer más grande / más pequeño.</p>
  <p><b>-ísimo</b> = extremely, replacing muy: caro → <b>carísimo</b>, bueno → <b>buenísimo</b>. Before a number, use <i>de</i>, not que: cuesta más <b>de</b> veinte euros.</p>
  <div class="note">The trap: <b>muy</b> + adjective (muy caro) vs <b>mucho</b> + noun or after a verb (mucha gente, me gusta mucho) — never "muy mucho".</div>
</section>

<section>
  <h2>47 · Toma, tome, no comas — el imperativo</h2>
  <table>
    <tr><th></th><th>tú afirmativo</th><th>usted afirmativo</th><th>tú negativo</th></tr>
    <tr><td>-ar hablar</td><td>habla</td><td>hable</td><td>no hables</td></tr>
    <tr><td>-er comer</td><td>come</td><td>coma</td><td>no comas</td></tr>
    <tr><td>-ir abrir</td><td>abre</td><td>abra</td><td>no abras</td></tr>
  </table>
  <p><b>Affirmative tú</b> = the él/ella present form (habla, come, abre). <b>Affirmative usted</b> swaps the vowel: -ar → -e, -er/-ir → -a. <b>Negative tú</b> = the usted form + s: no hables, no comas.</p>
  <p><b>Eight famous tú irregulars:</b> haz (hacer), ven (venir), pon (poner), di (decir), sal (salir), ten (tener), ve (ir), sé (ser). Stem changes survive: <b>duerme, vuelve, pide</b>.</p>
  <p><b>Pronoun placement flips with the mood:</b> attached AFTER an affirmative command (with an accent to keep the stress) — <b>tómalo</b>, <b>dígame</b>, <b>póngase</b> — but BEFORE a negative one — <b>no lo tomes</b>, <b>no te preocupes</b>.</p>
  <div class="note">Usted irregulars follow the yo-stem: <b>haga, venga, ponga, diga, salga, tenga, vaya</b>. And the negative tú of these matches too: no hagas, no vengas, no vayas.</div>
</section>

<section>
  <h2>48 · Por, para y el futuro</h2>
  <p><b>PARA</b> looks forward: destination, purpose, deadline, recipient. <b>Salgo para Madrid</b> (destination) · <b>estudio para aprender</b> (purpose) · <b>es para el lunes</b> (deadline) · <b>un regalo para ti</b> (recipient).</p>
  <p><b>POR</b> looks at reason or path: cause, route, exchange, parts of the day. <b>Gracias por todo</b> (cause) · <b>paso por Pamplona</b> (route) · <b>lo compré por diez euros</b> (exchange) · <b>camino por la mañana</b> (time of day). Fixed chunks to learn as words: por favor, por fin, por eso, por ejemplo.</p>
  <table>
    <tr><th></th><th>form</th><th>example</th></tr>
    <tr><td>regular</td><td>infinitivo + -é, -ás, -á, -emos, -éis, -án</td><td>compraré, comerás, vivirá</td></tr>
    <tr><td>d-stems</td><td>drop the vowel, add d</td><td>tendré, pondré, saldré, vendré</td></tr>
    <tr><td>short stems</td><td>chop the ending</td><td>haré, diré</td></tr>
    <tr><td>vowel-drop</td><td>lose the e</td><td>podré, querré, sabré, habrá</td></tr>
  </table>
  <p><b>El futuro simple</b> uses ONE set of endings for -ar/-er/-ir verbs — the accent on the ending is what makes it future: hablo (now) vs hablará (he will speak). <b>Habrá</b> = the future of hay: <b>Mañana habrá sol. Habrá tormenta.</b></p>
  <div class="note">In everyday speech <b>voy a + infinitivo</b> and the futuro simple both work for plans — Spaniards mix them freely. The futuro simple leans slightly more formal: promises, predictions, weather forecasts.</div>
</section>

<section>
  <h2>49 · Me duele todo — sentimientos y opiniones</h2>
  <p><b>Doler</b> works exactly like gustar: the thing that hurts is the subject. One thing → <b>duele</b>; several → <b>duelen</b>: <b>me duele</b> la cabeza / <b>me duelen</b> los pies. Same pronoun set: me, te, le, nos, os, les. Body parts take the article, never a possessive — never "mi cabeza".</p>
  <table>
    <tr><th>Feeling tool</th><th>Use for</th><th>Example</th></tr>
    <tr><td>estar + adjetivo</td><td>how you are right now</td><td>estoy cansado, estás nervioso</td></tr>
    <tr><td>ponerse + adjetivo</td><td>a sudden change</td><td>me pongo nervioso, se puso triste</td></tr>
    <tr><td>sentirse (e→ie)</td><td>to feel</td><td>me siento orgulloso, se siente sola</td></tr>
    <tr><td>tener + sustantivo</td><td>fixed feelings</td><td>tengo miedo, tengo ganas de dormir</td></tr>
  </table>
  <p><b>Opinions:</b> <b>creo que / pienso que / me parece que</b> + the normal indicative: creo que el español es fácil. <b>estar de acuerdo (con)</b> = to agree · <b>tener razón</b> = to be right · <b>depende de</b> = it depends on.</p>
  <div class="note"><b>porque</b> gives a reason; <b>aunque</b> admits a contrast (although): no salgo <b>porque</b> llueve · salgo <b>aunque</b> llueve. Soft disagreement: sí, pero... · a mí me parece que no.</div>
</section>

<section>
  <h2>50 · The A2 leap — what changed</h2>
  <p>A1 gave you the present, ser/estar/tener, and a handful of frozen past chunks (fui, caminé, estuve). A2 gave you the whole engine of time and nuance behind them.</p>
  <table>
    <tr><th>A1 could</th><th>A2 adds</th></tr>
    <tr><td>say what happens or happened once (caminé, llegué)</td><td>say what's happening right now (estoy caminando) and what you have done today (he caminado)</td></tr>
    <tr><td>use a few frozen past chunks</td><td>command all three pasts on purpose — perfecto, indefinido, imperfecto — and know exactly which one a story needs</td></tr>
    <tr><td>name things (el jersey, la tarta)</td><td>replace them with pronouns and stack two at once (lo compro → se lo compro)</td></tr>
    <tr><td>say things are cheap or expensive</td><td>compare and rank them (más barato que, el mejor, carísimo)</td></tr>
    <tr><td>give simple requests (por favor)</td><td>command and advise directly, both ways (toma, no tomes, tome, tómelo)</td></tr>
    <tr><td>use ir a + infinitivo for tomorrow</td><td>reach for a true future tense (compraré, habrá, tendrás)</td></tr>
    <tr><td>describe things as caro/barato</td><td>untangle por vs para for reason, route, purpose and destination</td></tr>
    <tr><td>say estoy cansado</td><td>name pain (me duele), sudden change (me puse triste) and hold an opinion (creo que, no estoy de acuerdo)</td></tr>
  </table>
  <p class="flagline">One hundred and twelve days, three past tenses, one future, and a full Camino told start to finish in your own words — B1 is next, and it's mostly more of this, spoken longer and read for real.</p>
</section>

`
};
