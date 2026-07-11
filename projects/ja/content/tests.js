// Test bank content: Japanese — placement test, 2 alternate weekly tests (B-versions), no final.
// The in-course tests (days 6 and 13) live in content/course-a1.js; every question here is NEW.
// placement/final may be null — the engine skips those blocks. Score ids stay place/t{w}/final.
// Single variant (polite desu/masu, Tokyo standard) — no {a||b} tokens needed.
// WRITING RULES: Japanese in questions is kana + romaji (no kanji); every ANSWER is romaji only
// (Hepburn, no macrons, kana-faithful long vowels: kyuu, koohii, keeki, sayounara; particles wa / o / e).
// Alternatives split on " / "; optional watashi-wa is listed as a full alternative, never a parenthesis.
window.STUDY_CONTENT = window.STUDY_CONTENT || {};
window.STUDY_CONTENT.tests = {
  eyebrow: 'Companion to the 56-day Nihongo foundation · every question here is NEW (not from the course)',
  h1em: 'placement + a fresh B-version of both tests',
  sub: 'Coming back after a break? Take the placement test and land on the right re-entry day. Want to re-test a week without seeing questions you\'ve memorized? Both weekly tests here are fresh B-versions. Answer everything on paper first, then reveal — and type every answer in romaji (Latin letters), never in kana.',
  placement:
{h:"Placement test — where should I start?", why:"Three questions per week, in course order. Do them ALL on paper first, then reveal. Find the FIRST week-block where you got fewer than 2 of 3 right — start (or restart) at that week, day 1. Everything before it is yours. Answers in romaji, as always.",
   q:[
    ["W1 · Say: I am Anna →","watashi wa anna desu / anna desu"],
    ["W1 · Ask: is that (near you) tea? →","sore wa ocha desu ka"],
    ["W1 · 63 →","rokujuusan / roku-juu-san"],
    ["W2 · Say: I am not an office worker →","watashi wa kaishain ja arimasen / kaishain ja arimasen"],
    ["W2 · Say: I drink water →","mizu o nomimasu / watashi wa mizu o nomimasu"],
    ["W2 · Order: bread and coffee, please →","pan to koohii o kudasai"]
   ],
   score:"<b>Reading your result:</b> fewer than 2 right in the W1 block = true beginner — perfect, start at day 1. W1 solid but W2 shaky = jump straight to day 8. Both blocks ≥2? You've outgrown the foundation — do day 14's story as a victory lap (both lanterns lit 🏮🏮), then ask your tutor what comes next."}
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
   {"w":8,"q":[["Ask: Where is the convenience store? →","konbini wa doko desu ka"],["Say: Please turn right at the traffic light. →","shingou de migi ni magatte kudasai"],["Say: The post office is to the left of the bank. →","yuubinkyoku wa ginkou no hidari desu"],["Say: We are a family of three. →","sannin kazoku desu"],["Say: I have one son. →","musuko ga hitori imasu"],["Say: My grandmother is a cheerful person. — use げんき (genki) + な →","sobo wa genkina hito desu / sobo wa genki na hito desu"],["Order: Five stamps, please. →","kitte o gomai kudasai"],["Say: First, I went to the bank. — use まず (mazu) →","mazu, ginkou e ikimashita / mazu, ginkou ni ikimashita"],["Ask: Is the station far? →","eki wa tooi desu ka"],["Say: I want to write a letter. →","tegami o kakitai desu / tegami ga kakitai desu"]]}
  ],
  final: null
};
