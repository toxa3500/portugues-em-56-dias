// Listening lab content: Japanese (ja) — pronunciation drills, graded kana
// stories, dictation tracks (digit-checkable keys), travel phrasebook.
// Any of the four arrays may be empty — the engine hides that section.
//
// JA WRITING CONVENTIONS (see syllabus.md — iron rules):
//  * Every text meant for ears (pron .t, stories .t, dict .t, travel rows[0])
//    is CLEAN KANA ONLY — no kanji, no romaji, no inline translations —
//    paste-ready for ElevenReader / device TTS with a Japanese voice.
//  * Romaji + English glosses live in the English-side fields (.why, .k,
//    travel rows[1]) so the display still pairs kana with romaji per the
//    course convention without polluting the TTS text.
//  * Dictation keys (.k) are digit-checkable: the engine compares only the
//    DIGITS of each numbered key item with the student's typed line.
//  * Stories are week-gated (w:1 = days 1–5 material, w:2 = days 8–12);
//    pron drills are un-gated sound work; travel = beyond-course by design.
//  * Single variant — no {a||b} tokens anywhere in this project.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.listening = {
  eyebrow: 'ElevenReader companion · にほんご Foundation · works alongside the 56-day course',
  h1em: 'drills, stories, dictations & travel audio',
  sub: 'Everything here is clean kana, written to be pasted into ElevenReader with a Japanese voice. Slow speed (0.8×) for first listens — Japanese rhythm is equal-length beats (morae), and slow listening is where your ear learns to count them. 1× for shadowing, 1.1× for review. Reveal buttons hide answer keys until you\'ve listened; dictation answers are typed in DIGITS.',
  footer: '<b>Pro move:</b> keep each drill as a separate item in your ElevenReader library, named by section ("Long vowels", "Track 2 — phone numbers"). Your library becomes a mixing desk: one drill + one story + today\'s course dialogue = a perfect 10-minute ears session. And rotate between two Japanese voices so you don\'t get fluent in only one speaker.',
  dictPerfect: 'パーフェクト (paafekuto)! 🎉',
  travelIntro: 'りょこうの フレーズ',
  sections: {
    pron:    { h:'1 · Pronunciation lab', sub:'Loop these until your mouth stops negotiating. Japanese pronunciation is honest — five pure vowels, equal beats — but the beats are strict: a held vowel is a different word. These drills train exactly that.' },
    stories: { h:'2 · Bonus story library', sub:'Extra micro-stories, two per week, using only that week\'s material. When the course texts wear out, come here. First listen slow, second reading along with the kana, third shadowing out loud.' },
    dict:    { h:'3 · Numbers & prices dictation tracks', sub:'Numbers are the last thing beginners catch at full speed — pure drilling fixes it. Copy a track, listen WITHOUT reading, write the DIGITS (one answer per line), then reveal the key. Redo any track until it\'s perfect.' },
    travel:  { h:'4 · Travel phrasebook album', sub:'Situations the course skips, for when a real trip to Japan appears. Each row shows the kana phrase + romaji and meaning; the copy button sends a listening version (every phrase twice) to ElevenReader. New words beyond the course are fair game here — that\'s the point.' }
  },
  pron: [
   {h:"The five pure vowels", why:"Japanese has only a-i-u-e-o, always pure: a as in father, never drifting like English vowels do. Each line below leans on one vowel — say every word with the SAME vowel sound every time.",
    t:"あ、い、う、え、お。あ、い、う、え、お。\nありがとう。あれ。あります。\nいち。いいえ。いきます。\nじゅう。みず。ジュース。\nえいご。ペン。けいたい。\nおちゃ。おいしい。おはようございます。\nあ、い、う、え、お！"},
   {h:"Long vowels change meaning", why:"One extra beat = a different word: ie (house) vs iie (no) · obasan (aunt) vs obaasan (grandma) · biru (building) vs biiru (beer). Hold every long vowel one full beat — then loop the course words that live or die by it.",
    t:"いえ … いいえ。いえ … いいえ。\nおばさん … おばあさん。おばさん … おばあさん。\nビル … ビール。ビル … ビール。\nきゅう。じゅう。せんせい。べんきょうします。\nコーヒー。ジュース。ラーメン。ケーキ。ポーランド。\nおはよう … おはようございます。\nありがとう … ありがとうございます！"},
   {h:"Mora rhythm — tap the beats", why:"Every kana is one equal-length beat, and ん counts as a full beat of its own. Tap the table on each beat, then say the whole word keeping every beat the same length. (Solo, the letter は says 'ha' — the wa magic only happens inside the full greeting.)",
    t:"あ、り、が、と、う。ありがとう。\nこ、ん、に、ち、は。こんにちは。\nこ、ん、ば、ん、は。こんばんは。\nす、み、ま、せ、ん。すみません。\nお、や、す、み、な、さ、い。おやすみなさい。\nあ、り、が、と、う、ご、ざ、い、ま、す。ありがとうございます！"},
   {h:"The tapped r", why:"Japanese r (ら・り・る・れ・ろ) is a light tongue tap between English r and l — like the tt in butter said fast. No growling, no rolling: one soft tap.",
    t:"ら、り、る、れ、ろ。ら、り、る、れ、ろ。\nろく。りんご。これ、それ、あれ。\nあります。ありません。ありがとうございます。\nラーメン。いらっしゃいませ。いらっしゃいませ！\nら、り、る、れ、ろ！"},
   {h:"は that sounds like wa", why:"The letter は is 'ha' inside words but 'wa' as the topic particle — and in konnichiwa / konbanwa (old spelling). Listen for the wa in every sentence below; your eye sees は, your ear must hear wa.",
    t:"こんにちは。こんばんは。こんにちは。こんばんは。\nわたしは アンナ です。\nこれは ほん です。それは ペン です。あれは けいたい です。\nたなかさんは？ アンナさんは？\nみずは ありますか。かばんは ありますか。\nこんにちは！"},
   {h:"Katakana stretch — the long dash ー", why:"In katakana loanwords the dash ー just stretches the vowel one extra beat: ko-o-hi-i, four even beats. Give the dash its full beat and these words snap into focus.",
    t:"コーヒー … コーヒー。ジュース … ジュース。\nラーメン … ラーメン。ケーキ … ケーキ。\nペン。カフェ。ゼロ。\nポーランド。アメリカ。イギリス。ティーシャツ。\nコーヒーと ケーキ。コーヒーと ケーキ！"},
   {"h":"The silent beat — small っ","why":"A small っ is a full beat of SILENCE where your mouth holds the next consonant: kitte (stamp) = ki-(hold)-te, three beats. Skip the held beat and the word collapses into a different one. Clap once on every silent beat below.","t":"きって。がっこう。ちょっと。\nいっしょに。いっぽん。じゅっぷん。\nまっすぐ。まっすぐ いって ください。\nチケット。チケットを さんまい ください。\nいらっしゃいませ！\nすみません、きってを ください。"},
   {"h":"Glued sounds — small ゃ・ゅ・ょ","why":"A small ゃ・ゅ・ょ glues onto the kana before it, and the pair counts as ONE beat: きょ = kyo, one beat — never ki-yo. That single beat is the difference between ryokou (trip) said right and said wrong. Keep the glued pair short and move on.","t":"きょう。きょうだい。おちゃ。\nでんしゃ。じてんしゃ。しゃしん。\nりょこう。りょうしん。じゅぎょう。\nしゅうまつ。しゅくだい。としょかん。\nひゃく。さんびゃく。\nきょう、でんしゃで りょこうに いきます！"},
   {"h":"Shape-shifting counters","why":"Japanese counters mutate with the number: ippon–nihon–sanbon (long things), gofun–juppun (minutes), hitori–futari–sannin (people). Don't memorize rules — sing the rows below until the right shape falls out of your mouth automatically.","t":"いっぽん、にほん、さんぼん。\nよんほん、ごほん、ろっぽん。\nごふん、じゅっぷん、さんじゅっぷん。\nひとり、ふたり、さんにん、よにん。\nひとつ、ふたつ、みっつ、よっつ、いつつ。\nビールを いっぽん ください。\nきってを さんまい ください！"},
   {"h":"The calendar's booby traps","why":"Times and dates hide the course's sneakiest irregulars: yoji (never yonji), shichiji, kuji — and the days 1st–10th are a little song of their own: tsuitachi, futsuka, mikka… Loop this before any date conversation and the traps stop being traps.","t":"よじ。しちじ。くじ。\nよじはん。ごぜん くじ。ごご しちじ。\nついたち、ふつか、みっか、よっか、いつか。\nむいか、なのか、ようか、ここのか、とおか。\nはつか。しがつ。しちがつ。くがつ。\nたんじょうびは ごがつ にじゅうろくにちです！"},
   {"h":"Whispered vowels — desu & masu","why":"Between voiceless consonants (k, s, t, h, p) — and at the end of です・ます — the vowels i and u nearly vanish: desu sounds like 'dess', shimasu like 'shimass', suki like 'ski', shita like 'shta'. Don't force the vowel back in — whisper it away like the natives do.","t":"です。ます。ですか。\nすきです。すきですか。\nいきます。いきました。\nした。つくえの した。\nがくせいです。せんせいです。\nよろしく おねがいします！"},
   {h:"てフォームの チャント (te-form chant)",why:"The te-form has five sound-change families, and all of A2 runs on them. Chant each family until かいて, のんで, まって roll out without thinking — one exception glued on the end: いきます becomes いって, never いいて.",t:"かきます、かいて。ききます、きいて。\nのみます、のんで。よみます、よんで。あそびます、あそんで。\nまちます、まって。かいます、かって。かえります、かえって。\nはなします、はなして。けします、けして。\nたべます、たべて。みます、みて。\nします、して。きます、きて。\nいきます … いって！いきます、いって！"},
   {h:"ていねいと ふつう (polite vs plain)",why:"A2's biggest ear-trick: the same sentence has two sounds — いきます／いく, たべました／たべた, たかいです／たかい. Say each pair back to back until your ear catches the switch instantly, in either direction.",t:"いきます … いく。いきます … いく。\nたべました … たべた。たべました … たべた。\nのみません … のまない。のみません … のまない。\nたかいです … たかい。たかいです … たかい。\nきれいです … きれいだ。きれいです … きれいだ。\nいきました … いった。たべました … たべた。しました … した。\nていねい、ふつう。ていねい、ふつう！"},
   {h:"たら と との リズム (tara / to rhythm)",why:"たら and と look similar but sound different in rhythm — たら has a soft trailing beat, と is short and sharp. Loop both frames until your mouth picks the right one automatically.",t:"あめが ふったら … あめが ふったら。\nボタンを おすと … ボタンを おすと。\nひまだったら … ひまだったら。\nはるに なると … はるに なると。\nたかかったら … たかかったら。\nみぎに まがると … みぎに まがると。\nたら、たら、たら。と、と、と。\nあめが ふったら、うちに います。おすと、でます！"}
  ],
  stories: [
   {w:1,h:"こんばんは、まりこさん (konbanwa, mariko-san)",
    t:"— こんばんは。\n— こんばんは。\n— はじめまして。わたしは アンナ です。ポーランドじん です。\n— はじめまして。まりこ です。にほんじん です。どうぞよろしくおねがいします。\n— どうぞよろしくおねがいします。\n— アンナさん、おげんきですか。\n— はい、げんきです。ありがとうございます。まりこさんは？\n— げんきです！\n— じゃ、また。\n— おやすみなさい。\n— おやすみなさい。"},
   {w:1,h:"これは なん ですか (kore wa nan desu ka)",
    t:"こんにちは。わたしは アンナ です。\nこれは ほん です。それは ペン です。あれは けいたい です。\n— アンナさん、それは なん ですか。\n— これは おちゃ です。\n— おちゃ ですか。\n— はい、おちゃ です。おちゃ、おちゃ、おちゃ！\n— じゃ、これは なん ですか。\n— それは みず です。\nいち、に、さん、よん、ご。\nほん、ペン、けいたい、おちゃ、みず！"},
   {w:2,h:"たなかさんと アンナさん (tanaka-san to anna-san)",
    t:"わたしは たなか です。かいしゃいん です。がくせい じゃありません。\nコーヒーが とても すきです。コーヒーを のみます。パンを たべます。\nおちゃは すきじゃありません。\nともだちは アンナさん です。アンナさんは がくせい です。にほんごを べんきょうします。\n— たなかさん、だれが せんせい ですか。\n— やまださんが せんせい です。\n— やまださんは コーヒーが すきですか。\n— いいえ。せんせいは おちゃが すきです。\n— おちゃ！ アンナさんは おちゃが すきです。\nわたしは… ラーメンが すきです。おいしいです！"},
   {w:2,h:"ティーシャツは ありますか (tiishatsu wa arimasu ka)",
    t:"— いらっしゃいませ！\n— すみません、ティーシャツは ありますか。\n— はい、あります。どうぞ。\n— うーん… おおきいですね。\n— じゃ、これは？ ちいさいです。どうぞ。\n— ありがとうございます。これは いくらですか。\n— せんえん です。\n— やすいですね！ これを ください。\n— ありがとうございます！\n— じゃ、また！"},
   {"w":3,"h":"ねこは どこですか (neko wa doko desu ka)","t":"わたしの ねこは どこに いますか。\nつくえの うえですか。いいえ、いません。\nいすの したですか。いいえ、いません。\nドアの まえですか。いいえ、いません。\nかばんの なかですか。いいえ。かばんの なかに かぎが あります。\nまどの ちかくですか。いいえ、いません。\nベッドの うしろですか。……あ！ います！\nねこは ベッドの うしろに います。\nわたしは ねこが すきです。"},
   {"w":3,"h":"わたしの かぞく (watashi no kazoku)","t":"こんにちは。アンナです。\nわたしの かぞくです。\nちちと ははが います。あにも います。いもうとも います。\nちちは せんせいです。おちゃが すきです。\nははは コーヒーが すきです。ははと コーヒーを のみます。パンも たべます。\nあには がくせいです。にほんごを べんきょうします。\nいもうとは ねこが すきです。\nねこは いもうとの ベッドの したに います。\nおとうとは いません。\nわたしは かぞくが すきです。"},
   {"w":4,"h":"なんじに おきますか (nanji ni okimasu ka)","t":"— まりこさん、まいあさ なんじに おきますか。\n— ろくじに おきます。\n— ろくじですか！ わたしは はちじに おきます。\n— アンナさんは なんじから はたらきますか。\n— くじから ごじまで はたらきます。\n— わたしは がっこうへ いきます。じゅぎょうは くじからです。\n— まいばん なんじに ねますか。\n— じゅういちじに ねます。アンナさんは？\n— わたしは じゅうにじはんに ねます。\n— じゅうにじはん！"},
   {"w":4,"h":"どようびが すきです (doyoubi ga suki desu)","t":"わたしは げつようびから きんようびまで はたらきます。\nしごとは くじから ごじまでです。\nひるやすみは じゅうにじから いちじまでです。\nまいばん じゅうじから じゅういちじまで にほんごを べんきょうします。\nどようびは やすみです。\nどようびに ジムへ いきます。\nときどき ともだちと としょかんへ いきます。\nにちようびに スーパーへ いきます。\nしゅうまつが すきです。どようびが とても すきです！"},
   {"w":5,"h":"ゆうべ なにを しましたか (yuube nani o shimashita ka)","t":"— アンナさん、ゆうべ なにを しましたか。\n— いえで えいがを みました。\n— たのしかったですか。\n— はい、とても たのしかったです。たなかさんは？\n— わたしは ともだちに あいました。カフェで コーヒーを のみました。\n— いいですね。\n— それから、デパートで かいものを しました。\n— なにを かいましたか。\n— けいたいを かいました。\n— いいですね。わたしは ゆうべ しゅくだいを しませんでした。\n— アンナさん！"},
   {"w":5,"h":"うみへ いきました (umi e ikimashita)","t":"せんしゅうの にちようび、ともだちと うみへ いきました。\nあさ、はちじに おきました。\nうみで およぎました。\nそれから、レストランで ひるごはんを たべました。\nラーメンを たべました。ラーメンが すきです。\nともだちは おさけを のみました。わたしは のみませんでした。みずを のみました。\nごご、こうえんへ いきました。こうえんで おんがくを ききました。\nろくじに うちへ かえりました。\nしゅくだいを しませんでした。\nとても たのしかったです。"},
   {"w":6,"h":"りょこうは たいへんでした (ryokou wa taihen deshita)","t":"— たなかさん、りょこうは どうでしたか。\n— うーん、たいへんでした。\n— てんきは よかったですか。\n— いいえ、よくなかったです。あめでした。さむかったです。\n— ホテルは どうでしたか。\n— ふるかったです。きれいじゃありませんでした。\n— レストランは？\n— たかかったです。おいしくなかったです。\n— そうですか…。\n— まちは きれいでした。ひとは しんせつでした。\n— よかったですね。\n— はい、だいじょうぶです！"},
   {"w":6,"h":"ともだちの まりこさん (tomodachi no mariko-san)","t":"きょうは いいてんきです。はれです。あつくないです。\nきのうは くもりでした。さむかったです。\nきょう、ともだちの まりこさんに あいます。\nまりこさんは せが たかいです。かみが きれいです。めが おおきいです。\nまりこさんは やさしい ひとです。とても げんきな ひとです。\nまりこさんと おおきい こうえんへ いきます。\nこうえんは しずかです。きれいです。\nこうえんの カフェで コーヒーを のみます。\nカフェの ケーキは おいしいです。たかくないです。\nいい いちにちです！"},
   {"w":7,"h":"カラオケに いきませんか (karaoke ni ikimasen ka)","t":"— まりこさん、こんど いっしょに カラオケに いきませんか。\n— いいですね！ いつ いきましょうか。\n— きんようびは どうですか。\n— すみません、きんようびは ちょっと…。しごとが あります。\n— じゃあ、どようびは どうですか。\n— いいですね。どようびに いきましょう。\n— なんじに いきましょうか。\n— ごご しちじは どうですか。\n— いいですね。レストランで ばんごはんも たべませんか。\n— いいですね。たべましょう！"},
   {"w":7,"h":"ともだちの たんじょうび (tomodachi no tanjoubi)","t":"らいしゅうの どようびは ともだちの たんじょうびです。\nたんじょうびは しちがつ はつかです。\nデパートで ケーキを ひとつ かいます。\nビールも さんぼん かいます。\nでんしゃで ともだちの うちへ いきます。\nさんじゅっぷん ぐらい かかります。\nともだちの うちで いっしょに ばんごはんを たべます。\nそれから、カラオケに いきたいです。\nともだちは おんがくが すきです。\nすてきな たんじょうびです！"},
   {"w":8,"h":"ぎんこうは どこですか (ginkou wa doko desu ka)","t":"— すみません。ぎんこうは どこですか。\n— まっすぐ いって ください。しんごうで みぎに まがって ください。えきの となりです。\n— ちかいですか。\n— はい、ちかいです。あるいて ごふんです。\n— ありがとうございます。コンビニも ありますか。\n— はい。コンビニは ゆうびんきょくの ひだりです。\n— ゆうびんきょくは どこですか。\n— あそこです。しんごうの まえです。\n— ありがとうございます。\n— どういたしまして。"},
   {"w":8,"h":"とうきょうの いちにち (toukyou no ichinichi)","t":"きのうは やすみでした。ともだちと とうきょうへ いきました。\nまず、あさ ろくじに おきました。\nでんしゃで いきました。にじかん ぐらい かかりました。\nそれから、ゆうめいな こうえんへ いきました。\nてんきは よかったです。はれでした。\nこうえんで しゃしんを とりました。\nひるは レストランで すしを たべました。おいしかったです。でも、たかかったです。\nそして、デパートで かいものを しました。かばんを ひとつ かいました。\nさいごに、よる くじに うちへ かえりました。\nつかれました。でも、とても たのしかったです。また いきたいです。"},
   {w:9,h:"まいあさの じかん (maiasa no jikan)",t:"まいあさ、ろくじに おきます。\nおきて、かおを あらって、はを みがきます。\nシャワーを あびてから、あさごはんを たべます。\nいま、コーヒーを のんでいます。\nそとは あめが ふっています。\nかさを もって、かいしゃへ いきます。\n「ちょっと まってください！」\nともだちが きました。いっしょに いきます。"},
   {w:9,h:"アンナさんの いま (anna-san no ima)",t:"はじめまして。わたしは アンナ です。\nポーランドに すんでいます。\nにほんの かいしゃで はたらいています。\nいま、にほんごを べんきょうしています。\nたなかさんを しっていますか。\nはい、しっています。ともだちです。\nたなかさんは けっこんしています。\nわたしは どくしんです。\nまいにち いそがしいですが、たのしいです。"},
   {w:10,h:"びじゅつかんで (bijutsukan de)",t:"びじゅつかんに つきました。\n「しゃしんを とっても いいですか。」\n「すみません、ここは とってはいけません。」\n「そうですか。じゃあ、ここに すわっても いいですか。」\n「はい、どうぞ。」\nえを みました。とても きれいでした。\nでも、えに さわっては いけません。\nたのしい いちにちでした。"},
   {w:10,h:"びょういんへ いきました (byouin e ikimashita)",t:"きのう、あたまが いたかったです。ねつも ありました。\nびょういんへ いきました。\n「どうしましたか。」\n「あたまが いたいです。せきも でます。」\n「かぜですね。この くすりを のんでください。」\n「おふろに はいっても いいですか。」\n「きょうは はいっては いけません。ゆっくり やすんでください。」\nともだちが でんわしました。「だいじょうぶ？」\n「うん。あ、ちがう… きょうは でかけない。うちで やすむ。」\nいま、げんきに なりました。"},
   {w:11,h:"ともだちとの かいわ (tomodachi to no kaiwa)",t:"「しゅうまつ、なにを した？」\n「ともだちに あって、えいがを みた。」\n「たのしかった？」\n「うん、さいこうだった！でも、えいがは ちょっと つまらなかった。」\n「そっか。わたしは うちで やすんだ。りょうりも した。」\n「りょうり、じょうずに できた？」\n「うーん、あまり じょうずじゃ なかった…」\n「まじ？おもしろいね！」"},
   {w:11,h:"たなかさんの はなし (tanaka-san no hanashi)",t:"たなかさんは、あした パーティーに いくと いいました。\nやまださんは、いかないと いいました。\n「どうしたんですか。」\n「しごとが あるんです。」\n「そうですか。ざんねんですね。」\nわたしは、パーティーは たのしいと おもいます。\nでも、しごとも たいせつだと おもいます。\nやまださんも つぎは きてほしいです。"},
   {w:12,h:"コーヒーと おちゃ (koohii to ocha)",t:"コーヒーと おちゃと どちらが すきですか。\nわたしは コーヒーのほうが すきです。\nでも、よるは おちゃのほうが いいです。\nきせつのなかで はるが いちばん すきです。\nはなが たくさん さきますから。\nめがねを かけている ひとは わたしの せんせいです。\nせんせいは おちゃより コーヒーが すきだと おもいます。"},
   {w:12,h:"せんしゅう みた えいが (senshuu mita eiga)",t:"せんしゅう ともだちと えいがを みました。\nみた えいがは とても おもしろかったです。\nえいがかんで、あの せが たかい ひとは だれですか。\nあかい ふくを きている おんなのひとは わたしの いもうとです。\nいもうとは えいがのなかで いちばん わらいました。\nこのまちで、あの えいがかんが いちばん ゆうめいです。\nまた いきたいです。"},
   {w:13,h:"わたしが できること (watashi ga dekiru koto)",t:"わたしは およぐことが できます。\nでも、はやく およげません。\nにほんごが すこし はなせます。かんじは よめません。\nピアノを ひくことが できます。\nりょうりも すこし できます。からいものは たべられません。\nしゅうまつは まんがを よんだり、ゲームを したり します。"},
   {w:13,h:"にほんへ いったことが あります (nihon e itta koto ga arimasu)",t:"わたしは にほんへ いったことが あります。\nふじさんに のぼったことも あります。とても つかれました。\nしんかんせんに のったことが あります。はやかったです。\nでも、おんせんへ いったことが ありません。\nいちども ゆうめいなひとに あったことが ありません。\nらいねん、もういちど いきたいです。"},
   {w:14,h:"たんじょうびの プレゼント (tanjoubi no purezento)",t:"きのうは ともだちの たんじょうびでした。\nわたしは はなと チョコレートを あげました。\nちちは わたしに とけいを くれました。\nそれは わたしの たんじょうびの プレゼントでした。\nらいねん、ともだちに ネクタイを あげる つもりです。\nでも、おかねが あまり ありません。\nだから、まいにち すこし ちょきんします。"},
   {w:14,h:"はなびに いきませんか (hanabi ni ikimasen ka)",t:"「どようびに いっしょに はなびに いきませんか。」\n「いいですね。いきましょう。」\n「なんじに どこで あいましょうか。」\n「ろくじに えきで あいましょう。」\nどようびは ひまですが、にちようびは ちょっと…\n「にちようびは どうですか。」と きかれました。\n「すみません、その ひは ちょっと つごうが わるいんですが…」\nけど、はなびは たのしみに しています。"},
   {w:15,h:"あめが ふったら (ame ga futtara)",t:"あした あめが ふったら、うちで えいがを みます。\nてんきが よかったら、こうえんへ いきたいです。\nこのボタンを おすと、きっぷが でます。\nはるに なると、はなが さきます。\nでんしゃが おくれたので、かいしゃに おくれました。\nやすみなのに、しごとを しました。\nたいへんな いちにちでした。"},
   {w:15,h:"きょうとへ りょこう (kyouto e ryokou)",t:"きょうと までの きっぷを ください。\nかたみちですか、おうふくですか。\nおうふくを おねがいします。\nきゅうこうに のると、はやく つきます。\nえきを でると、おおきい おてらが ありました。\nみちに まよいましたが、しんせつな ひとに ききました。\nよるは りょかんに とまりました。おんせんも ありました。\nすばらしい りょこうでした。"},
   {w:16,h:"わたしの いえと きんじょ (watashi no ie to kinjo)",t:"わたしの いえは えきの ちかくに あります。\nひが はいる あかるい へやが あります。\nだいどころは せまいですが、いまは ひろいです。\nきんじょに おいしい パンやが あります。\nやちんは すこし たかいんです。\nでも、この きんじょが だいすきです。\nきのう かった パンやの ケーキは さいこうでした。"},
   {w:16,h:"これからの ゆめ (korekara no yume)",t:"きょうで A2の べんきょうが おわります。\nむずかしい ときも ありましたが、やめませんでした。\nにほんごは むずかしいけど、おもしろいと おもいます。\nらいねん、にほんへ いく つもりです。\nにほんへ いったら、さくらを みたいです。\nそれから、しょうらい、ポルトに すみたいと おもいます。\nゆめが ある ひとは つよいと おもいます。\nみなさん、ありがとうございました。またあいましょう。"}
  ],
  dict: [
   {h:"Track 1 — numbers 0–99", t:"にじゅうご。 … ななじゅうはち。 … きゅうじゅうきゅう。 … よんじゅうに。 … じゅうさん。 … はちじゅう。 … ろくじゅうなな。 … ゼロ、いち、に。",
    k:"1. 25  2. 78  3. 99  4. 42  5. 13  6. 80  7. 67  8. 0, 1, 2"},
   {h:"Track 2 — phone numbers, digit by digit", t:"ゼロ、きゅう、ゼロ。 いち、に、さん、よん。 ご、ろく、なな、はち。 … ゼロ、はち、ゼロ。 きゅう、はち、なな、ろく。 ご、よん、さん、に。 … ゼロ、なな、ゼロ。 に、に、ご、ご。 いち、ゼロ、いち、ゼロ。 … ゼロ、きゅう、ゼロ。 よん、いち、よん、いち。 さん、さん、はち、はち。",
    k:"1. 090-1234-5678  2. 080-9876-5432  3. 070-2255-1010  4. 090-4141-3388"},
   {h:"Track 3 — prices in yen", t:"コーヒーは ごひゃくえん です。 … ケーキは にひゃくえん です。 … みずは ひゃくえん です。 … ティーシャツは せんえん です。 … かばんは にせんえん です。",
    k:"1. coffee 500 yen  2. cake 200 yen  3. water 100 yen  4. T-shirt 1000 yen  5. bag 2000 yen"},
   {"h":"Track 4 — clock times","t":"いま よじはんです。 … いま ごぜん くじです。 … いま しちじ じゅっぷんです。 … いま ごご さんじ ごふんです。 … いま じゅういちじ じゅうごふんです。 … いま ろくじはんです。","k":"1. 4:30  2. 9:00 a.m.  3. 7:10  4. 3:05 p.m.  5. 11:15  6. 6:30"},
   {"h":"Track 5 — dates & birthdays","t":"ごがつ にじゅうろくにちです。 … しちがつ はつかです。 … しがつ ついたちです。 … くがつ みっかです。 … じゅういちがつ じゅうごにちです。 … はちがつ ようかです。","k":"1. 5/26  2. 7/20  3. 4/1  4. 9/3  5. 11/15  6. 8/8"},
   {"h":"Track 6 — shopping: counters & prices","t":"りんごを みっつ ください。 … きってを ごまい ください。 … ビールを にほん ください。 … ケーキは よんひゃくえんです。 … きっぷは せんえんです。 … くすりは ななひゃくえんです。","k":"1. 3 apples  2. 5 stamps  3. 2 beers  4. cake 400 yen  5. ticket 1000 yen  6. medicine 700 yen"},
   {h:"Track 7 — big prices",t:"これは せんごひゃくえん です。 … あれは にせんはっぴゃくえん です。 … ぜんぶで さんぜんえん です。 … このかばんは ごせんきゅうひゃくえん です。 … このとけいは いちまんえん です。 … あのパソコンは にまんよんせんえん です。",k:"1. 1500 yen  2. 2800 yen  3. 3000 yen  4. 5900 yen  5. 10000 yen  6. 24000 yen"},
   {h:"Track 8 — hotel booking numbers",t:"シングルを いっぱく、よんせんえん です。 … ツインを にはく、はっせんえん です。 … へやは さんがいです。 … チェックインは よじからです。 … チェックアウトは じゅういちじまでです。",k:"1. single, 1 night, 4000 yen  2. twin, 2 nights, 8000 yen  3. 3rd floor  4. check-in from 4:00  5. check-out by 11:00"},
   {h:"Track 9 — trains & platforms",t:"にばんせんから しゅっぱつします。 … つぎの でんしゃは くじ じゅっぷんです。 … きゅうこうは よんばんせんです。 … とうちゃくは じゅうにじ にじゅっぷんです。 … のりかえに さんじゅっぷん ぐらい かかります。",k:"1. platform 2  2. next train 9:10  3. express, platform 4  4. arrival 12:20  5. transfer takes about 30 minutes"},
   {h:"Track 10 — years, times & experience",t:"にほんごを にひゃく にちかん べんきょうしました。 … アンナさんは にじゅうごさいです。 … さんかい にほんへ いったことが あります。 … きょうは ごじゅっぷん べんきょうしました。 … きょうは ひゃくじゅうにちめです。",k:"1. studied Japanese 200 days  2. 25 years old  3. been to Japan 3 times  4. studied 50 minutes today  5. today is day 112"}
  ],
  travel: [
   {h:"🚉 Station & taxi", rows:[
     ["すみません、えきは どこ ですか。","(sumimasen, eki wa doko desu ka) excuse me, where is the station?"],
     ["トイレは どこ ですか。","(toire wa doko desu ka) where is the toilet?"],
     ["きっぷを ください。","(kippu o kudasai) a ticket, please"],
     ["タクシーを おねがいします。","(takushii o onegaishimasu) a taxi, please"],
     ["とうきょうまで おねがいします。","(toukyou made onegaishimasu) to Tokyo, please"],
     ["ここです。","(koko desu) it's here / right here"]]},
   {h:"🍜 Restaurant survival", rows:[
     ["メニューを おねがいします。","(menyuu o onegaishimasu) the menu, please"],
     ["おすすめは なん ですか。","(osusume wa nan desu ka) what do you recommend?"],
     ["いただきます！","(itadakimasu!) the pre-meal thanks — said before eating"],
     ["ごちそうさまでした。","(gochisousama deshita) the post-meal thanks — said after eating"],
     ["おかいけいを おねがいします。","(okaikei o onegaishimasu) the bill, please"]]},
   {h:"🆘 When you're lost", rows:[
     ["わかりません。","(wakarimasen) I don't understand"],
     ["もういちど おねがいします。","(mou ichido onegaishimasu) one more time, please"],
     ["ゆっくり おねがいします。","(yukkuri onegaishimasu) slowly, please"],
     ["えいごが わかりますか。","(eigo ga wakarimasu ka) do you understand English?"],
     ["だいじょうぶです。","(daijoubu desu) it's OK / I'm fine"],
     ["たすけて！","(tasukete!) help!"]]},
   {h:"🏨 Hotel check-in", rows:[
     ["チェックインを おねがいします。","(chekkuin o onegaishimasu) check-in, please"],
     ["よやくは アンナ です。","(yoyaku wa anna desu) the reservation is under Anna — swap in your name"],
     ["ワイファイは ありますか。","(waifai wa arimasu ka) do you have wi-fi?"],
     ["パスワードは なん ですか。","(pasuwaado wa nan desu ka) what's the password?"],
     ["おやすみなさい。","(oyasuminasai) good night"]]},
   {"h":"🛒 Konbini & shopping","rows":[["ふくろを おねがいします。","(fukuro o onegaishimasu) a bag, please"],["ふくろは いりません。","(fukuro wa irimasen) I don't need a bag"],["あたためて ください。","(atatamete kudasai) please heat it up — the konbini bento classic"],["カードで おねがいします。","(kaado de onegaishimasu) by card, please"],["げんきんで おねがいします。","(genkin de onegaishimasu) in cash, please"],["おはしを ください。","(ohashi o kudasai) chopsticks, please"]]},
   {"h":"🚆 Trains & platforms","rows":[["とうきょうまでの きっぷを ください。","(toukyou made no kippu o kudasai) a ticket to Tokyo, please"],["この でんしゃは とうきょうに いきますか。","(kono densha wa toukyou ni ikimasu ka) does this train go to Tokyo?"],["つぎの えきは どこですか。","(tsugi no eki wa doko desu ka) what's the next station?"],["なんばんせんですか。","(nanbansen desu ka) which platform (track number)?"],["のりかえは どこですか。","(norikae wa doko desu ka) where do I change trains?"],["しゅうでんは なんじですか。","(shuuden wa nanji desu ka) what time is the last train?"]]},
   {"h":"🗣 Small talk & new friends","rows":[["おなまえは なんですか。","(onamae wa nan desu ka) what's your name?"],["どこから きましたか。","(doko kara kimashita ka) where are you from?"],["ポーランドから きました。","(poorando kara kimashita) I'm from Poland — swap in your country"],["にほんは はじめてです。","(nihon wa hajimete desu) it's my first time in Japan"],["いっしょに しゃしんを とりませんか。","(issho ni shashin o torimasen ka) shall we take a photo together?"],["また あいましょう。","(mata aimashou) let's meet again"]]},
   {"h":"💊 Pharmacy & health","rows":[["くすりやは どこですか。","(kusuriya wa doko desu ka) where is a pharmacy?"],["あたまが いたいです。","(atama ga itai desu) my head hurts"],["おなかが いたいです。","(onaka ga itai desu) my stomach hurts"],["かぜを ひきました。","(kaze o hikimashita) I caught a cold"],["ねつが あります。","(netsu ga arimasu) I have a fever"],["びょういんに いきたいです。","(byouin ni ikitai desu) I want to go to a hospital"]]},
   {"h":"🎎 Being a good guest","rows":[["おじゃまします。","(ojamashimasu) said when entering someone's home"],["しつれいします。","(shitsurei shimasu) excuse me — entering or leaving a room"],["おせわに なりました。","(osewa ni narimashita) thank you for looking after me"],["けっこうです。","(kekkou desu) no thank you, I'm fine"],["すごい！","(sugoi!) wow, amazing!"],["かわいい！","(kawaii!) cute!"]]},
   {h:"⛩ Temples, shrines & festivals",rows:[["おてらは どこ ですか。","(otera wa doko desu ka) where is the temple?"],["じんじゃも みたいです。","(jinja mo mitai desu) I want to see a shrine too"],["おんせんに はいっても いいですか。","(onsen ni haitte mo ii desu ka) may I get into the hot spring?"],["なつまつりは いつ ですか。","(natsu matsuri wa itsu desu ka) when is the summer festival?"],["はなびは なんじから ですか。","(hanabi wa nanji kara desu ka) what time do the fireworks start?"],["しゃしんを とっても いいですか。","(shashin o totte mo ii desu ka) may I take a photo?"]]}
  ]
};
