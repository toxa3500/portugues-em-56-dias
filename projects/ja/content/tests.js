// Test bank content: Japanese — placement test, 16 alternate weekly tests (A1 + A2), no final.
// The in-course week tests (day 6 of each week) live in content/course-a1.js + course-a2.js; every question here is NEW.
// The placement covers the full 16-week span (A1 + A2), pt-style: 48 questions, 3 per week, in
// course order, each block testing that week's NEW core material (fresh questions, not the weekly
// tests). placementWeek buckets them 3-per-week and returns the first week with < 2/3 correct.
// placement/final may be null — the engine skips those blocks. Score ids stay place/t{w}/final.
// Single variant (polite desu/masu, Tokyo standard) — no {a||b} tokens needed.
// WRITING RULES: Japanese in questions is kana + romaji (no kanji); every ANSWER is romaji only
// (Hepburn, no macrons, kana-faithful long vowels: kyuu, koohii, keeki, sayounara; particles wa / o / e).
// Alternatives split on " / "; optional watashi-wa is listed as a full alternative, never a parenthesis.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.tests = {
  eyebrow: 'Companion to the 56-day Nihongo foundation · every question here is NEW (not from the course)',
  h1em: 'placement + a fresh B-version of every weekly test',
  sub: 'Coming back after a break? Take the placement test and land on the right re-entry day. Want to re-test a week without seeing questions you\'ve memorized? Every weekly test here is a fresh B-version. Answer everything on paper first, then reveal — and type every answer in romaji (Latin letters), never in kana.',
  placement:
{weeks:16, h:"Placement test — where should I start?", why:"48 questions, 3 per week, in course order (A1 + A2). Do them ALL on paper first, then reveal. Find the FIRST week-block where you got fewer than 2 of 3 right — start (or restart) at that week, day 1. Everything before it is yours. Answers in romaji, as always.",
   q:[
    ["W1 · Greet someone in the morning →","ohayou gozaimasu"],
    ["W1 · Say: I am a student →","watashi wa gakusei desu / gakusei desu"],
    ["W1 · Say: this is a pen (near me) →","kore wa pen desu"],
    ["W2 · Say: I am not a teacher →","watashi wa sensei ja arimasen / sensei ja arimasen"],
    ["W2 · Say: I read a book →","hon o yomimasu / watashi wa hon o yomimasu"],
    ["W2 · Order: coffee and bread, please →","koohii to pan o kudasai"],
    ["W3 · Say: there is a cat under the table →","teeburu no shita ni neko ga imasu"],
    ["W3 · Ask: where is the bank? →","ginkou wa doko ni arimasu ka / ginkou wa doko desu ka"],
    ["W3 · Say: my teacher's book →","sensei no hon"],
    ["W4 · Say: it's 6 o'clock →","rokuji desu"],
    ["W4 · Ask: what time do you get up? →","nanji ni okimasu ka"],
    ["W4 · Say: I work from 9 to 5 →","kuji kara goji made hatarakimasu"],
    ["W5 · Say: I don't watch TV much (amari) →","terebi o amari mimasen"],
    ["W5 · Say: yesterday I bought a book →","kinou hon o kaimashita"],
    ["W5 · Say: I ate dinner at a restaurant →","resutoran de bangohan o tabemashita"],
    ["W6 · Say: it's not new →","atarashikunai desu"],
    ["W6 · Say: yesterday was cold →","kinou wa samukatta desu"],
    ["W6 · Say: the book was interesting (past) →","hon wa omoshirokatta desu"],
    ["W7 · Say: I want to eat sushi →","sushi o tabetai desu / sushi ga tabetai desu"],
    ["W7 · Invite: won't you watch a movie together? →","issho ni eiga o mimasen ka"],
    ["W7 · Say: let's go to the park →","kouen e ikimashou / kouen ni ikimashou"],
    ["W8 · Ask: where is the station? →","eki wa doko desu ka"],
    ["W8 · Say: I have two children →","kodomo ga futari imasu"],
    ["W8 · Order: three stamps, please →","kitte o sanmai kudasai"],
    ["W9 · Please open the window →","mado o akete kudasai"],
    ["W9 · Ask: what are you doing now? →","ima nani o shite imasu ka"],
    ["W9 · Say: my father works at a bank →","chichi wa ginkou de hataraite imasu"],
    ["W10 · Ask: may I take a photo here? →","koko de shashin o totte mo ii desu ka"],
    ["W10 · Say: you must not smoke here →","koko de tabako o sutte wa ikemasen"],
    ["W10 · Dictionary form of nomimasu (to drink) →","nomu"],
    ["W11 · Plain past of ikimasu (to go) →","itta"],
    ["W11 · Say: I think this book is interesting →","kono hon wa omoshiroi to omoimasu"],
    ["W11 · Explain: I have a headache, you see (n desu) →","atama ga itai n desu"],
    ["W12 · Say: Tokyo is bigger than Kyoto →","toukyou no hou ga kyouto yori ookii desu"],
    ["W12 · Ask: coffee or tea, which do you like better? →","koohii to ocha to dochira ga suki desu ka"],
    ["W12 · Say: the person who is drinking tea is my older sister →","ocha o nonde iru hito wa ane desu"],
    ["W13 · Say: I can speak Japanese →","nihongo ga hanasemasu / nihongo o hanasu koto ga dekimasu"],
    ["W13 · Potential form of yomimasu (to read) →","yomemasu"],
    ["W13 · Ask: have you ever been to Japan? →","nihon ni itta koto ga arimasu ka"],
    ["W14 · Say: I gave flowers to my mother →","haha ni hana o agemashita"],
    ["W14 · Say: my friend gave me a book →","tomodachi ga watashi ni hon o kuremashita / tomodachi ga hon o kuremashita"],
    ["W14 · Say: I intend to go to Japan next year →","rainen nihon ni iku tsumori desu / rainen nihon e iku tsumori desu"],
    ["W15 · Say: if it's cheap, I will buy it →","yasukattara, kaimasu"],
    ["W15 · Say: if you go straight, there is a station →","massugu iku to, eki ga arimasu"],
    ["W15 · Say: because it's expensive, I won't buy it →","takai node, kaimasen"],
    ["W16 · Say: the restaurant next to the station is famous →","eki no tonari ni aru resutoran wa yuumei desu"],
    ["W16 · Explain: I bought a new car, you see (n desu) →","atarashii kuruma o katta n desu"],
    ["W16 · Say: I think this city is quieter than Osaka →","kono machi wa oosaka yori shizuka da to omoimasu"]
   ],
   score:"<b>Reading your result:</b> the first block where you got fewer than 2 of 3 = your re-entry week (that week, day 1). Everything before it is yours. All 16 blocks solid? You've finished A1 + A2 — go straight to real conversation and native material, or ask your tutor for a next-level plan. Answers in romaji, as always."}
  ,
  tests: [
   {w:1,q:[
    ["Greet someone in the evening →","konbanwa"],
    ["Say good night before going to sleep →","oyasuminasai"],
    ["Say: I am Polish →","watashi wa poorando-jin desu / poorando-jin desu"],
    ["Close your self-introduction with the set phrase →","douzo yoroshiku onegaishimasu / yoroshiku onegaishimasu"],
    ["Turn it into a question: たなかさんは にほんじん です (tanaka-san wa nihon-jin desu) →","tanaka-san wa nihon-jin desu ka"],
    ["Say goodbye (formal, for a longer parting) →","sayounara"],
    ["9 →","kyuu / ku"],
    ["78 →","nanajuuhachi / nana-juu-hachi"],
    ["Ask: what is that? (the thing near your friend) →","sore wa nan desu ka"],
    ["Say: that (over there) is a book →","are wa hon desu"]
   ]},
   {w:2,q:[
    ["Say: I am not Japanese →","watashi wa nihon-jin ja arimasen / nihon-jin ja arimasen"],
    ["Answer, keeping the pointer particle: だれが せんせい ですか (dare ga sensei desu ka) — it's Anna-san →","anna-san ga sensei desu"],
    ["Say: I study Japanese →","nihongo o benkyou shimasu / watashi wa nihongo o benkyou shimasu"],
    ["Say: I don't drink juice →","juusu wa nomimasen / juusu o nomimasen"],
    ["Say: I like apples very much →","ringo ga totemo suki desu"],
    ["Order tea and cake politely →","ocha to keeki o kudasai"],
    ["Ask: how much is this? →","kore wa ikura desu ka"],
    ["2000 yen →","nisen en / nisenen"],
    ["Ask the shop staff: do you have bags? →","kaban wa arimasu ka"],
    ["React: it's cheap, isn't it! →","yasui desu ne"]
   ]},
   {"w":3,"q":[["Say: There is a window in the room. →","heya ni mado ga arimasu / mado wa heya ni arimasu"],["Say: There is a woman over there. →","asoko ni onna no hito ga imasu"],["Say: The dog is behind the door. →","inu wa doa no ushiro ni imasu"],["Say: The phone is on the bed. →","keitai wa beddo no ue ni arimasu"],["Ask: Where is the TV? →","terebi wa doko ni arimasu ka"],["Say: I have an older sister. (lit. an older sister exists) →","ane ga imasu"],["Say: my friend's key →","tomodachi no kagi"],["Say: There is no chair. →","isu wa arimasen / isu ga arimasen"],["Say: There is also a book. →","hon mo arimasu"],["Say: I drink tea with my mother. →","haha to ocha o nomimasu"]]},
   {"w":4,"q":[["Say: It's 8 o'clock. →","hachiji desu"],["Say: It's 7 a.m. (watch the irregular hour!) →","gozen shichiji desu"],["Say: It's half past one. →","ichiji han desu"],["Say: I go to bed at 10. →","juuji ni nemasu"],["Ask: What time do you work? →","nanji ni hatarakimasu ka"],["Say: Today is Tuesday. →","kyou wa kayoubi desu"],["Say: I study every night. →","maiban benkyou shimasu"],["Say: Class is from 2 to 3. →","jugyou wa niji kara sanji made desu"],["Say: I work from Tuesday to Saturday. →","kayoubi kara doyoubi made hatarakimasu"],["Say: I go to the station at 9. →","kuji ni eki e ikimasu / kuji ni eki ni ikimasu"]]},
   {"w":5,"q":[["Answer no: おんがくを ききますか (ongaku o kikimasu ka) →","iie, kikimasen"],["Say: I don't drink coffee much — use あまり (amari) →","koohii o amari nomimasen"],["Say: I don't eat bread at all — use ぜんぜん (zenzen) →","pan o zenzen tabemasen"],["Say: This morning I drank tea. →","kesa ocha o nomimashita"],["Say: Last week I bought a bag. →","senshuu kaban o kaimashita"],["Say: The day before yesterday I met the teacher. (に) →","ototoi sensei ni aimashita"],["Say: Yesterday I didn't study. →","kinou benkyou shimasendeshita / kinou benkyou shimasen deshita"],["Say: I ate lunch at a café. →","kafe de hirugohan o tabemashita"],["Say: I watched a movie at home. (いえ) →","ie de eiga o mimashita"],["Say: Then I returned home. — use それから (sorekara) →","sorekara uchi ni kaerimashita / sorekara uchi e kaerimashita"]]},
   {"w":6,"q":[["Say: It's not cheap. →","yasukunai desu"],["Say: This tea is not tasty. →","kono ocha wa oishikunai desu"],["Say: Yesterday was hot. →","kinou wa atsukatta desu"],["Say: The test was not easy. →","tesuto wa yasashikunakatta desu"],["Say: The movie was good. (past — irregular いい!) →","eiga wa yokatta desu"],["Say: The room is not clean. (な-adjective) →","heya wa kirei ja arimasen"],["Say: The station was lively. →","eki wa nigiyaka deshita"],["Say: The café was not famous. →","kafe wa yuumei ja arimasen deshita"],["Say: a kind person — use しんせつ (shinsetsu) →","shinsetsuna hito / shinsetsu na hito"],["Say: My older brother is tall. (fixed phrase) →","ani wa se ga takai desu"]]},
   {"w":7,"q":[["Say: I want to drink green tea. →","ocha o nomitai desu / ocha ga nomitai desu"],["Say: I don't want to go to the gym. →","jimu ni ikitakunai desu / jimu e ikitakunai desu"],["Ask: What do you want to drink? →","nani o nomitai desu ka / nani ga nomitai desu ka"],["Invite: Won't you go to the sea together? →","issho ni umi e ikimasen ka / issho ni umi ni ikimasen ka"],["Say: Let's watch a movie. →","eiga o mimashou"],["Order: One beer, please. (watch the counter sound!) →","biiru o ippon kudasai"],["Order: Two tickets, please. →","chiketto o nimai kudasai"],["Say: April 5th. →","shigatsu itsuka"],["Say: I go to the station by bicycle. →","jitensha de eki e ikimasu / jitensha de eki ni ikimasu"],["Say: It takes about two hours. →","nijikan gurai kakarimasu"]]},
   {"w":8,"q":[["Ask: Where is the convenience store? →","konbini wa doko desu ka"],["Say: Please turn right at the traffic light. →","shingou de migi ni magatte kudasai"],["Say: The post office is to the left of the bank. →","yuubinkyoku wa ginkou no hidari desu"],["Say: We are a family of three. →","sannin kazoku desu"],["Say: I have one son. →","musuko ga hitori imasu"],["Say: My grandmother is a cheerful person. — use げんき (genki) + な →","sobo wa genkina hito desu / sobo wa genki na hito desu"],["Order: Five stamps, please. →","kitte o gomai kudasai"],["Say: First, I went to the bank. — use まず (mazu) →","mazu, ginkou e ikimashita / mazu, ginkou ni ikimashita"],["Ask: Is the station far? →","eki wa tooi desu ka"],["Say: I want to write a letter. →","tegami o kakitai desu / tegami ga kakitai desu"]]},
   {w:9,q:[["Te-form of もちます (to hold, to carry) →","motte"],["Te-form of しめます (to close) →","shimete"],["Please turn on the light →","denki o tsukete kudasai"],["Please close the window →","mado o shimete kudasai"],["Please carry this bag →","kono kaban o motte kudasai"],["Ask: what is he doing now? →","kare wa ima nani o shite imasu ka"],["Say: I am cooking right now →","ima ryouri o shite imasu / ima ryouri shite imasu"],["Say: My older sister works at a company →","ane wa kaisha de hataraite imasu"],["Say: I don't know Mr. Yamada →","yamada-san o shirimasen"],["Say: After washing my face, I get dressed →","kao o aratte kara, kigaemasu"]]},
   {w:10,q:[["Ask: May I use this pen? →","kono pen o tsukatte mo ii desu ka"],["Ask: May I turn on the light here? →","koko de denki o tsukete mo ii desu ka"],["Say: You must not enter here →","koko ni haitte wa ikemasen"],["Say: You must not throw trash in this river →","kono kawa ni gomi o sutete wa ikemasen"],["Say: My throat hurts, and I have a fever →","nodo ga itai desu. netsu mo arimasu."],["Say: You must not smoke inside the hospital →","byouin no naka de tabako o sutte wa ikemasen"],["Dictionary form of かきます (to write) →","kaku"],["Nai-form of のみます (to drink) →","nomanai"],["Answer casually: Yeah, I'm going →","un, iku"],["Say casually: I don't eat meat at all →","niku wa zenzen tabenai"]]},
   {w:11,q:[["Plain past of よみます (to read) →","yonda"],["Plain past of かえります (to go home) →","kaetta"],["Plain past negative of たべます (to eat) →","tabenakatta"],["Say casually: The test was easy →","tesuto wa kantan datta"],["Say casually: The movie was boring →","eiga wa tsumaranakatta"],["Say: I think Japanese is fun →","nihongo wa tanoshii to omoimasu"],["Say: I think the party was interesting →","paatii wa omoshirokatta to omoimasu"],["Report: My friend said the food was delicious →","tomodachi wa tabemono wa oishikatta to iimashita / tomodachi wa tabemono ga oishikatta to iimashita"],["Explain: I have a stomachache, you see (んです) →","onaka ga itai n desu"],["Explain: I don't have time, you see (んです) →","jikan ga nai n desu"]]},
   {w:12,q:[["Say: Kyoto is quieter than Osaka →","kyouto no hou ga oosaka yori shizuka desu"],["Say: This café is more convenient than that shop →","kono kafe no hou ga sono mise yori benri desu"],["Ask: Trains or buses, which is faster? →","densha to basu to dochira ga hayai desu ka"],["Say: I like Japanese food better than Western food →","washoku no hou ga youshoku yori suki desu"],["Ask: Among towns, where do you want to live the most? →","machi no naka de doko ni ichiban sumitai desu ka"],["Say: Mt. Fuji is the most famous mountain in Japan →","fujisan wa nihon de ichiban yuumei na yama desu"],["Say: the woman who is wearing a hat →","boushi o kabutte iru onna no hito"],["Say: The person who doesn't drink coffee is my older brother →","koohii o nomanai hito wa ani desu"],["Say: the restaurant I want to go to next week →","raishuu ikitai resutoran"],["Say: I think Kyoto is more beautiful than Tokyo →","kyouto no hou ga toukyou yori kirei da to omoimasu"]]},
   {w:13,q:[["Say: I can play the piano →","piano ga hikemasu / piano o hiku koto ga dekimasu"],["Say: I can't cook →","ryouri ga dekimasen / ryouri suru koto ga dekimasen"],["Ask: Can you read kanji? →","kanji o yomu koto ga dekimasu ka"],["Potential form of かきます (to write) →","kakemasu"],["Potential form of みます (to see, to watch) →","miraremasu"],["Say: I can't drink alcohol →","osake ga nomemasen"],["Ask: Have you ever eaten natto? →","nattou o tabeta koto ga arimasu ka"],["Say: I have never eaten natto →","ichido mo nattou o tabeta koto ga arimasen"],["Say: On weekends I do things like cook and read manga →","shuumatsu wa ryouri o shitari, manga o yondari shimasu"],["Say: Yesterday I chatted with a friend and lazed around, among other things →","kinou wa tomodachi to shabettari, gorogoro shitari shimashita"]]},
   {w:14,q:[["Say: I gave a book to my friend →","tomodachi ni hon o agemashita"],["Say: I received flowers from my teacher →","sensei ni hana o moraimashita / sensei kara hana o moraimashita"],["Say: My mother gave me chocolate →","haha ga watashi ni chokoreeto o kuremashita / haha ga chokoreeto o kuremashita"],["Ask: Who gave you that bag? →","dare ga sono kaban o kuremashita ka"],["Say: I intend to study Japanese every day →","mainichi nihongo o benkyou suru tsumori desu"],["Say: I don't intend to drink coffee tonight →","konban koohii o nomanai tsumori desu"],["Say: Next month there's a party planned →","raigetsu wa paatii no yotei desu"],["Say: It's cold, but it's fun →","samui desu kedo tanoshii desu / samui desu ga tanoshii desu"],["Say: I was tired. So I rested at home →","tsukaremashita. dakara uchi de yasumimashita."],["Say: Sorry, that day I have a meeting →","sumimasen, sono hi wa kaigi ga arimasu"]]},
   {w:15,q:[["Say: If I have time, I will call my friend →","jikan ga attara, tomodachi ni denwa shimasu"],["Say: If it's cheap, I want to buy it →","yasukattara, kaitai desu"],["Say: If you turn left, there is a park →","hidari ni magaru to, kouen ga arimasu"],["Say: When it becomes evening, it gets cold →","yoru ni naru to, samuku narimasu"],["Say: Because I feel unwell, I will not go to work →","guai ga warui node, shigoto ni ikimasen"],["Say: Although it is winter, it is warm today →","fuyu na noni, kyou wa atatakai desu"],["Order: a one-way ticket to Osaka, please →","oosaka made no katamichi o kudasai"],["Ask: What time does the train arrive? →","densha wa nanji ni touchaku shimasu ka"],["Order: a single room for two nights, please →","shinguru o nihaku onegaishimasu"],["Say: If it's expensive, I won't book it →","takakattara, yoyaku shimasen"]]},
   {w:16,q:[["Say: The bakery in front of my house is famous →","uchi no mae ni aru panya wa yuumei desu"],["Explain: I moved last week, you see (んです) →","senshuu hikkoshi shita n desu"],["Say: One day, we got lost near the station →","aru hi, eki no chikaku de michi ni mayoimashita"],["Say: I was surprised, but in the end it was fun →","bikkuri shimashita ga, saigo wa tanoshikatta desu"],["Say: I think this town is more convenient than Tokyo →","kono machi wa toukyou yori benri da to omoimasu"],["Explain: I'm a little lonely, you see (んです) →","sukoshi sabishii n desu"],["Say: I agree with your opinion →","anata no iken ni sansei desu"],["Te-form of はなします (to speak) →","hanashite"],["Say: If I have time next year, I intend to travel to Kyoto →","rainen jikan ga attara, kyouto e ryokou suru tsumori desu / rainen jikan ga attara, kyouto ni ryokou suru tsumori desu"],["Say: In the future, I want to live in Porto, and I'll do my best →","shourai, poruto ni sumitai desu. ganbarimasu."]]}
  ],
  final: null
};
