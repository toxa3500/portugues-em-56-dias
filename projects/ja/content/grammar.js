// Grammar compendium content: Japanese — 37 printable sections (verbatim HTML), spanning the full course days 1–56.
// The engine injects `html` into the two-column layout; keep <section>/<table> structure.
// WRITING CONVENTION (iron rule, same as every ja content file): Japanese is DISPLAYED
// in kana (hiragana + katakana, never kanji), always paired with romaji — こんにちは
// (konnichiwa) — and an English gloss. Romaji style: Hepburn without macrons, long
// vowels spelled kana-faithfully (arigatou, kyuu, koohii, keeki); particles as
// pronounced (wa / o / e). Single variant (polite desu/masu) — no {a||b} tokens.
// Everything here comes from projects/ja/syllabus.md, days 1–56 — nothing ahead.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.grammar = {
  eyebrow: 'Companion to «Nihongo in 56 Days» · every particle and pattern from weeks 1–8 on one page',
  h1em: 'the glance-at-it page',
  sub: 'Kana first, romaji beside it, English after — exactly like the course. Print it, fold it, keep it next to your ocha: this is your whole 56-day foundation.',
  html: `

<section>
  <h2>1 · How Japanese sounds</h2>
  <table>
    <tr><th>Rule</th><th>What it means</th><th>Example</th></tr>
    <tr><td>5 pure vowels</td><td>a i u e o — always the same, "a" as in father, never gliding</td><td>あお、いえ — every syllable ends in a vowel or n</td></tr>
    <tr><td>mora rhythm</td><td>equal-length beats; one kana = one beat</td><td>ありがとう (arigatou) = a-ri-ga-to-u, five even beats; こんにちは = ko-n-ni-chi-wa (ん is its own beat)</td></tr>
    <tr><td>long vowels</td><td>held one FULL extra beat — they can change meaning, respect them</td><td>おはよう (ohayou) · さようなら (sayounara) · べんきょう (benkyou)</td></tr>
    <tr><td>ー in katakana</td><td>the long dash just stretches the vowel one beat</td><td>コーヒー (koohii) = ko-o-hi-i · ケーキ (keeki) · ジュース (juusu) · ラーメン (raamen)</td></tr>
    <tr><td>tapped r</td><td>a light tongue tap between English r and l</td><td>ろく (roku) · りんご (ringo) · ラーメン (raamen)</td></tr>
    <tr><td>small っ</td><td>a one-beat pause before the next consonant</td><td>いらっしゃいませ (irasshaimase)</td></tr>
    <tr><td>small ゃ・ゅ・ょ</td><td>glue onto the previous kana as ONE beat, not a beat of their own</td><td>きゅう (kyuu) = kyu-u, two beats · おちゃ (ocha) = o-cha, two beats</td></tr>
  </table>
  <p class="flagline">Old-spelling alert: こんにちは (konnichiwa) and こんばんは (konbanwa) END in the letter は — but that は is pronounced <b>wa</b>. Same letter as the topic particle (section 13).</p>
</section>

<section>
  <h2>2 · Kana, romaji &amp; how you type answers</h2>
  <p><b>Hiragana</b> is the native syllabary — 46 letters, one letter = one beat (small ゃ・ゅ・ょ combine with the letter before them into one beat: おちゃ = o-cha, two beats): ほん (hon), みず (mizu), おちゃ (ocha). <b>Katakana</b> is its twin used for foreign loanwords: ペン (pen), コーヒー (koohii), ポーランド (poorando), ティーシャツ (tiishatsu). This course shows every word in kana + romaji and uses <b>no kanji at all</b>.</p>
  <p><b>Your job:</b> READ the kana out loud (your eyes are learning too), lean on the romaji as training wheels, and <b>type every answer in romaji</b> (Latin letters).</p>
  <div class="note"><b>Romaji house style:</b> long vowels spelled as the kana spells them — ありがとう = arigato<b>u</b>, きゅう = kyu<b>u</b>, コーヒー = k<b>oo</b>hii, ケーキ = k<b>ee</b>ki. Particles typed as pronounced: は = <b>wa</b>, を = <b>o</b>.</div>
</section>

<section>
  <h2>3 · Greetings &amp; goodbyes — the daily frame</h2>
  <table>
    <tr><th>When</th><th>Say</th></tr>
    <tr><td>morning</td><td>おはようございます (ohayou gozaimasu)</td></tr>
    <tr><td>noon / afternoon</td><td>こんにちは (konnichiwa)</td></tr>
    <tr><td>evening</td><td>こんばんは (konbanwa)</td></tr>
    <tr><td>before sleep</td><td>おやすみなさい (oyasuminasai)</td></tr>
  </table>
  <p><b>Courtesy set:</b> はい (hai) = yes · いいえ (iie) = no · ありがとうございます (arigatou gozaimasu) = thank you (polite). Hear ありがとうございます answered with いいえ、いいえ (iie, iie) — literally "no, no" = <b>not at all!</b></p>
  <p><b>Sorry, twice:</b> すみません (sumimasen) = excuse me / sorry / may-I-get-your-attention (the all-purpose one) · ごめんなさい (gomennasai) = I'm sorry (a real apology).</p>
  <p><b>The goodbye chain:</b> じゃ、また (ja, mata) = see you → また あした (mata ashita) = see you tomorrow → さようなら (sayounara) = goodbye (formal / for longer).</p>
</section>

<section>
  <h2>4 · The desu sentence: X は Y です</h2>
  <p>The workhorse of week 1: <b>[topic] は [thing] です</b> — です (desu) ≈ polite am/is/are, and it comes LAST.</p>
  <table>
    <tr><td>わたしは アンナ です (watashi wa anna desu)</td><td>I am Anna</td></tr>
    <tr><td>たなかさんは にほんじん です (tanaka-san wa nihon-jin desu)</td><td>Tanaka-san is Japanese</td></tr>
    <tr><td>これは ほん です (kore wa hon desu)</td><td>this is a book</td></tr>
  </table>
  <p><b>The self-intro script (bow slightly on the last line):</b> はじめまして (hajimemashite) → わたしは 〜 です → nationality → どうぞよろしくおねがいします (douzo yoroshiku onegaishimasu) — literally "please be good to me", the glue of Japanese politeness.</p>
  <p><b>Nationality</b> = country + じん (jin): ポーランドじん (poorando-jin) = Polish · にほんじん (nihon-jin) = Japanese · アメリカじん (amerika-jin) · イギリスじん (igirisu-jin).</p>
  <div class="note"><b>〜さん (san)</b> = Mr/Ms, on OTHER people's names only — never on your own. わたしは アンナ です, not <s>アンナさん です</s>.</div>
</section>

<section>
  <h2>5 · Questions: the magic か (ka)</h2>
  <p>か (ka) at the end turns ANY statement into a question — no word-order change, nothing else moves:</p>
  <table>
    <tr><td>げんきです (genki desu) = I'm fine</td><td>→ おげんきですか (ogenki desu ka) = how are you?</td></tr>
    <tr><td>アンナさんは ポーランドじん です</td><td>→ アンナさんは ポーランドじん ですか (…desu ka) = is Anna Polish?</td></tr>
  </table>
  <p><b>Question words you own:</b> なん (nan) = what → これは なん ですか (kore wa nan desu ka) · だれ (dare) = who → だれが せんせい ですか (dare ga sensei desu ka — question words take が!) · いくら (ikura) = how much → これは いくらですか (kore wa ikura desu ka).</p>
  <p><b>The lazy bounce-back:</b> name + さんは？ with rising tone = and you? — アンナさんは？ (anna-san wa?). Same trick for things: それは？ (sore wa?) = and that?</p>
  <div class="note">The <b>o-</b> in おげんきですか is a politeness prefix aimed at the OTHER person's health — you answer plain: はい、げんきです (hai, genki desu). You've met o- before: おちゃ (ocha).</div>
</section>

<section>
  <h2>6 · これ・それ・あれ — the three distance zones</h2>
  <table>
    <tr><th>Word</th><th>Zone</th><th>Example</th></tr>
    <tr><td>これ (kore)</td><td>this — near ME</td><td>これは おちゃ です (kore wa ocha desu)</td></tr>
    <tr><td>それ (sore)</td><td>that — near YOU</td><td>それは ペン です (sore wa pen desu)</td></tr>
    <tr><td>あれ (are)</td><td>that — over THERE, far from both</td><td>あれは ほん です (are wa hon desu)</td></tr>
  </table>
  <p><b>Ask:</b> これは なん ですか (kore wa nan desu ka) = what is this?</p>
  <div class="note"><b>Watch the flip:</b> you ask これは？ about the thing in YOUR hand — the other person answers それは… because from their side it's near YOU. — これは なん ですか。 — <b>それ</b>は おちゃ です。</div>
</section>

<section>
  <h2>7 · Numbers 0–99 — the counting machine</h2>
  <table>
    <tr><td>0</td><td>ゼロ (zero) / れい (rei)</td><td>5</td><td>ご (go)</td></tr>
    <tr><td>1</td><td>いち (ichi)</td><td>6</td><td>ろく (roku)</td></tr>
    <tr><td>2</td><td>に (ni)</td><td>7</td><td>なな (nana) — also shichi</td></tr>
    <tr><td>3</td><td>さん (san)</td><td>8</td><td>はち (hachi)</td></tr>
    <tr><td>4</td><td>よん (yon) — also shi</td><td>9</td><td>きゅう (kyuu) — also ku</td></tr>
  </table>
  <p><b>10</b> = じゅう (juu), and past ten it's pure math: 11 = じゅういち (juuichi, 10+1) · 20 = にじゅう (nijuu, 2×10) · 21 = にじゅういち (nijuuichi) · 42 = よんじゅうに (yonjuuni) · 99 = きゅうじゅうきゅう (kyuujuukyuu). Ten minutes of practice buys you every number to 99.</p>
  <p class="flagline">4, 7 and 9 have second readings (shi, shichi, ku) — you'll HEAR them, but default to <b>yon / nana / kyuu</b>, which work everywhere. Phone numbers are read digit by digit.</p>
</section>

<section>
  <h2>8 · The not-sentence: じゃありません</h2>
  <p>The polite negative of です is <b>じゃありません (ja arimasen)</b>:</p>
  <table>
    <tr><td>わたしは せんせい じゃありません (watashi wa sensei ja arimasen)</td><td>I am not a teacher</td></tr>
    <tr><td>アンナさんは にほんじん じゃありません</td><td>Anna is not Japanese</td></tr>
    <tr><td>コーヒーは すきじゃありません (koohii wa suki ja arimasen)</td><td>I don't like coffee</td></tr>
  </table>
  <div class="note">You may also hear the more formal twin <b>ではありません (dewa arimasen)</b> — same meaning, both accepted.</div>
</section>

<section>
  <h2>9 · は vs が — the division of labour</h2>
  <p><b>は (wa)</b> = "as for X…" — marks the KNOWN topic you're commenting on. <b>が (ga)</b> = the pointer — points AT the new or asked-about thing.</p>
  <table>
    <tr><td>わたし<b>は</b> がくせい です</td><td>as for me — I'm a student (topic)</td></tr>
    <tr><td>だれ<b>が</b> せんせい ですか (dare ga sensei desu ka)</td><td>WHO is the teacher? — question words take が</td></tr>
    <tr><td>たなかさん<b>が</b> せんせい です</td><td>TANAKA-san is (the teacher) — the answer keeps が: it's the pointed-at news</td></tr>
    <tr><td>コーヒー<b>が</b> すきです (koohii ga suki desu)</td><td>the liked thing takes が (section 11)</td></tr>
  </table>
  <div class="note"><b>は steals the stage in negatives:</b> the disliked thing often flips to は — ラーメン<b>は</b> すきじゃありません; and so does the un-eaten object — ごはん<b>は</b> たべません (section 10).</div>
</section>

<section>
  <h2>10 · First verbs — the ます machine</h2>
  <p><b>Verbs come LAST. Always.</b> Polite present = 〜ます (masu) — and it covers present AND future in one form. Negative: swap to 〜ません (masen).</p>
  <table>
    <tr><th>Verb</th><th>= do</th><th>= don't</th></tr>
    <tr><td>たべます (tabemasu) eat</td><td>パンを たべます</td><td>ごはんは たべません</td></tr>
    <tr><td>のみます (nomimasu) drink</td><td>おちゃを のみます</td><td>みずは のみません</td></tr>
    <tr><td>みます (mimasu) see/watch · ききます (kikimasu) listen · いきます (ikimasu) go</td><td colspan="2">same pattern — 〜ます / 〜ません</td></tr>
    <tr><td>します (shimasu) do → べんきょうします (benkyou shimasu) study</td><td colspan="2">にほんごを べんきょうします</td></tr>
  </table>
  <p><b>を (o)</b> marks the object — written を, said and typed <b>o</b>: おちゃ<b>を</b> のみます (ocha o nomimasu) = I drink tea.</p>
  <div class="note"><b>Drop わたしは when obvious:</b> にほんごを べんきょうします already means "I study Japanese". Saying わたしは every time sounds like a robot filling in a form.</div>
</section>

<section>
  <h2>11 · Likes &amp; describing: すきです + adjectives</h2>
  <p><b>X が すきです (X ga suki desu)</b> = I like X — the liked thing takes が: コーヒーが すきです. Negative: すきじゃありません (suki ja arimasen), and the disliked thing often flips to は: ラーメンは すきじゃありません. Ask with か: すしが すきですか (sushi ga suki desu ka).</p>
  <p><b>Adjective + です</b> describes things:</p>
  <table>
    <tr><td>おいしい (oishii)</td><td>delicious</td><td>おいしいです！</td></tr>
    <tr><td>たかい (takai)</td><td>expensive</td><td>たかいですね</td></tr>
    <tr><td>やすい (yasui)</td><td>cheap</td><td>やすいですね！</td></tr>
    <tr><td>おおきい (ookii) / ちいさい (chiisai)</td><td>big / small</td><td>おおきいですね</td></tr>
  </table>
  <p><b>とても (totemo)</b> = very, goes in front: とても おいしいです · ラーメンが とても すきです. <b>ね (ne)</b> at the end = "right? / isn't it" — the agreement-seeking softener you'll hear constantly: たかいですね！</p>
</section>

<section>
  <h2>12 · Café &amp; shop — the transaction script</h2>
  <table>
    <tr><th>You hear</th><th>You say</th></tr>
    <tr><td>いらっしゃいませ！ (irasshaimase) — welcome! (staff only; no reply needed, just smile)</td><td>コーヒーと ケーキを ください (koohii to keeki o kudasai)</td></tr>
    <tr><td>はい。ごひゃくえん です (gohyaku en desu) — 500 yen</td><td>どうぞ (douzo) = here you are — handing the money</td></tr>
    <tr><td>ありがとうございます！</td><td>(walk away caffeinated and victorious)</td></tr>
  </table>
  <p><b>〜を ください (o kudasai)</b> = please give me…: コーヒーを ください. Point-and-buy anywhere in Japan: <b>これを ください (kore o kudasai)</b>. <b>と (to)</b> = and, between nouns: パンと みず.</p>
  <p><b>Ask the price:</b> いくらですか (ikura desu ka) — of a specific thing: これは いくらですか. <b>Do you have…?</b> 〜は ありますか (wa arimasu ka): かばんは ありますか — あります (arimasu) = there is / the shop has.</p>
  <p><b>Prices in えん (en):</b> ひゃく (hyaku) = 100 · にひゃくえん (nihyaku en) = 200 yen · ごひゃくえん (gohyaku en) = 500 yen · せんえん (sen en) = 1000 yen · にせんえん (nisen en) = 2000 yen. Stick to friendly round prices for now — the irregular hundreds (300, 600, 800) come later.</p>
</section>

<section>
  <h2>13 · Particle cheat sheet — six little hinges</h2>
  <table>
    <tr><th>Particle</th><th>Said</th><th>Job</th><th>Example</th></tr>
    <tr><td>は</td><td>wa</td><td>topic — "as for…"</td><td>わたしは がくせい です</td></tr>
    <tr><td>が</td><td>ga</td><td>pointer — asked-about / news / liked thing</td><td>だれが？ · たなかさんが せんせい です · すしが すきです</td></tr>
    <tr><td>を</td><td>o</td><td>object of a verb; also 〜を ください</td><td>おちゃを のみます · これを ください</td></tr>
    <tr><td>か</td><td>ka</td><td>spoken question mark</td><td>おげんきですか · いくらですか</td></tr>
    <tr><td>と</td><td>to</td><td>and — between nouns</td><td>コーヒーと ケーキ</td></tr>
    <tr><td>ね</td><td>ne</td><td>right? / isn't it — softener</td><td>たかいですね</td></tr>
  </table>
  <p><b>Sticky suffixes:</b> 〜さん (san) = Mr/Ms — never on yourself · 〜じん (jin) = person from… (ポーランドじん) · 〜えん (en) = yen.</p>
  <p class="flagline">Word order survival rule: topic first, verb (or です) LAST, particles glued to the word BEFORE them. Everything else is negotiable.</p>
</section>

<section>
  <h2>14 · The rescue kit (memorize forever)</h2>
  <p><b>すみません (sumimasen)</b> — opens every rescue: sorry / excuse me / may I ask · <b>これは なん ですか (kore wa nan desu ka)</b> = what is this? · <b>〜は ありますか (wa arimasu ka)</b> = do you have…? · <b>いくらですか (ikura desu ka)</b> = how much? · <b>おねがいします (onegaishimasu)</b> = please (when requesting) · <b>ありがとうございます</b> — and if it all goes wrong: <b>ごめんなさい (gomennasai)</b>.</p>
  <p>These seven run every scene in this course — the café, the shop, the elevator, the konbini. Overlearn them: out loud, twice through, faster the second time. がんばって — ganbatte!</p>
</section>

<section><h2>15 · あります・います — there is: things vs living beings</h2><p>Two verbs of existence: <b>あります (arimasu)</b> for THINGS, <b>います (imasu)</b> for people and animals. The existing thing takes <b>が</b>, the place takes <b>に (ni)</b>: PLACE に THING が あります.</p><table><tr><td>へやに テレビが あります (heya ni terebi ga arimasu)</td><td>there is a TV in the room</td></tr><tr><td>へやに せんせいが います (heya ni sensei ga imasu)</td><td>there is a teacher in the room</td></tr><tr><td>ねこが います (neko ga imasu) · ほんが あります (hon ga arimasu)</td><td>cat → います, book → あります — sort every noun into its verb</td></tr><tr><td>いぬは いません (inu wa imasen) · テレビは ありません (terebi wa arimasen)</td><td>negatives — what is absent usually takes は</td></tr></table><p><b>The place-word family:</b> ここ (koko) = here · そこ (soko) = there, near you · あそこ (asoko) = over there · どこ (doko) = where — the location cousins of これ・それ・あれ.</p><p><b>Ask where:</b> ほんは どこに ありますか (hon wa doko ni arimasu ka) — a thing you already know about becomes the topic with は. Answer short: あそこに あります (asoko ni arimasu). <b>Ask who:</b> だれが いますか (dare ga imasu ka) — question words take が.</p><div class='note'>You met あります in the shop (section 12: かばんは ありますか). This is the same verb wearing its full grammar: が for the thing, に for the place.</div></section>

<section><h2>16 · うえ・した・なか — position words with の</h2><p>Position words are NOUNS. Link them to a thing with の, then add に: <b>THING は PLACE の POSITION に あります・います</b>.</p><table><tr><th>Word</th><th>Means</th><th>Example</th></tr><tr><td>うえ (ue)</td><td>top / on</td><td>つくえの うえに (tsukue no ue ni) = on the desk</td></tr><tr><td>した (shita)</td><td>under</td><td>いすの したに (isu no shita ni) = under the chair</td></tr><tr><td>なか (naka)</td><td>inside</td><td>かばんの なかに (kaban no naka ni) = in the bag</td></tr><tr><td>となり (tonari)</td><td>next to</td><td>まどの となりに (mado no tonari ni)</td></tr><tr><td>ちかく (chikaku)</td><td>near</td><td>テレビの ちかくに (terebi no chikaku ni)</td></tr><tr><td>まえ (mae) · うしろ (ushiro)</td><td>in front of · behind</td><td>ドアの まえに (doa no mae ni)</td></tr></table><p><b>Full sentences:</b> ほんは つくえの うえに あります (hon wa tsukue no ue ni arimasu) = the book is on the desk · ねこは いすの したに います (neko wa isu no shita ni imasu) — living beings keep います.</p><p><b>Q &amp; A:</b> けいたいは どこに ありますか (keitai wa doko ni arimasu ka) → かばんの なかに あります (kaban no naka ni arimasu).</p></section>

<section><h2>17 · の — possession and the family words</h2><p><b>の (no)</b> glues owner to thing — owner の thing: わたしの はは (watashi no haha) = my mother · ちちの ほん (chichi no hon) = my father's book. It chains, read left to right: わたしの ははの かばん (watashi no haha no kaban) = my mother's bag.</p><table><tr><td>ちち (chichi)</td><td>my father</td><td>はは (haha)</td><td>my mother</td></tr><tr><td>あに (ani)</td><td>my older brother</td><td>あね (ane)</td><td>my older sister</td></tr><tr><td>おとうと (otouto)</td><td>my younger brother</td><td>いもうと (imouto)</td><td>my younger sister</td></tr><tr><td>りょうしん (ryoushin)</td><td>my parents</td><td>きょうだい (kyoudai)</td><td>siblings — neutral, safe in questions</td></tr></table><p><b>&quot;I have…&quot; is literally &quot;exists&quot;:</b> あにが います (ani ga imasu) = I have an older brother · おとうとは いません (otouto wa imasen) = I don't have a younger brother · かぞくは にほんに います (kazoku wa nihon ni imasu) = my family is in Japan.</p><div class='note'>These humble words are for YOUR OWN family. Ask about someone else's with neutral きょうだい: きょうだいが いますか (kyoudai ga imasu ka) = do you have siblings?</div></section>

<section><h2>18 · も・と — also, and, together with</h2><p><b>も (mo)</b> = also / too — and it REPLACES は, が or を (never もを or もが): コーヒーを のみます。みず<b>も</b> のみます (mizu mo nomimasu) = I also drink water. Works with existence too: ねこが います。いぬ<b>も</b> います (inu mo imasu).</p><p><b>と (to)</b> has two jobs: <b>and</b> between nouns — パンと みず (pan to mizu); and <b>together with</b> a person — ともだちと たべます (tomodachi to tabemasu). Add いっしょに (isshoni) for emphasis: ともだちと いっしょに のみます.</p><table><tr><td>つくえの うえに パンと みずが あります</td><td>there is bread and water on the desk</td></tr><tr><td>コーヒーも あります (koohii mo arimasu)</td><td>there is also coffee</td></tr><tr><td>あねと がっこうへ いきます (ane to gakkou e ikimasu)</td><td>I go to school with my older sister</td></tr></table><div class='note'>と lists everything exactly and only joins nouns — no と between sentences. For linking sentences, それから arrives in section 25.</div></section>

<section><h2>19 · なんじですか — clock time</h2><table><tr><th>Piece</th><th>How it works</th></tr><tr><td>hours = number + じ (ji)</td><td>いちじ (ichiji) 1:00 · にじ (niji) 2:00 · さんじ (sanji) 3:00 · じゅうじ (juuji) 10:00</td></tr><tr><td>the three irregular hours</td><td>よじ (yoji) 4:00 · しちじ (shichiji) 7:00 · くじ (kuji) 9:00 — never yonji, nanaji or kyuuji</td></tr><tr><td>minutes = number + ふん／ぷん (fun / pun)</td><td>ごふん (gofun) 5 min · じゅっぷん (juppun) 10 min · じゅうごふん (juugofun) 15 min · さんじゅっぷん (sanjuppun) 30 min</td></tr><tr><td>はん (han) = half past</td><td>replaces the minutes: しちじはん (shichiji han) = 7:30</td></tr><tr><td>a.m. / p.m. go FIRST</td><td>ごぜん くじ (gozen kuji) = 9 a.m. · ごご ろくじはん (gogo rokuji han) = 6:30 p.m.</td></tr></table><p><b>Ask:</b> いま なんじですか (ima nanji desu ka) = what time is it now? Answer: いま さんじです (ima sanji desu). Extras: じかん (jikan) = time · とけい (tokei) = clock, watch.</p></section>

<section><h2>20 · 〜じに おきます — time-に and the routine verbs</h2><p>Attach <b>に (ni)</b> to a clock time to say WHEN something happens: しちじに おきます (shichiji ni okimasu) = I get up at 7 · じゅういちじに ねます (juuichiji ni nemasu) = I go to bed at 11. Ask: なんじに おきますか (nanji ni okimasu ka) = what time do you get up?</p><table><tr><td>おきます (okimasu) get up · ねます (nemasu) sleep</td><td>the frame of every day</td></tr><tr><td>はたらきます (hatarakimasu) work · べんきょうします (benkyou shimasu) study</td><td>くじに はたらきます (kuji ni hatarakimasu)</td></tr><tr><td>シャワーを あびます (shawaa o abimasu) take a shower</td><td>しちじはんに シャワーを あびます</td></tr></table><p>Time-に and object-を stack happily in one sentence: はちじに コーヒーを のみます (hachiji ni koohii o nomimasu) = at 8 I drink coffee.</p></section>

<section><h2>21 · ようび — days of the week and frequency</h2><table><tr><td>げつようび (getsuyoubi)</td><td>Monday</td><td>きんようび (kinyoubi)</td><td>Friday</td></tr><tr><td>かようび (kayoubi)</td><td>Tuesday</td><td>どようび (doyoubi)</td><td>Saturday</td></tr><tr><td>すいようび (suiyoubi)</td><td>Wednesday</td><td>にちようび (nichiyoubi)</td><td>Sunday</td></tr><tr><td>もくようび (mokuyoubi)</td><td>Thursday</td><td>しゅうまつ (shuumatsu)</td><td>weekend</td></tr></table><p><b>Ask the day:</b> きょうは なんようびですか (kyou wa nanyoubi desu ka) → きょうは げつようびです. A weekday takes に just like a clock time: げつようびに はたらきます (getsuyoubi ni hatarakimasu) = I work on Monday.</p><p><b>Frequency words take NO に</b> and go before the verb: まいにち (mainichi) every day · まいあさ (maiasa) every morning · まいばん (maiban) every night · ときどき (tokidoki) sometimes · よく (yoku) often. Combine everything: まいにち しちじに おきます (mainichi shichiji ni okimasu).</p></section>

<section><h2>22 · から・まで — from… to…</h2><p><b>から (kara)</b> = from, <b>まで (made)</b> = until. They attach straight onto the time — or the day:</p><table><tr><td>くじから ごじまで はたらきます (kuji kara goji made hatarakimasu)</td><td>I work from 9 to 5</td></tr><tr><td>げつようびから きんようびまで はたらきます</td><td>works with days too: Monday to Friday</td></tr><tr><td>がっこうは くじからです (gakkou wa kuji kara desu)</td><td>you may stop right after から or まで with です</td></tr><tr><td>ひるやすみは じゅうにじから いちじまでです (hiruyasumi wa juuniji kara ichiji made desu)</td><td>lunch break is from 12 to 1</td></tr></table><p><b>Ask a span:</b> しごとは なんじから なんじまでですか (shigoto wa nanji kara nanji made desu ka). <b>Schedule words:</b> しごと (shigoto) work · じゅぎょう (jugyou) class · かいぎ (kaigi) meeting · やすみ (yasumi) day off · ひるやすみ (hiruyasumi) lunch break.</p></section>

<section><h2>23 · いきます・きます・かえります — going places with に／へ</h2><p>Three movement verbs: <b>いきます (ikimasu)</b> go · <b>きます (kimasu)</b> come · <b>かえります (kaerimasu)</b> return, go home. The destination takes <b>に (ni)</b> or <b>へ</b> — written へ but pronounced and typed <b>e</b>: がっこうに いきます = がっこうへ いきます (gakkou e ikimasu). Both are correct.</p><table><tr><td>まいあさ はちじに かいしゃへ いきます (maiasa hachiji ni kaisha e ikimasu)</td><td>every morning at 8 I go to the office</td></tr><tr><td>ろくじに うちへ かえります (rokuji ni uchi e kaerimasu)</td><td>going home is かえります, not いきます</td></tr><tr><td>どこに いきますか (doko ni ikimasu ka)</td><td>where are you going?</td></tr></table><p><b>Places you now own:</b> かいしゃ (kaisha) office · えき (eki) station · スーパー (suupaa) supermarket · としょかん (toshokan) library · ジム (jimu) gym · うち (uchi) home.</p><p class='flagline'>The odd-spelling particle set is now complete: は = wa, を = o, へ = e — written one way, said another.</p></section>

<section><h2>24 · The four-form verb chart: ます・ません・ました・ませんでした</h2><table><tr><th>Form</th><th>Means</th><th>Example</th></tr><tr><td>〜ます (masu)</td><td>do / will do</td><td>たべます (tabemasu)</td></tr><tr><td>〜ません (masen)</td><td>don't</td><td>たべません (tabemasen)</td></tr><tr><td>〜ました (mashita)</td><td>did</td><td>たべました (tabemashita)</td></tr><tr><td>〜ませんでした (masendeshita)</td><td>didn't</td><td>たべませんでした (tabemasendeshita)</td></tr></table><p><b>Past time words go first:</b> きのう (kinou) yesterday · おととい (ototoi) the day before yesterday · せんしゅう (senshuu) last week · けさ (kesa) this morning · ゆうべ (yuube) last night — きのう コーヒーを のみました (kinou koohii o nomimashita).</p><p><b>The key question:</b> なにを しましたか (nani o shimashita ka) = what did you do? Yes/no answers echo the verb: のみましたか → いいえ、のみませんでした (iie, nomimasendeshita).</p><p><b>Negative intensifiers</b> — they ONLY pair with ません, never with plain ます: あまり (amari) = not much — テレビを あまり みません; ぜんぜん (zenzen) = not at all — おさけを ぜんぜん のみません (osake o zenzen nomimasen).</p><div class='note'><b>Two set patterns:</b> あいます (aimasu) = meet takes に, not を — ともだちに あいました (tomodachi ni aimashita); many activities are NOUN + を します — かいものを します (kaimono o shimasu) go shopping · そうじを します (souji o shimasu) clean · りょこうを します (ryokou o shimasu) take a trip.</div></section>

<section><h2>25 · で — where the action happens (vs に)</h2><p><b>PLACE + で + VERB</b> = where you DO something: レストランで たべました (resutoran de tabemashita) = I ate at a restaurant. Order: place で → object を → verb: カフェで コーヒーを のみました (kafe de koohii o nomimashita).</p><table><tr><td>こうえん<b>に</b> いきました (kouen ni ikimashita)</td><td>I went TO the park — に = destination</td></tr><tr><td>こうえん<b>で</b> おんがくを ききました (kouen de ongaku o kikimashita)</td><td>I listened to music IN the park — で = place of action</td></tr><tr><td>プールで およぎました (puuru de oyogimashita)</td><td>およぎます (oyogimasu) = swim</td></tr><tr><td>いえで テレビを みました (ie de terebi o mimashita)</td><td>at home = いえで (ie de)</td></tr></table><p><b>Weekend story glue:</b> しゅうまつに なにを しましたか (shuumatsu ni nani o shimashita ka) = what did you do on the weekend? · person + と = with: ともだちと えいがを みました (tomodachi to eiga o mimashita) · それから (sorekara) = and then, links sentences into a story · close with the chunk たのしかったです (tanoshikatta desu) = it was fun.</p><p class='flagline'>Rule of thumb: with いきます use に; with action verbs (たべます, のみます, みます, かいます…) use で.</p></section>

<section><h2>26 · い-adjectives — the full four-form grid</h2><table><tr><th>Form</th><th>Recipe</th><th>Example</th></tr><tr><td>is</td><td>〜いです</td><td>たかいです (takai desu)</td></tr><tr><td>is not</td><td>drop い → くないです</td><td>たかくないです (takakunai desu)</td></tr><tr><td>was</td><td>drop い → かったです</td><td>たかかったです (takakatta desu)</td></tr><tr><td>was not</td><td>drop い → くなかったです</td><td>たかくなかったです (takakunakatta desu)</td></tr></table><p><b>The one irregular — いい (ii, good):</b> よくないです (yokunai desu) · よかったです (yokatta desu) · よくなかったです (yokunakatta desu) — never いくない.</p><p><b>Ask opinions:</b> どうですか (dou desu ka) = how is it? · どうでしたか (dou deshita ka) = how was it? — えいがは どうでしたか。おもしろかったです (omoshirokatta desu).</p><p><b>New adjectives to feed the grid:</b> あたらしい (atarashii) new · ふるい (furui) old (things) · おもしろい (omoshiroi) interesting · むずかしい (muzukashii) difficult · やさしい (yasashii) easy · いそがしい (isogashii) busy · たのしい (tanoshii) fun — りょこうは たのしかったです (ryokou wa tanoshikatta desu).</p></section>

<section><h2>27 · な-adjectives — the noun-flavoured grid</h2><p>な-adjectives behave like nouns riding on です — no くない forms here:</p><table><tr><td>is</td><td>きれいです (kirei desu)</td></tr><tr><td>is not</td><td>きれいじゃありません (kirei ja arimasen)</td></tr><tr><td>was</td><td>きれいでした (kirei deshita)</td></tr><tr><td>was not</td><td>きれいじゃありませんでした (kirei ja arimasen deshita)</td></tr></table><p><b>Before a noun they need な:</b> しずかな へや (shizukana heya) = a quiet room · きれいな まち (kireina machi) = a pretty town. You already knew one: すき! → すきな たべもの (sukina tabemono) = favorite food.</p><p><b>The family:</b> きれい (kirei) pretty, clean · しずか (shizuka) quiet · げんき (genki) healthy · ゆうめい (yuumei) famous · ひま (hima) free, not busy · にぎやか (nigiyaka) lively · べんり (benri) convenient · しんせつ (shinsetsu) kind · たいへん (taihen) tough · だいじょうぶ (daijoubu) okay.</p><p class='flagline'>Trap: きれい and ゆうめい END in い but are な-adjectives — きれいくない is wrong; say きれいじゃありません.</p><div class='note'>Plain nouns take the same endings: がくせいでした (gakusei deshita) = was a student · あめじゃありませんでした (ame ja arimasen deshita) = it wasn't rainy.</div></section>

<section><h2>28 · てんき — weather and describing people</h2><table><tr><td>きょうは あついです (kyou wa atsui desu)</td><td>today is hot — あつい hot · さむい (samui) cold</td></tr><tr><td>きのうは さむかったです (kinou wa samukatta desu)</td><td>yesterday was cold — い-adjective past</td></tr><tr><td>あめです (ame desu) · はれです (hare desu) · くもりです (kumori desu) · ゆきです (yuki desu)</td><td>rainy · sunny · cloudy · snowy — weather NOUNS with です; past: きのうは あめでした</td></tr><tr><td>てんきは いいです → よかったです → よくなかったです</td><td>good/bad weather rides on the irregular いい</td></tr></table><p><b>Describing people — fixed phrases with が:</b> せが たかいです (se ga takai desu) = is tall · めが おおきいです (me ga ookii desu) = has big eyes · かみが きれいです (kami ga kirei desu) = has pretty hair.</p><div class='note'>やさしい does double duty: &quot;easy&quot; for tests (section 26), &quot;kind, gentle&quot; for people — ともだちは やさしいです (tomodachi wa yasashii desu).</div></section>

<section><h2>29 · 〜たいです — I want to…</h2><p>Take the ます-form, drop ます, add たいです: いきます → いきたいです (ikitai desu) · たべます → たべたいです (tabetai desu) · のみます → のみたいです (nomitai desu) · みます → みたいです (mitai desu) · します → したいです (shitai desu).</p><table><tr><td>にほんに いきたいです (nihon ni ikitai desu)</td><td>I want to go to Japan</td></tr><tr><td>すしを たべたいです = すしが たべたいです</td><td>the object may take を or が — both fine</td></tr><tr><td>たべたくないです (tabetakunai desu)</td><td>negative: たい → たくないです — たい behaves like an い-adjective (section 26)</td></tr></table><p><b>Ask:</b> なにを たべたいですか (nani o tabetai desu ka) = what do you want to eat? · どこに いきたいですか (doko ni ikitai desu ka) = where do you want to go? Dream destinations: うみ (umi) the sea · おんせん (onsen) hot spring.</p></section>

<section><h2>30 · 〜ませんか・〜ましょう — won't you? let's!</h2><table><tr><td>いっしょに えいがを みませんか (issho ni eiga o mimasen ka)</td><td>won't you watch a movie together? — the polite invitation</td></tr><tr><td>いきましょう (ikimashou) · たべましょう (tabemashou)</td><td>let's go! · let's eat!</td></tr><tr><td>いつ いきましょうか (itsu ikimashou ka)</td><td>when shall we go? — asking for a suggestion; いつ (itsu) = when</td></tr></table><p><b>The social moves:</b> accept — いいですね (ii desu ne) = sounds good!; counter-suggest — 〜は どうですか (wa dou desu ka) = how about…? — あしたは どうですか; and refuse SOFTLY — すみません、きょうは ちょっと… (sumimasen, kyou wa chotto…) — never a hard no in Japanese. じゃあ (jaa) = well then: じゃあ、こんど いきましょう (jaa, kondo ikimashou) — こんど (kondo) = next time.</p></section>

<section><h2>31 · Counters — ひとつ・〜まい・〜ほん・〜にん</h2><table><tr><th>Counter</th><th>For</th><th>Count</th></tr><tr><td>〜つ (tsu)</td><td>generic things, 1–10</td><td>ひとつ、ふたつ、みっつ、よっつ、いつつ、むっつ、ななつ、やっつ、ここのつ、とお (hitotsu, futatsu, mittsu, yottsu, itsutsu, muttsu, nanatsu, yattsu, kokonotsu, too)</td></tr><tr><td>〜まい (mai)</td><td>flat things — paper, tickets, stamps</td><td>いちまい、にまい、さんまい (ichimai, nimai, sanmai)…</td></tr><tr><td>〜ほん (hon)</td><td>long things — pens, bottles</td><td>いっぽん、にほん、さんぼん (ippon, nihon, sanbon), よんほん、ごほん、ろっぽん (yonhon, gohon, roppon) — watch the sound changes!</td></tr><tr><td>〜にん (nin)</td><td>people</td><td>ひとり、ふたり (hitori, futari — irregular!), さんにん、よにん、ごにん (sannin, yonin, gonin)…</td></tr></table><p><b>Ordering pattern:</b> NOUN を NUMBER+counter ください — りんごを ひとつ ください (ringo o hitotsu kudasai) · チケットを さんまい ください (chiketto o sanmai kudasai) · ビールを にほん ください (biiru o nihon kudasai). Ask how many: いくつ (ikutsu).</p><p><b>Counting family:</b> なんにん かぞくですか (nannin kazoku desu ka) → よにん かぞくです (yonin kazoku desu) = we are a family of four. The counter sits between が and います: きょうだいが ふたり います (kyoudai ga futari imasu) = I have two siblings.</p><div class='note'>な-adjective + な before a person (not の!): つまは げんきな ひとです (tsuma wa genkina hito desu) = my wife is a cheerful person. More family: そふ (sofu) grandfather · そぼ (sobo) grandmother · おっと (otto) husband · つま (tsuma) wife · むすこ (musuko) son · むすめ (musume) daughter.</div></section>

<section><h2>32 · 〜がつ〜にち — months, dates and birthdays</h2><p><b>Months</b> = number + がつ (gatsu): いちがつ (ichigatsu) Jan … じゅうにがつ (juunigatsu) Dec. The three careful ones: しがつ (shigatsu) April · しちがつ (shichigatsu) July · くがつ (kugatsu) September.</p><p><b>Days 1–10 are irregular</b> — chant them: ついたち、ふつか、みっか、よっか、いつか、むいか、なのか、ようか、ここのか、とおか (tsuitachi, futsuka, mikka, yokka, itsuka, muika, nanoka, youka, kokonoka, tooka). The 20th = はつか (hatsuka). Everything else = number + にち: じゅういちにち (juuichinichi) 11th · にじゅうろくにち (nijuurokunichi) 26th.</p><table><tr><td>たんじょうびは いつですか (tanjoubi wa itsu desu ka)</td><td>when is your birthday?</td></tr><tr><td>ごがつ にじゅうろくにちです (gogatsu nijuurokunichi desu)</td><td>May 26th</td></tr><tr><td>みっかに いきます (mikka ni ikimasu)</td><td>a date takes に with a verb — I go on the 3rd</td></tr></table><p><b>Calendar words:</b> きょう (kyou) today · あした (ashita) tomorrow · らいしゅう (raishuu) next week · らいげつ (raigetsu) next month · ことし (kotoshi) this year — らいげつ にほんに いきます (raigetsu nihon ni ikimasu).</p></section>

<section><h2>33 · でんしゃで — getting there</h2><p>Means of transport takes <b>で</b>: でんしゃで いきます (densha de ikimasu) = I go by train. Same particle as place-of-action で (section 25) — here it means <b>by</b>.</p><table><tr><td>ひこうきで にほんに いきます (hikouki de nihon ni ikimasu)</td><td>I go to Japan by plane</td></tr><tr><td>あるいて いきます (aruite ikimasu)</td><td>on foot — the exception, NO で</td></tr><tr><td>どうやって いきますか (douyatte ikimasu ka)</td><td>how do you get there?</td></tr><tr><td>どのぐらい かかりますか (dono gurai kakarimasu ka) → いちじかん ぐらい かかります (ichijikan gurai kakarimasu)</td><td>how long does it take? → it takes about one hour</td></tr></table><p><b>The fleet:</b> でんしゃ (densha) train · バス (basu) bus · タクシー (takushii) taxi · ちかてつ (chikatetsu) subway · ひこうき (hikouki) plane · じてんしゃ (jitensha) bicycle · くるま (kuruma) car.</p></section>

<section><h2>34 · みぎ・ひだり・まっすぐ — street directions</h2><table><tr><th>Phrase</th><th>Means</th></tr><tr><td>えきは どこですか (eki wa doko desu ka)</td><td>where is the station? Answer with the ここ・そこ・あそこ family: あそこです (asoko desu)</td></tr><tr><td>まっすぐ いって ください (massugu itte kudasai)</td><td>please go straight — learn it as a chunk</td></tr><tr><td>みぎに まがって ください (migi ni magatte kudasai)</td><td>please turn right — the other chunk; left = ひだりに まがって ください</td></tr><tr><td>しんごうで ひだりに まがって ください (shingou de hidari ni magatte kudasai)</td><td>turn left AT the traffic light — the landmark takes で</td></tr><tr><td>ぎんこうは しんごうの みぎです (ginkou wa shingou no migi desu)</td><td>the bank is to the right of the light — position with の</td></tr></table><p><b>Town words:</b> えき (eki) station · ぎんこう (ginkou) bank · ゆうびんきょく (yuubinkyoku) post office · コンビニ (konbini) convenience store · しんごう (shingou) traffic light · かど (kado) corner · みち (michi) street · ちず (chizu) map. And the distance pair: ちかい (chikai) near / とおい (tooi) far — ちかいですか (chikai desu ka) = is it near?</p></section>

<section><h2>35 · まず…さいごに — telling the story of a day</h2><table><tr><th>Connector</th><th>Means</th><th>Example</th></tr><tr><td>まず (mazu)</td><td>first (of all)</td><td>まず、かいものを しました (mazu, kaimono o shimashita)</td></tr><tr><td>それから (sorekara)</td><td>after that</td><td>それから、コーヒーを のみました</td></tr><tr><td>そして (soshite)</td><td>and then</td><td>あさごはんを たべました。そして、こうえんへ いきました</td></tr><tr><td>でも (demo)</td><td>but</td><td>たのしかったです。でも、たかかったです (demo, takakatta desu)</td></tr><tr><td>だから (dakara)</td><td>so, therefore</td><td>あめでした。だから、うちに いました (dakara, uchi ni imashita)</td></tr><tr><td>さいごに (saigo ni)</td><td>lastly</td><td>さいごに、うちへ かえりました (saigo ni, uchi e kaerimashita)</td></tr></table><p><b>The A1 story recipe:</b> まず…。それから…。そして…。でも…。さいごに…。 — every verb in ました／ませんでした. Close with つかれました (tsukaremashita) = I got tired — or, on a good day, とても たのしかったです.</p></section>

<section><h2>36 · The full A1 particle map</h2><p>Section 13 had six hinges. Here is the complete machine the course built:</p><table><tr><th>Particle</th><th>Said</th><th>Jobs</th><th>Example</th></tr><tr><td>は</td><td>wa</td><td>topic — as for…</td><td>わたしは がくせいです</td></tr><tr><td>が</td><td>ga</td><td>pointer · liked thing · what exists</td><td>すしが すきです · ねこが います</td></tr><tr><td>を</td><td>o</td><td>object of a verb</td><td>パンを たべます</td></tr><tr><td>に</td><td>ni</td><td>time · destination · place of existence · あいます-partner</td><td>しちじに おきます · がっこうに いきます · へやに います · ともだちに あいました</td></tr><tr><td>へ</td><td>e</td><td>direction — swaps with destination-に</td><td>うちへ かえります</td></tr><tr><td>で</td><td>de</td><td>place of action · means of transport</td><td>カフェで のみます · バスで いきます</td></tr><tr><td>と</td><td>to</td><td>and (nouns) · together with</td><td>パンと みず · ともだちと えいがを みました</td></tr><tr><td>も</td><td>mo</td><td>also — replaces は／が／を</td><td>みずも のみます</td></tr><tr><td>の</td><td>no</td><td>possession · positions</td><td>わたしの ほん · つくえの うえに</td></tr><tr><td>から／まで</td><td>kara / made</td><td>from / until</td><td>くじから ごじまで はたらきます</td></tr><tr><td>か · ね</td><td>ka · ne</td><td>question mark · right?</td><td>いきますか · いいですね</td></tr></table><p><b>Verb grid:</b> たべます — たべません — たべました — たべませんでした. <b>い-adjective grid:</b> たかいです — たかくないです — たかかったです — たかくなかったです (いい → よかったです). <b>な-adjective grid:</b> きれいです — きれいじゃありません — きれいでした — きれいじゃありませんでした. Plus 〜たいです, 〜ませんか and 〜ましょう — that is your entire A1 engine on one page.</p><p class='flagline'>Exam reflex: check the tense first (きのう → ました／ませんでした), then the particle (object を, destination へ／に, action-place で, existence が…に).</p></section>

<section><h2>37 · にほんへのてがみ — the graduation letter kit</h2><p><b>Letter frame:</b> open with 〜さんへ (san e) = Dear ~ · close with げんきで (genki de) = take care, and 〜より (yori) = from ~. The verb: てがみを かきます (tegami o kakimasu) = I write a letter.</p><table><tr><td>いつか にほんへ いきたいです (itsuka nihon e ikitai desu)</td><td>someday I want to go to Japan — いつか (itsuka) keeps A1 dreams simple</td></tr><tr><td>ぜひ きて ください (zehi kite kudasai)</td><td>please do come — warm fixed phrase</td></tr><tr><td>また あいましょう (mata aimashou)</td><td>let's meet again</td></tr><tr><td>まいにち にほんごを べんきょうしました (mainichi nihongo o benkyou shimashita)</td><td>I studied Japanese every day — and you did</td></tr></table><p><b>Letter recipe:</b> greeting → my routine (present ます) → one memory (past ました) → my dream (〜たいです) → invitation (〜ませんか) → thanks. そつぎょう おめでとうございます (sotsugyou omedetou gozaimasu) — congratulations, you graduated. がんばりました!</p></section>


<section class="lvl-divider">
  <h2>— A2 · weeks 9–16 —</h2>
</section>

<section>
  <h2>39 · てフォームのつくりかた — building the te-form</h2>
  <table>
    <tr><th>Group</th><th>Rule</th><th>Examples</th></tr>
    <tr><td>Group 2 (る-verbs)</td><td>drop ます, add て</td><td>たべます→たべて (tabete) · みます→みて (mite) · あけます→あけて (akete)</td></tr>
    <tr><td>Group 3 (irregular)</td><td>memorize both</td><td>します→して (shite) · きます→きて (kite) — compounds too: べんきょうします→べんきょうして (benkyou shite)</td></tr>
    <tr><td>Group 1: き / ぎ</td><td>き→いて, ぎ→いで</td><td>かきます→かいて (kaite) · およぎます→およいで (oyoide)</td></tr>
    <tr><td>Group 1: い・ち・り</td><td>all three → って</td><td>かいます→かって (katte) · まちます→まって (matte) · かえります→かえって (kaette)</td></tr>
    <tr><td>Group 1: み・び・に</td><td>all three → んで</td><td>のみます→のんで (nonde) · あそびます→あそんで (asonde)</td></tr>
    <tr><td>Group 1: し</td><td>→ して</td><td>はなします→はなして (hanashite)</td></tr>
  </table>
  <p><b>One famous exception:</b> いきます (ikimasu, to go) → <b>いって</b> (itte) — never いいて. Learn it as its own word; every other Group 1 verb ending in く follows the かいて pattern above.</p>
  <p class="flagline">This is the single busiest form in the whole language: てください, ています, てから, てもいいです, てはいけません — everything from week 9 onward is built on top of it.</p>
</section>

<section>
  <h2>40 · てフォームで はなす — requests, right now, and routines</h2>
  <p>てform + います covers two different jobs: an action happening RIGHT NOW, or an ongoing STATE — where you live, what you do, what you know, what you own. Same grammar, read the meaning from context.</p>
  <table>
    <tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>てform + ください</td><td>please do</td><td>まどを あけてください (mado o akete kudasai)</td></tr>
    <tr><td>すみませんが、〜</td><td>excuse me, but... (softener)</td><td>すみませんが、ドアを しめてください (sumimasen ga, doa o shimete kudasai)</td></tr>
    <tr><td>てform + います</td><td>happening right now</td><td>いま べんきょうしています (ima benkyou shite imasu)</td></tr>
    <tr><td>てform + います</td><td>an ongoing state — live / work / know / own</td><td>ポーランドに すんでいます · ぎんこうで はたらいています · たなかさんを しっていますか · くるまを もっています</td></tr>
    <tr><td>てform + いません / ません</td><td>negative of both jobs</td><td>テレビを みていません · しりません — never しっていません!</td></tr>
    <tr><td>てform + から</td><td>after doing..., then</td><td>シャワーを あびてから、ねます (shawaa o abite kara, nemasu)</td></tr>
    <tr><td>てform, てform, verb</td><td>chain: tense lives on the LAST verb only</td><td>おきて、かおを あらって、はを みがきます (okite, kao o aratte, ha o migakimasu)</td></tr>
  </table>
  <p><b>Classroom lifesavers:</b> もういちど いってください (mou ichido itte kudasai) = please say it again · ゆっくり はなしてください (yukkuri hanashite kudasai) = please speak slowly · ちょっと まってください (chotto matte kudasai) = please wait a moment. Answer a request with はい、わかりました (hai, wakarimashita).</p>
  <div class="note"><b>The one irregular negative in this whole family:</b> しっています (know) → <b>しりません</b> (shirimasen), never しっていません. どくしん (dokushin) = single, the plain twin of けっこんしています (married).</div>
</section>

<section>
  <h2>41 · てもいいです・てはいけません — permission and prohibition</h2>
  <table>
    <tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>てform + もいいですか</td><td>may I...?</td><td>しゃしんを とってもいいですか (shashin o totte mo ii desu ka)</td></tr>
    <tr><td>てform + もいいです</td><td>you may (statement)</td><td>ここに すわってもいいです (koko ni suwatte mo ii desu)</td></tr>
    <tr><td>てform + はいけません</td><td>you must not</td><td>ここで たばこを すってはいけません (koko de tabako o sutte wa ikemasen)</td></tr>
  </table>
  <p><b>Giving permission:</b> はい、どうぞ (hai, douzo) · いいですよ (ii desu yo) · もちろん (mochiron, of course). <b>Soft refusal — Japanese avoids a blunt no:</b> すみません、ちょっと… (sumimasen, chotto...) — the sentence just trails off.</p>
  <p><b>Sign words to recognize:</b> きんし (kinshi) = forbidden · きんえん (kin'en) = no smoking · ちゅうしゃきんし (chuusha kinshi) = no parking · たちいりきんし (tachiiri kinshi) = no entry.</p>
  <div class="note">The pain pattern from a doctor visit rides on the same te-family: あたまが いたいです (atama ga itai desu, my head hurts) · このくすりを のんでください · きょうは おふろに はいってはいけません.</div>
</section>

<section>
  <h2>42 · じしょけい・ないけい — the plain form arrives</h2>
  <p>Japanese has two registers: <b>ていねいご</b> (teineigo — です・ます, your default) and <b>ふつうの はなしかた</b> (futsuu no hanashikata — plain/casual, for close friends and family). A2 teaches you to BUILD the plain form; you keep SPEAKING politely by default.</p>
  <table>
    <tr><th>Group</th><th>じしょけい (dictionary form)</th><th>ないけい (plain negative)</th></tr>
    <tr><td>Group 2 (る-verbs)</td><td>たべます→たべる (taberu) · みます→みる (miru)</td><td>たべる→たべない (tabenai) · みる→みない (minai)</td></tr>
    <tr><td>Group 1 (う-verbs)</td><td>かいます→かう (kau) · のみます→のむ (nomu) · いきます→いく (iku)</td><td>いく→いかない (ikanai) · のむ→のまない (nomanai) · かう→<b>かわない</b> (kawanai)</td></tr>
    <tr><td>Group 3 (irregular)</td><td>します→する (suru) · きます→くる (kuru)</td><td>する→しない (shinai) · くる→<b>こない</b> (konai)</td></tr>
    <tr><td>ある (to exist)</td><td>—</td><td>ある→<b>ない</b> (nai — not aranai!)</td></tr>
  </table>
  <p><b>Trap:</b> かえります (kaerimasu, to go home) → <b>かえる</b> (kaeru) — it ends in -eru but it is Group 1, not Group 2.</p>
  <p class="flagline">Casual yes/no with friends: うん (un) = yeah · ううん (uun) = nope. Casual question = plain form + rising tone, no か needed: いく？ (iku? — going?).</p>
</section>

<section>
  <h2>43 · たけい・なかった・だ — the plain past, and casual だ</h2>
  <p>The plain past <b>た</b>-form is your てform with て→た, で→だ — if you know the te-form, you already know it. たべて→たべた (tabeta), のんで→のんだ (nonda), いって→いった (itta — same lone exception as the te-form).</p>
  <table>
    <tr><th>Piece</th><th>Recipe</th><th>Example</th></tr>
    <tr><td>plain past negative</td><td>ないform → drop ない, add なかった</td><td>たべない→たべなかった (tabenakatta) · こない→こなかった (konakatta)</td></tr>
    <tr><td>い-adjectives</td><td>were always plain — just drop です</td><td>たかい／たかくない／たかかった／たかくなかった</td></tr>
    <tr><td>な-adjectives &amp; nouns</td><td>です → だ (casual copula)</td><td>きれい だ／きれい じゃ ない／きれい だった／きれい じゃ なかった</td></tr>
    <tr><td>いい (irregular)</td><td>never いくない</td><td>いい／よくない／よかった／よくなかった</td></tr>
  </table>
  <p><b>Diary style is plain by nature:</b> きのうは たいへん だった。でも たのしかった (kinou wa taihen datta. demo tanoshikatta) — yesterday was tough, but it was fun.</p>
  <div class="note"><b>Friend-talk particles:</b> ね (ne) invites agreement — たのしかった ね; よ (yo) adds emphasis — おもしろかった よ. Register mirror: みた = みました, いった = いきました — same meaning, different politeness. Plain stays for close friends only; です・ます everywhere else.</div>
</section>

<section>
  <h2>44 · とおもいます・んです・といいました — opinions, reasons, reported speech</h2>
  <p>Three everyday jobs share one rule: the clause BEFORE the particle is always <b>plain</b>, whatever the tense — the politeness lives in the final word only.</p>
  <table>
    <tr><th>Pattern</th><th>Job</th><th>Example</th></tr>
    <tr><td>plain clause + とおもいます</td><td>I think...</td><td>あした あめが ふると おもいます (ashita ame ga furu to omoimasu)</td></tr>
    <tr><td>plain clause + といいました</td><td>reported speech — X said...</td><td>たなかさんは いくと いいました (tanaka-san wa iku to iimashita)</td></tr>
    <tr><td>plain clause + んです</td><td>explanation — "the thing is..."</td><td>あたまが いたいんです (atama ga itai n desu)</td></tr>
  </table>
  <p><b>な-adjectives and nouns need だ before と, but な before んです:</b> かんたん<b>だ</b>と おもいます (kantan da to omoimasu) · びょうき<b>な</b>んです (byouki na n desu) — だ softens to な only in front of んです.</p>
  <p><b>Grade your certainty:</b> たぶん (tabun, probably) &lt; きっと (kitto, surely) &lt; ぜったい (zettai, definitely). Ask an opinion: どう おもいますか (dou omoimasu ka). Agree: わたしも そう おもいます (watashi mo sou omoimasu — I think so too).</p>
</section>

<section>
  <h2>45 · くらべる・どちらが・いちばん — comparing and ranking</h2>
  <table>
    <tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>AのほうがBより + adj + です</td><td>A is more ~ than B</td><td>でんしゃのほうが バスより はやいです (densha no hou ga basu yori hayai desu)</td></tr>
    <tr><td>AとBと どちらが〜ですか</td><td>which is more ~, A or B?</td><td>コーヒーと おちゃと どちらが すきですか (koohii to ocha to dochira ga suki desu ka)</td></tr>
    <tr><td>どちらも</td><td>both</td><td>どちらも すきです (dochira mo suki desu)</td></tr>
    <tr><td>(group)のなかで〜が いちばん〜です</td><td>the most ~ in the group</td><td>きせつのなかで なつが いちばん すきです (kisetsu no naka de natsu ga ichiban suki desu)</td></tr>
  </table>
  <p><b>Three or more options switch away from どちら:</b> use なに (things), どこ (places), だれ (people) — スポーツのなかで なにが いちばん おもしろいですか (supootsu no naka de nani ga ichiban omoshiroi desu ka).</p>
  <div class="note">Casual どちら → どっち (dotchi): どっちが すき？ Works with every adjective you already know, い- and な- alike — the adjective just sits in its normal form right before です.</div>
</section>

<section>
  <h2>46 · めがねを かけている ひと — modifying nouns with plain clauses</h2>
  <p>Put a whole mini-sentence directly in front of a noun to describe it — no relative pronoun needed, and the clause inside stays <b>plain</b>.</p>
  <table>
    <tr><th>Clause tense</th><th>Example</th><th>Meaning</th></tr>
    <tr><td>ている (not ています!)</td><td>めがねを かけている ひと (megane o kakete iru hito)</td><td>the person who is wearing glasses</td></tr>
    <tr><td>た (plain past)</td><td>きのう みた えいが (kinou mita eiga)</td><td>the movie I saw yesterday</td></tr>
    <tr><td>ない (plain negative)</td><td>にくを たべない ひと (niku o tabenai hito)</td><td>a person who doesn't eat meat</td></tr>
    <tr><td>ある (plain, not あります)</td><td>こうえんが ある まち (kouen ga aru machi)</td><td>a town that has a park</td></tr>
  </table>
  <p><b>The subject inside the clause takes が, never は:</b> かみが ながい ひと (kami ga nagai hito) = the person with long hair; わたしが つくった りょうり (watashi ga tsukutta ryouri) = the dish I made.</p>
  <p class="flagline">The modified noun then behaves exactly like any other noun: きのう みた えいがは おもしろかったです (kinou mita eiga wa omoshirokatta desu) = the movie I saw yesterday was interesting.</p>
</section>

<section>
  <h2>47 · できます・かのうけい・たことがあります — ability, potential and experience</h2>
  <table>
    <tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>じしょけい + ことができます</td><td>can do (long form)</td><td>およぐことができます (oyogu koto ga dekimasu)</td></tr>
    <tr><td>short potential — Group 1: -e row + ます</td><td>can do (short, more spoken)</td><td>いけます (ikemasu) · のめます (nomemasu) · かえます (kaemasu)</td></tr>
    <tr><td>short potential — Group 2: 〜られます</td><td>same meaning</td><td>たべられます (taberaremasu) · みられます (miraremasu)</td></tr>
    <tr><td>irregular potential</td><td>します→できます, きます→こられます</td><td>にほんごが できます (nihongo ga dekimasu)</td></tr>
    <tr><td>たform + ことがあります</td><td>have (ever) done — life experience</td><td>にほんへ いったことがあります (nihon e itta koto ga arimasu)</td></tr>
    <tr><td>たform + り、たform + り + します</td><td>do things like A and B (a few examples, no order)</td><td>まんがを よんだり、ゲームを したりします (manga o yondari, geemu o shitari shimasu)</td></tr>
  </table>
  <p><b>Watch the particle shift:</b> the short potential form flips を→<b>が</b> — すしを たべます becomes すしが たべられます (sushi ga taberaremasu).</p>
  <div class="note"><b>いちども + negative</b> = never: いちども がいこくへ いったことがありません (ichido mo gaikoku e itta koto ga arimasen). Reserve ことがあります for life experience only — yesterday's events stay in plain polite past: きのう すしを たべました. In たり〜たり, the tense always lives on the final します／しました, never on the individual たり pieces.</div>
</section>

<section>
  <h2>48 · あげます・もらいます・くれます — giving, receiving, and real plans</h2>
  <table>
    <tr><th>Verb</th><th>Direction</th><th>Example</th></tr>
    <tr><td>あげます (agemasu)</td><td>I give (to someone else) — receiver takes に</td><td>ともだちに はなを あげます (tomodachi ni hana o agemasu)</td></tr>
    <tr><td>もらいます (moraimasu)</td><td>I receive (from someone) — giver takes に or から</td><td>ともだちに プレゼントを もらいました (tomodachi ni purezento o moraimashita)</td></tr>
    <tr><td>くれます (kuremasu)</td><td>someone gives TO ME (or my family) — giver is the subject</td><td>ちちが わたしに とけいを くれました (chichi ga watashi ni tokei o kuremashita)</td></tr>
  </table>
  <div class="note">A gift moving toward ME must be くれます or もらいます — never <s>わたしに あげます</s>. くれました and もらいました can describe the SAME event from two sides: ちちが くれました = ちちに もらいました.</div>
  <p><b>Stating plans:</b> じしょけい + つもりです (tsumori desu) = I intend to — らいねん にほんへ いく つもりです (rainen nihon e iku tsumori desu); negative = ないform + つもりです. <b>じしょけい + よていです</b> (yotei desu) = it's scheduled — らいげつ ひっこす よていです (raigetsu hikkosu yotei desu). つもり = my personal intention (could change); よてい = a fixed arrangement on the calendar.</p>
  <p class="flagline">Glue for longer speech: それから (sorekara, and then) · でも (demo, but — starts a new sentence) · だから (dakara, so) · clause-final 〜けど／〜が (...but, joins two clauses in one sentence): たかいですけど、おいしいです (takai desu kedo, oishii desu).</p>
</section>

<section>
  <h2>49 · たら・と・ので・のに — conditions and reasons</h2>
  <table>
    <tr><th>Pattern</th><th>Job</th><th>Example</th></tr>
    <tr><td>plain past + ら</td><td>if/when — one-time plan, advice, invitation</td><td>あめが ふったら、うちに います (ame ga futtara, uchi ni imasu)</td></tr>
    <tr><td>じしょけい + と</td><td>automatic result — always true, no request after it</td><td>このボタンを おすと、きっぷが でます (kono botan o osu to, kippu ga demasu)</td></tr>
    <tr><td>plain clause + ので</td><td>polite "because" — softer than だから</td><td>ぐあいが わるいので、やすみます (guai ga warui node, yasumimasu)</td></tr>
    <tr><td>plain clause + のに</td><td>"although" — surprise or complaint</td><td>べんきょうしたのに、わすれました (benkyou shita noni, wasuremashita)</td></tr>
  </table>
  <p><b>Nouns and な-adjectives glue on the same way as everywhere else:</b> ひまだったら (hima dattara) · びょうきなので (byouki na node) · なつなのに (natsu na noni).</p>
  <p class="flagline">Rule of thumb: と = a fact of nature or machinery, always true; たら = this one time, my plan. Keep the two apart and both stay easy.</p>
</section>

<section>
  <h2>50 · The A2 leap — what changed</h2>
  <p>A1 gave you today, one clean past, and simple wishes. A2 handed you the whole te-form family, a second casual register, and the connective tissue to turn single sentences into real stories, opinions, and plans.</p>
  <table>
    <tr><th>A1 could</th><th>A2 adds</th></tr>
    <tr><td>ask and answer in です・ます</td><td>build the whole plain register — じしょけい, ない, た, なかった, だ — for friends and diaries</td></tr>
    <tr><td>say what happens or happened once</td><td>describe what's happening right now AND ongoing states (ています) — and chain a whole morning with てから</td></tr>
    <tr><td>say please with ください</td><td>ask permission (てもいいですか) and state rules (てはいけません)</td></tr>
    <tr><td>describe things with adjectives</td><td>compare and rank them (のほうが〜より、いちばん) and drop whole clauses in front of a noun (めがねを かけている ひと)</td></tr>
    <tr><td>say what you like (すきです)</td><td>say what you CAN do (かのうけい), what you HAVE done (たことがあります), and what you do "among other things" (たり〜たり)</td></tr>
    <tr><td>ask for things with ください</td><td>track who gives what to whom (あげる・もらう・くれる) and state real plans (つもり・よてい)</td></tr>
    <tr><td>describe one event</td><td>give reasons and conditions (たら・と・ので・のに) and share opinions and reports (とおもいます・んです・といいました)</td></tr>
  </table>
  <p class="flagline">Fifty-six more days, one whole second register, and a graduation letter about your own dreams — B1 is next, and it mostly means saying all of this a little longer, a little faster, and a little more like yourself.</p>
</section>

`
};
