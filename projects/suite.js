/* ============================================================================
   projects/suite.js — shared runtime for every page of the study suite
   ============================================================================
   Loaded statically right after projects/registry.js + claude-inbox.js on
   every page (dashboard + the six app engines). Owns the cross-page plumbing
   that used to be copy-pasted per page:

     STUDY.boot(cfg)        project resolution, language pills, dynamic
                            injection of the active project's manifest and
                            content files, then hand-off to the page's __BOOT
     STUDY.loadSeen()       the inbox applied-once registry (+ v2 migration)
     STUDY.applyInbox(...)  apply claude-inbox.js commands once per page
     STUDY.clip/copyText    clipboard helpers that also work on file://
     STUDY.ttsVoice(...)    speechSynthesis voice selection per variant
     STUDY.themeInit()      the floating theme toggle button
     window.__sparks(x,y)   milestone confetti

   Engines keep only app-specific logic. Full architecture: API.md §0.
   Everything is plain ES5 on purpose — the suite runs from file:// with no
   build step, so this file must parse in any browser engine as-is.
   ========================================================================= */
(function(){
  var STUDY = window.STUDY = {};

  /* ---------- variant token resolver factory (B1) ---------- */
  /**
   * Build a resolver for content variant tokens `{a||b}` (see API.md §0/§7).
   * This is the single home of the token grammar that used to be copy-pasted
   * as a local `function T(s){…}` in every engine.
   *
   * @param getIdx  function() -> the LIVE active variant index (0-based). The
   *                returned resolver reads it on EVERY call, so flipping the
   *                variant (VARIDX) takes effect immediately with no rebuild.
   *
   * Returns function(s) -> s with every `{p0||p1||…}` token replaced by the
   * part at the current index, CLAMPED to the last part (an index past the
   * end yields the final branch — a two-branch token still renders sensibly
   * for a hypothetical third variant). An empty branch (`{a||}`) yields '';
   * tokens don't nest; a string with no token passes through unchanged.
   * Same regex and clamp semantics as the originals it replaces.
   */
  STUDY.mkT = function(getIdx){
    return function(s){return s.replace(/\{([^{}]*\|\|[^{}]*)\}/g,function(m,body){
      var p=body.split('||'), i=getIdx();
      /* clamp the variant index: a negative/NaN index (a caller bug, a corrupt stored value)
         must fall back to the FIRST form, never `p[-1]`/`p[NaN]` = undefined, which would
         render the literal string "undefined" into the student's content. A too-high index
         still degrades to the LAST form (the pre-existing Math.min behaviour). */
      i = (i>=0) ? Math.min(Math.floor(i), p.length-1) : 0;
      return p[i];
    });};
  };

  /* ---------- local calendar date (B2) ---------- */
  /**
   * A zero-padded LOCAL calendar date as 'YYYY-MM-DD'.
   *
   * @param d  optional Date to format; defaults to `new Date()` (today).
   *
   * Deliberately built from getFullYear/getMonth/getDate rather than
   * toISOString().slice(0,10): the latter returns the UTC date, which near
   * midnight is a DIFFERENT calendar day than the local one a session or
   * daily goal is recorded under. This IS the padded-local implementation the
   * "NOT toISOString / UTC-drift" comments across the suite asked for.
   */
  STUDY.todayLocal = function(d){
    d = d || new Date();
    function p(n){return (n<10?'0':'')+n;}
    return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
  };

  /**
   * Normalize a stored 'YYYY-M-D' or 'YYYY-MM-DD' date string to padded 'YYYY-MM-DD'.
   *
   * Dates written by todayLocal are already padded, but LEGACY values (and anything a
   * page built itself with an unpadded getMonth()+1) can be 'YYYY-M-D'. Comparing a
   * padded key against an unpadded one silently fails for any single-digit month or day
   * — which is what made the dashboard read "0 reviews today" on ~75% of days (bug H1).
   * Every date comparison across the suite goes through this ONE helper so a stored date
   * and today's key are padded the same way. A non-3-part string is returned unchanged.
   */
  STUDY.padDate = function(s){
    var pt = String(s || '').split('-');
    return pt.length === 3 ? pt[0]+'-'+('0'+pt[1]).slice(-2)+'-'+('0'+pt[2]).slice(-2) : String(s || '');
  };

  /* ---------- dictation answer digit-signature (H2) ---------- */
  /**
   * The digit signature of a dictation answer: drop any parenthetical note FIRST, then
   * keep only digits. A key's parentheses hold authoring hints, never spoken content
   * ("train: 7:00 (not 6)", "12:00 (noon)"), so a digit that lives inside one — the 6 in
   * "(not 6)" — must not leak into the comparison. Without the strip that stray 6 made the
   * item's signature "7006", which no transcription of 7:00 ("700") could ever match, so
   * the item was unpassable and its whole dictation track unwinnable (bug H2). Applied to
   * BOTH the key and the student's line so the two are normalized identically — the same
   * "one padding rule for both sides" lesson as padDate. Digits-only also means "4,50" /
   * "4.50" / "450" all collapse to the same signature.
   */
  STUDY.dictDigits = function(s){
    /* drop parenthetical notes (H2), then take each run of digits and STRIP its leading
       zeros before joining — so a zero-padded transcription matches the key ("08:30" ==
       "8:30", "00:00" == "0:00"), which pure digit-concatenation rejected (M13). An
       all-zero group collapses to a single "0". Both the key and the student's line go
       through this, so matching stays symmetric; only the canonical signature changes. */
    var groups = String(s == null ? '' : s).replace(/\([^)]*\)/g, '').match(/\d+/g) || [];
    return groups.map(function(g){ return g.replace(/^0+(?=\d)/, ''); }).join('');
  };

  /* ---------- open / model answer detection (H3) ---------- */
  /**
   * Is this authored answer OPEN — a model to SHOW, not something to auto-grade?
   *
   * Two answer shapes can never string-match a real reply, so grading them marks a correct
   * answer WRONG — and in a persisted test block, saves that wrong score (bug H3: the day-56
   * final graded a passing student ~5/12 and stored it):
   *   1. a pure parenthetical NOTE — "(personal — verify with Claude)", "(any of the five)";
   *   2. a fill-in TEMPLATE — a gap ellipsis with more answer AFTER it, where the student
   *      supplies their own words: "Tenho … anos", "Chamo-me … Tenho … anos. Moro em …".
   * A single TRAILING ellipsis is NOT a gap ("Posso…?", "Era o gato…"): norm() collapses it
   * so those still grade normally and MUST stay graded — hence we drop one trailing ellipsis
   * before looking for a remaining one. The course renders an open item as a self-check model
   * (no graded input, excluded from the test score) instead of a ✓/✗ field.
   */
  STUDY.isOpenAnswer = function(a){
    a = String(a == null ? '' : a);
    if(/^\s*\([^)]*\)\s*$/.test(a)) return true;         /* pure parenthetical note */
    return /…/.test(a.replace(/…\s*[.?!]*\s*$/, ''));    /* a gap ellipsis survives dropping one trailing */
  };

  /* ---------- inline gender-toggle expansion (M16) ---------- */
  /**
   * Expand the inline gender toggles in an authored answer into its all-masculine and
   * all-feminine whole-string forms — a slash between two letter-runs, "cansado/a" or
   * "simpático/simpática" (NOT a spaced " / " alternative, which is a separate mechanism,
   * and NOT a date "13/02"). A student writes the gender that fits them, never the slashed
   * pair, so without this the item was ungradeable (M16). The feminine of a short suffix
   * ("/a") replaces the masculine's tail (preocupado -> preocupada); a full second word
   * ("/simpática") is taken as-is. Every toggle in the string resolves the SAME way, so a
   * two-toggle sentence yields a consistent all-masc and all-fem pair, never a mix.
   *
   * Returns [] when there is no inline toggle (the caller keeps only its own forms).
   */
  STUDY.genderForms = function(s){
    s = String(s == null ? '' : s);
    if(!/[A-Za-zÀ-ÿ]+\/[A-Za-zÀ-ÿ]+/.test(s)) return [];
    var GEN = /([A-Za-zÀ-ÿ]+)\/([A-Za-zÀ-ÿ]+)/g;
    var masc = s.replace(GEN, function(m, x, y){ return x; });
    var fem  = s.replace(GEN, function(m, x, y){ return y.length >= 3 ? y : x.slice(0, -y.length) + y; });
    var out = [];
    if(masc !== s) out.push(masc);
    if(fem !== s && fem !== masc) out.push(fem);
    return out;
  };

  /* ---------- placement re-entry week (C1) ---------- */
  /**
   * The re-entry week implied by a graded placement test.
   *
   * A placement's `qCount` questions are authored in course order, spread evenly
   * across the `weeks` it ASSESSES (pt: 24 questions over the 8 A1 weeks = 3 per
   * week). We split them into `weeks` proportional buckets and return the 1-based
   * number of the FIRST week whose bucket falls below a two-thirds (ceil) bar — the
   * first week the student isn't solid on, i.e. where they should re-enter. 0 means
   * every bucket passed ("all weeks solid").
   *
   * `weeks` MUST be the span the placement actually covers, NOT the course's total
   * weekly-test count. Those were the same (8) until the A2 sequel grew the weekly
   * tests to 16: feeding 16 here split the 24 A1 questions into 1–2 question buckets
   * and let the verdict point at weeks 9–16 the placement never tested — a rusty
   * student sent "re-enter at WEEK 12", into the A2 book (bug C1). Callers pass
   * PLACEMENT.weeks (falling back to the weekly-test count only when a project
   * predates the field).
   *
   * @param scores  map of questionIndex -> 1 for a correct answer (anything else
   *                counts as not-correct); indices are 0-based into the question list
   * @param qCount  number of placement questions
   * @param weeks   number of weeks the placement assesses (coerced to >= 1)
   * @return the 1-based first-not-solid week, or 0 if every bucket passed
   */
  STUDY.placementWeek = function(scores, qCount, weeks){
    scores = scores || {};
    weeks = Math.max(1, weeks|0);
    for(var w=0; w<weeks; w++){
      var from=Math.round(w*qCount/weeks), to=Math.round((w+1)*qCount/weeks), c=0;
      for(var qi=from; qi<to; qi++){ if(scores[qi]===1) c++; }
      if(c < Math.ceil((to-from)*2/3)) return w+1;   /* first shaky bucket = re-entry week */
    }
    return 0;                                         /* all buckets solid */
  };

  /* ---------- canonical week/day id for markDays (H10) ---------- */
  /**
   * Normalize a "w{week}d{day}" id to its CANONICAL pack-relative form, or null if it
   * names no real day. Accepts either scheme and returns the pack-relative one:
   *   - pack-relative (the canonical stored form): w1..N within this pack;
   *   - ABSOLUTE: w{1+weekOffset}.. — how the UI, journal and tutor number weeks (A2 is
   *     weeks 9-16), normalized back into the pack by subtracting weekOffset.
   * Leading zeros are stripped ('w01d1' -> 'w1d1'). Try pack-relative FIRST so the two
   * ranges never collide; only if that week is out of range is the id retried as absolute.
   *
   * Without this, an A2 markDays like "w9d1" (absolute) fell outside the pack's w1-w8 and
   * was dropped — while the inbox receipt still consumed the command — so the day was never
   * checked off: a silent no-op (bug H10).
   *
   * @param id          the "w{n}d{n}" id (any leading-zero form)
   * @param weekOffset  weeks BEFORE this pack (A1: 0, A2: 8)
   * @param dayCounts   array of day counts per pack-relative week (dayCounts[w-1])
   * @return canonical 'w{n}d{n}' (pack-relative) or null
   */
  STUDY.canonWeekDay = function(id, weekOffset, dayCounts){
    var m=/^w(\d+)d(\d+)$/.exec(id); if(!m) return null;
    var w=+m[1], d=+m[2];
    function ok(ww){ return ww>=1 && ww<=dayCounts.length && d>=1 && d<=dayCounts[ww-1]; }
    if(ok(w)) return 'w'+w+'d'+d;                              /* pack-relative (canonical) */
    if(ok(w-weekOffset)) return 'w'+(w-weekOffset)+'d'+d;      /* absolute -> pack-relative */
    return null;
  };

  /* ---------- inbox: applied-once registry (key: id:project:app) ---------- */
  /**
   * Load the registry of already-applied inbox commands.
   *
   * The registry lives in localStorage under 'study-inbox-applied' and maps
   * "<inboxId>:<projectId>:<appTag>" -> ISO date the command batch was applied.
   * Each page checks its own key, so one claude-inbox.js batch is applied at
   * most once per (project, page) combination — see API.md §4.
   *
   * Returns the parsed registry object; never throws (a storage-blocked
   * browser just gets a fresh empty registry each call).
   */
  STUDY.loadSeen = function(){
    var seen=null;
    try{seen=JSON.parse(localStorage.getItem('study-inbox-applied')||'null');}catch(e){}
    /* require a plain object: a corrupt registry value that parses to a number/string/array
       (`if(seen)` alone accepted all of these) makes `seen[key]=…` a silent no-op on a
       primitive, so no batch is ever stamped and every command re-applies on every load.
       A non-object value falls through to the migration/empty path instead. */
    if(seen&&typeof seen==='object'&&!Array.isArray(seen))return seen;
    seen={};
    /* one-time migration from the v2 registry: 'id:app' entries were all Portuguese → 'id:pt:app' */
    try{var old=JSON.parse(localStorage.getItem('portuguese-inbox-applied')||'{}')||{};
      for(var k in old){var p=k.split(':'); seen[p.length===2?(p[0]+':pt:'+p[1]):k]=old[k];}}catch(e){}
    return seen;
  };

  /**
   * Apply window.CLAUDE_INBOX (the tutor's command channel, see API.md §4)
   * exactly once per inbox id + project + page tag.
   *
   * @param PID      active project id ('pt', 'es', …)
   * @param tag      this page's inbox tag from the manifest (e.g. 'book',
   *                 'flashcards') — commands address pages by this tag, or '*'
   * @param handlers map of app-specific commands: {cmdName: function(c) ->
   *                 touchedBool}. A handler returns true when it changed
   *                 saved state, so the page knows to re-render.
   *
   * Two commands are handled here for EVERY page so they work suite-wide:
   *   setTheme   validates 'auto'|'light'|'dark' and writes 'study-theme'
   *   setProject validates against the registry and switches the whole suite
   *
   * Commands carrying a `project` field are skipped unless it matches PID.
   * The seen-key is recorded (for dedup) even when no command matched this
   * page, so a later edit to the same inbox id will NOT re-run (new batches
   * need a fresh id) — and it MUST stay stamped even if a handler throws, or
   * the batch would re-apply on every load. Because of that the stamp cannot
   * mean "succeeded"; so its VALUE now records the outcome — {at, applied,
   * addressed} — letting automation that reads the receipt back tell a real
   * application from a stamped-but-no-op batch. Previously the bare date stamp
   * claimed success even when every command was skipped or failed (bug H11);
   * legacy string values are still honoured for dedup.
   *
   * Returns {touched, reload, applied, addressed}:
   *   touched   — an app handler changed state; caller should re-render
   *   reload    — setProject switched to another project; caller should
   *               location.reload() so the new project boots
   *   applied   — count of addressed commands that actually took effect
   *   addressed — count of commands aimed at this page (project + tag match)
   */
  STUDY.applyInbox = function(PID, tag, handlers){
    var touched=false, reload=false, applied=0, addressed=0; handlers=handlers||{};
    try{
      var box=window.CLAUDE_INBOX;
      if(!box||!box.id||!(box.commands||[]).length)return {touched:false,reload:false,applied:0,addressed:0};
      var seen=STUDY.loadSeen();
      var key=box.id+':'+PID+':'+tag; if(seen[key])return {touched:false,reload:false,applied:0,addressed:0};
      box.commands.forEach(function(c){
        if(!c||typeof c!=='object')return; /* a null/garbage entry must not throw out of the
           forEach BEFORE the seen-stamp below — that would leave the batch unstamped and
           re-applied (destructively, if it also holds a resetApp) on every load (M3) */
        if(c.project&&c.project!==PID)return;
        if(c.app!==tag&&c.app!=='*')return;
        addressed++;                       /* this command targets this page (project + tag) */
        /* B3: isolate each command's dispatch so ONE throwing handler can't
           abort the batch and skip the seen-stamp below — that would re-run
           the whole batch on every page load (partial-reapply hazard). A
           failed command is simply dropped; the batch is still stamped once.
           `applied` counts the ones that ACTUALLY took effect, so the receipt
           can distinguish real application from a no-op (H11). */
        try{
          if(c.cmd==='setTheme'&&/^(auto|light|dark)$/.test(c.v||'')){try{localStorage.setItem('study-theme',c.v);applied++;}catch(e){}}
          else if(c.cmd==='setProject'&&c.v&&(window.STUDY_PROJECTS||[]).some(function(p){return p.id===c.v;})){
            /* reload only if the write actually stuck — a storage-blocked browser
               would otherwise re-apply + reload forever */
            var wrote=false;
            try{localStorage.setItem('study-active-project',c.v);wrote=localStorage.getItem('study-active-project')===c.v;}catch(e){}
            if(wrote){applied++; if(c.v!==PID)reload=true;}}
          else if(handlers[c.cmd]){if(handlers[c.cmd](c)){touched=true;applied++;}}
        }catch(e){}
      });
      /* Stamp for dedup ALWAYS (even a no-op/throwing batch, so it can't re-run), but
         record the OUTCOME as the value — {at, applied, addressed} — so reading the
         receipt back reports what really happened, not a bare "success" (fix H11). */
      seen[key]={at:STUDY.todayLocal(),applied:applied,addressed:addressed};
      try{localStorage.setItem('study-inbox-applied',JSON.stringify(seen));}catch(e){}
    }catch(e){}
    return {touched:touched,reload:reload,applied:applied,addressed:addressed};
  };

  /* ---------- clipboard (execCommand fallback for file://) ---------- */
  /**
   * Write `txt` to the clipboard and call ok() on success or fail() on
   * failure. Tries the async Clipboard API first; falls back to a hidden
   * textarea + document.execCommand('copy'), which still works on file://
   * pages where the Clipboard API is often blocked as an insecure origin.
   */
  STUDY.clip = function(txt, ok, fail){
    function fb(){
      var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      /* execCommand signals refusal by RETURNING false (no throw) — e.g. clipboard blocked
         with no transient user activation, some WebViews. Treat that as failure, else the
         button flashes "✓ Copied" over an empty/stale clipboard and the student pastes the
         wrong thing into the tutor chat (a false-confirm into the §5 sync flow). */
      try{if(document.execCommand('copy')){ok();}else if(fail){fail();}}catch(e){if(fail)fail();}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fb);}else{fb();}
  };
  /**
   * Standard behaviour for every "Copy …" button in the suite: copy `txt`,
   * flash the button label to '✓ Copied' for 1.6 s, then restore the
   * original label (memoised in data-lbl so repeated clicks don't capture
   * the flash text). On failure the label becomes a manual-copy hint.
   */
  STUDY.copyText = function(btn, txt){
    function ok(){btn.textContent='✓ Copied'; setTimeout(function(){btn.textContent=btn.getAttribute('data-lbl');},1600);}
    btn.setAttribute('data-lbl', btn.getAttribute('data-lbl')||btn.textContent);
    STUDY.clip(txt, ok, function(){btn.textContent='Select & copy manually';});
  };

  /* ---------- TTS voice selection (exact variant locale, then language prefix) ---------- */
  /**
   * Pick the best speechSynthesis voice for the active variant.
   *
   * @param M             the project manifest (needs M.ttsLang, e.g. 'pt')
   * @param activeVariant the selected variant object from M.variants (its
   *                      ttsLocale is the preferred exact locale, e.g.
   *                      'pt-PT' for European Portuguese)
   * @param voices        speechSynthesis.getVoices() result
   *
   * Two-pass search: first an exact locale match (case-insensitive, '_'
   * normalised to '-'), then any voice whose lang starts with the project's
   * base language. Returns null when the device has no matching voice —
   * callers fall back to the browser default voice.
   */
  STUDY.ttsVoice = function(M, activeVariant, voices){
    var want=((activeVariant||{}).ttsLocale||'').toLowerCase();
    for(var i=0;i<voices.length;i++){var l=(voices[i].lang||'').replace('_','-').toLowerCase();if(l===want)return voices[i];}
    for(var j=0;j<voices.length;j++){if(((voices[j].lang||'').toLowerCase()).indexOf(M.ttsLang)===0)return voices[j];}
    return null;
  };

  /* ---------- device TTS controller — the ONE speech path (v4/B1) ---------- */
  /**
   * Build a small speech-synthesis controller for an app engine. Owns the
   * device voice list (which arrives asynchronously on some browsers, hence
   * onvoiceschanged) and speaks through the best voice for the active variant
   * (STUDY.ttsVoice), falling back to the locale tag when no matching voice is
   * installed.
   *
   * This is the single place the course / flashcards / listening-lab engines
   * used to each re-implement; they now all delegate here (v4/B1), so a future
   * real-clip audio overlay only has to hook this one controller. Every method
   * is a safe no-op when speechSynthesis is absent and never throws.
   *
   * @param M             the project manifest (needs M.ttsLang, e.g. 'pt')
   * @param activeVariant a FUNCTION returning the current variant object (its
   *                      .ttsLocale is the preferred exact locale, e.g. 'pt-PT');
   *                      called lazily so a mid-session variant switch is honoured
   * @returns {say, toggle, clean, voice} controller
   */
  STUDY.tts = function(M, activeVariant){
    var voices=[];
    function loadVoices(){try{voices=window.speechSynthesis?speechSynthesis.getVoices():[];}catch(e){voices=[];}}
    if(window.speechSynthesis){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}}
    function voice(){return STUDY.ttsVoice(M, activeVariant(), voices);}
    /* queue ONE utterance (no cancel): the variant voice if present, else the
       locale tag so the default voice still approximates it. rate default 0.9. */
    function utter(text, rate){
      var u=new SpeechSynthesisUtterance(text);
      var v=voice(); if(v){u.voice=v;u.lang=v.lang;}else{u.lang=activeVariant().ttsLocale||M.ttsLang;}
      u.rate=rate||0.9; speechSynthesis.speak(u);
    }
    return {
      /* the active-variant voice object, or null (browser default) */
      voice:voice,
      /* flatten display punctuation the TTS would mis-read aloud: drop ellipses,
         read '/' alternatives and '→' arrows as pauses, collapse whitespace */
      clean:function(s){return String(s).replace(/…/g,'').replace(/\s*\/\s*/g,', ').replace(/→/g,', ').replace(/\s+/g,' ').trim();},
      /* speak ONE short snippet (🔊 vocab/card buttons): cancel whatever is
         running, then speak once. opts.rate (default 0.9); opts.clean===false
         skips the punctuation flatten (default: clean).
         v4/step-3.1 (API.md §9.5): the REAL-clip overlay is checked FIRST, with
         the text exactly AS RECEIVED (no punctuation clean — the clip index is
         keyed off the very same T()-resolved text the §9.6 extraction hook
         dumps, so cleaning it here first would make the two disagree). A hit
         takes over playback and returns immediately; a miss (no overlay, no
         audioIndex, no matching clip) falls through to device speechSynthesis
         exactly as before — byte-for-byte today's behaviour when the overlay
         is absent. */
      say:function(text, opts){opts=opts||{};
        var self=this;
        /* device-voice path — used on a clip MISS and as playClip's onFail (a clip that
           can't play). STUDY.stopSpeech() (not just speechSynthesis.cancel()) so a clip
           still playing from an earlier button is stopped before the device voice starts,
           never both at once (M2, API.md §9.5). */
        function device(){
          if(!window.speechSynthesis||!text)return;
          try{STUDY.stopSpeech(); utter(opts.clean===false?String(text):self.clean(text), opts.rate);}catch(e){}
        }
        if(STUDY.playClip(M.id, text, opts.rate, device))return;
        device();},
      /* speak a multi-line / chunked text as a play-STOP toggle (▶ listening
         texts, podcasts): clicked while speaking, it just stops. Splits on
         opts.split (default /\n+/; listening-lab passes /[…\n]+/), strips leading
         dialogue dashes, and queues one utterance per chunk for natural pauses.
         opts.rate (default 0.9).
         v4/step-3.1: same real-clip-first hook as say() above — STUDY.playClip
         also owns its OWN toggle-to-stop (a second call on the SAME playing
         clip pauses + rewinds it), so a miss is the only path that reaches the
         speechSynthesis toggle logic below. */
      toggle:function(text, opts){opts=opts||{};
        /* device-voice path — clip MISS or playClip onFail. As a play-STOP toggle, a click
           while a clip (started elsewhere) OR device speech is running just STOPS it — never
           two sources at once (M2). Otherwise it speaks the chunks. */
        function deviceToggle(){
          if(!window.speechSynthesis||!text)return;
          try{
            if((STUDY._clipEl&&!STUDY._clipEl.paused)||speechSynthesis.speaking){STUDY.stopSpeech();return;}
            String(text).split(opts.split||/\n+/).forEach(function(chunk){
              chunk=chunk.replace(/^[—–-]\s*/,'').trim(); if(chunk)utter(chunk, opts.rate);});
          }catch(e){}
        }
        if(STUDY.playClip(M.id, text, opts.rate, deviceToggle))return;
        deviceToggle();}
    };
  };

  /* ---------- audio-library overlay — real minted voice (v4/step-3.1, API.md §9) ---------- */
  /**
   * The optional real-voice overlay: a LOCAL, PRIVATE, static library of
   * pre-minted mp3 clips that lets the play buttons speak a real minted voice
   * instead of the device Web-Speech voice — with ZERO loss of the file://
   * degrade-to-static guarantee (API.md §9.7). `window.STUDY_AUDIO` is only
   * ever populated when a project's manifest names an `audioIndex` file AND
   * that file loads successfully (STUDY.boot injects it silently-optional,
   * below); every helper here degrades to a safe null/false the instant any
   * piece is missing, so a manifest without `audioIndex`, a project without
   * `audio/`, or a browser missing the files all behave EXACTLY like today.
   */

  /** the resolved 'audio/' directory per booted project, e.g.
   *  STUDY._audioBase.pt === 'projects/pt/audio/' (index.html) or
   *  '../projects/pt/audio/' (apps/*.html) — recorded once by STUDY.boot the
   *  same way it already resolves every content-file path (API.md §9.5's
   *  "base-URL note"). STUDY.audioClip prepends this to a clip's filename. */
  STUDY._audioBase = {};

  /**
   * Encode a JS string to its UTF-8 byte sequence (a plain array of 0-255
   * integers). Hand-rolled — deliberately NOT TextEncoder, which some older
   * embedded browser engines lack — so this file keeps parsing on any file://
   * browser per the suite's "pure ES5, no build step" rule (API.md §0).
   * Walks UTF-16 code units and reassembles surrogate pairs into their real
   * code point (> 0xFFFF) before emitting the 4-byte form. This is exactly
   * why *bytes*, not raw UTF-16 code units, feed FNV-1a below: a naive
   * charCodeAt-per-unit hash would silently diverge from any UTF-8-based
   * hasher (the Python minter, API.md §9.4) the instant an accented
   * character (á, ó, ç, ã, ê…) or any code point above U+007F appears.
   */
  function utf8Bytes(s){
    var out=[], i, c, c2;
    for(i=0;i<s.length;i++){
      c=s.charCodeAt(i);
      if(c>=0xD800&&c<=0xDBFF&&i+1<s.length){
        c2=s.charCodeAt(i+1);
        if(c2>=0xDC00&&c2<=0xDFFF){c=0x10000+((c-0xD800)<<10)+(c2-0xDC00); i++;}
      }
      if(c<0x80){out.push(c);}
      else if(c<0x800){out.push(0xC0|(c>>6), 0x80|(c&0x3F));}
      else if(c<0x10000){out.push(0xE0|(c>>12), 0x80|((c>>6)&0x3F), 0x80|(c&0x3F));}
      else{out.push(0xF0|(c>>18), 0x80|((c>>12)&0x3F), 0x80|((c>>6)&0x3F), 0x80|(c&0x3F));}
    }
    return out;
  }

  /** one 32-bit FNV-1a pass (XOR-then-multiply, the "1a" variant) over a byte
   *  array, from the given offset basis. Math.imul keeps the basis*prime
   *  multiply correctly wrapping at 32 bits (a plain `*` silently loses
   *  precision past 2^53, long before a 32-bit product would); the `>>>0`s
   *  keep every intermediate an UNSIGNED 32-bit int, mirroring the Python
   *  side's explicit `& 0xFFFFFFFF` masks (Python ints don't wrap on their own). */
  function fnv1a32(bytes, basis){
    var h=basis>>>0, i;
    for(i=0;i<bytes.length;i++){h=(h^bytes[i])>>>0; h=Math.imul(h,0x01000193)>>>0;}
    return h>>>0;
  }
  /** zero-pad a uint32 to exactly 8 lowercase hex chars. */
  function hex8(n){var s=(n>>>0).toString(16); while(s.length<8)s='0'+s; return s;}

  /**
   * STUDY.audioKey(voiceId, text) — the §9.4 content hash: the ONE spec,
   * mirrored byte-for-byte in tools/study_voice/audio_hash.py (the Python
   * minter side) and pinned against tests/fixtures/audio-hash.json so drift
   * between the two implementations is impossible to miss.
   *
   * Normalization: collapse every whitespace run in `text` to a single space
   * and trim — the caller passes text already resolved through T(), so the
   * active variant is already baked into the text (and the voice choice
   * needs no separate field). Key string: `voiceId + ' ' + normalized`.
   * Hash: FNV-1a 32-bit computed TWICE over the key string's UTF-8 BYTES —
   * once from the standard offset basis (0x811c9dc5), once from that same
   * basis XORed with 0xdeadbeef — each rendered as 8 lowercase hex chars and
   * concatenated: 16 hex chars total. Two different (voiceId, text) pairs
   * are meant to never collide; the Python minter treats an observed
   * collision as a hard build-time error (API.md §9.4).
   */
  STUDY.audioKey = function(voiceId, text){
    /* Neutralize the chars where JS `\s` and Python `re \s` DISAGREE, so both
       implementations normalize identically (M4). JS `\s` matches U+FEFF (a BOM/ZWNBSP,
       common at the head of pasted UTF-8) but Python's does not; Python's matches U+0085
       (NEL) and U+001C–001F but JS's does not. Left unhandled, a pasted BOM made the two
       sides hash differently, so the minted clip's key never matched the browser's lookup
       and the term silently fell back to the device voice. Map exactly those to a space
       BEFORE the shared `\s+` collapse, which both sides then treat the same way. */
    var norm=String(text==null?'':text).replace(/[\uFEFF\u0085\u001C\u001D\u001E\u001F]/g,' ').replace(/\s+/g,' ').trim();
    var key=String(voiceId==null?'':voiceId)+' '+norm;
    var bytes=utf8Bytes(key);
    var h1=fnv1a32(bytes, 0x811c9dc5);
    var h2=fnv1a32(bytes, (0x811c9dc5^0xdeadbeef)>>>0);
    return hex8(h1)+hex8(h2);
  };

  /**
   * STUDY.audioClip(PID, text) — look up a minted clip for `text` in the
   * active project's overlay (window.STUDY_AUDIO[PID], §9.2). Tries the
   * primary voice first, then the secondary voice (if the index names one),
   * so a partially-minted secondary voice still degrades to the primary one.
   * Returns {url, d} (d = duration seconds) or null the instant ANY piece is
   * missing — no overlay at all, no entry for this project, no matching
   * hash for either voice — so callers can go straight from `if(!clip)` into
   * the device-voice fallback.
   */
  STUDY.audioClip = function(PID, text){
    var idx=(window.STUDY_AUDIO||{})[PID];
    if(!idx)return null;
    var voices=idx.voices||{}, clips=idx.clips||{};
    var base=STUDY._audioBase[PID]||'';
    function lookup(voiceId){
      if(!voiceId)return null;
      var clip=clips[STUDY.audioKey(voiceId, text)];
      return clip?{url:base+clip.f, d:clip.d}:null;
    }
    return lookup(voices.primary)||lookup(voices.secondary)||null;
  };

  /* the ONE shared <audio> element every STUDY.playClip() call reuses —
     lazily created on first use, so a page whose active project has no
     overlay at all never creates it. `_studyUrl` (a plain property, not part
     of the <audio> API) remembers which clip it currently holds so a second
     click on the SAME clip can toggle it off — compared against this instead
     of `el.src`, which the DOM resolves to an absolute URL and would never
     equal the relative `url` STUDY.audioClip returns. */
  STUDY._clipEl=null;

  /**
   * STUDY.playClip(PID, text, rate) — the overlay's play path, and the ONE
   * thing STUDY.tts's say()/toggle() check before ever touching
   * speechSynthesis (API.md §9.5). Looks up a clip via STUDY.audioClip; on a
   * miss, returns false and sets NO `src` at all — a missing/partial overlay
   * never 404-spams. On a hit:
   *   - already playing THIS exact clip -> pause + rewind (toggle-to-stop,
   *     matching the ▶ buttons' existing stop-on-second-click behaviour) and
   *     return true;
   *   - otherwise -> STUDY.stopSpeech() (so the device voice and any other
   *     clip can never sound at once), point the shared <audio> at the new
   *     url, set the playback rate + preservesPitch (plus the moz/webkit
   *     prefixed variants some engines still need), and play() — the
   *     returned promise is guarded, so an autoplay-policy or decode
   *     rejection never throws past this call.
   * Returns true iff it took over playback (the caller's cue to skip its
   * device-voice fallback), false otherwise. `onFail`, if given, is called when
   * the clip entry EXISTS but the audio cannot actually play (a rejected play()
   * promise — file missing, decode error, autoplay policy): the clip state is
   * cleared and onFail runs, so the caller can still fall back to the device
   * voice instead of a silent dead button (M1 — play() rejects asynchronously,
   * long after this returns true, so a return value alone can't cover it).
   */
  STUDY.playClip = function(PID, text, rate, onFail){
    var clip=STUDY.audioClip(PID, text);
    if(!clip)return false;
    if(!STUDY._clipEl)STUDY._clipEl=document.createElement('audio');
    var el=STUDY._clipEl;
    if(el._studyUrl===clip.url&&!el.paused){
      try{el.pause(); el.currentTime=0;}catch(e){}
      return true;
    }
    STUDY.stopSpeech();
    el._studyUrl=clip.url;
    el.src=clip.url;
    el.playbackRate=rate||0.9;
    el.preservesPitch=true; el.mozPreservesPitch=true; el.webkitPreservesPitch=true;
    /* on a play failure the clip never sounds: drop the clip state so it isn't
       treated as "currently playing", and hand back to the caller's device voice. */
    function failed(){el._studyUrl=null; if(onFail)onFail();}
    try{var p=el.play(); if(p&&typeof p.then==='function')p.catch(failed);}catch(e){failed();}
    return true;
  };

  /**
   * STUDY.stopSpeech() — cancel BOTH speech channels so a device voice and a
   * real clip can never sound at once: guard-cancels window.speechSynthesis
   * (absent on some browsers/pages) and pauses+rewinds the shared clip
   * <audio> element (STUDY._clipEl), if one has ever been created.
   */
  STUDY.stopSpeech = function(){
    try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}
    if(STUDY._clipEl){try{STUDY._clipEl.pause(); STUDY._clipEl.currentTime=0;}catch(e){}}
  };

  /* ---------- #audio-texts extraction hook (v4/B2, API.md §9.6) ---------- */
  /**
   * Parse the debug hash `#audio-texts=<project>:<variant>` — the house
   * pattern, like index.html's `#sync-debug`. Returns {project, variant}
   * when the hash matches, else null; purely a reader, it never touches
   * localStorage or the DOM itself. course.html / listening-lab.html each
   * call this TWICE: once in their bootstrap script, BEFORE STUDY.boot(),
   * to steer which project's manifest/content loads, and once inside their
   * own __BOOT to force the variant and build the extraction dump instead
   * of the normal UI.
   */
  STUDY.audioTextsHash = function(){
    var m = /^#audio-texts=([^:]+):(.+)$/.exec(location.hash || '');
    return m ? {project:m[1], variant:m[2]} : null;
  };

  /**
   * Replace the WHOLE document body with the §9.6 extraction dump: one
   * `<pre id="audio-texts-json">` holding {project, variant, items}. The
   * caller builds `items` from its OWN content functions (audioOf, T(),
   * X.pod, travelAudio(), …) — this helper stays pure plumbing, so the
   * single source of content truth never moves out of the engine that
   * already owns it (anti-drift, API.md §9.6). Read headlessly via
   * `chrome --headless --dump-dom` (tests/run.sh Gate 3); harmless for
   * students since it only ever runs behind the exact debug hash.
   */
  STUDY.audioTextsDump = function(project, variant, items){
    var pre = document.createElement('pre');
    pre.id = 'audio-texts-json';
    pre.textContent = JSON.stringify({project:project, variant:variant, items:items});
    document.body.innerHTML = '';
    document.body.appendChild(pre);
  };

  /* ---------- theme button (pre-paint snippet stays inline in each <head>) ---------- */
  /**
   * Create and wire the floating theme toggle button (bottom corner of every
   * page). Cycles auto → dark → light → auto, persists the choice in the
   * global 'study-theme' key, and toggles the `dark` class on <html>.
   *
   * Note the division of labour: each page also carries a tiny inline script
   * in <head> that reads 'study-theme' BEFORE first paint (so dark mode
   * doesn't flash white). This function only builds the button and keeps
   * the class in sync afterwards, including when the OS scheme changes
   * while in 'auto'.
   */
  STUDY.themeInit = function(){
    function pref(){try{return localStorage.getItem('study-theme')||'auto'}catch(e){return 'auto'}}
    function icon(t){return t==='dark'?'🌙':(t==='light'?'☀️':'🌗');}
    var btn=document.createElement('button');btn.id='themeBtn';btn.type='button';btn.setAttribute('aria-label','Switch color theme');
    document.body.appendChild(btn);
    function apply(){var t=pref(),dark=t==='dark'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark',dark);btn.textContent=icon(t);btn.title='Theme: '+t+' (click to change)';}
    btn.addEventListener('click',function(){var t=pref(),next=t==='auto'?'dark':(t==='dark'?'light':'auto');
      try{localStorage.setItem('study-theme',next)}catch(e){}apply();});
    if(window.matchMedia){try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',apply)}catch(e){}}
    apply();
  };

  /* ---------- milestone confetti ---------- */
  /**
   * Burst 24 confetti sparks from (x, y) — used by the engines to celebrate
   * milestones (finished week, mastered deck, 100% test). Coordinates
   * default to the upper-middle of the viewport. Respects the user's
   * prefers-reduced-motion setting by doing nothing. Each spark is a <span
   * class="spark"> whose flight vector is randomised via the --dx/--dy CSS
   * custom properties; sparks self-remove after the 1.4 s animation.
   */
  window.__sparks = function(x,y){
    try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
    if(x==null){x=window.innerWidth/2;y=window.innerHeight/3;}
    var cols=['#F5B62E','#3D77B8','#5BBF8F','#E77B6B','#93C1EE'];
    for(var i=0;i<24;i++){var s=document.createElement('span');s.className='spark';
      s.style.left=x+'px';s.style.top=y+'px';s.style.background=cols[i%cols.length];
      s.style.setProperty('--dx',(Math.random()*240-120)+'px');
      s.style.setProperty('--dy',(Math.random()*-170-30)+'px');
      s.style.animationDelay=(Math.random()*0.15)+'s';
      document.body.appendChild(s);
      setTimeout((function(el){return function(){if(el.parentNode)el.parentNode.removeChild(el)}})(s),1400);}
  };

  /* ---------- project loader ---------- */
  /**
   * Boot the page for the active project. This is the shared entry point
   * every page calls once at the end of its inline script.
   *
   * @param cfg.base   path prefix from this page to the repo root: '' for
   *                   index.html, '../' for pages living in apps/
   * @param cfg.fatal  function(msg) — render an unrecoverable boot error
   *                   (missing registry/manifest) in the page body
   * @param cfg.files  function(M) -> array of content-file paths relative
   *                   to the project dir (each page asks only for what it
   *                   needs; the course/dashboard also load level packs)
   * @param cfg.done   function(M, failedList) — invoke the page's __BOOT.
   *                   failedList names content files whose <script> failed
   *                   to load, so the page can show a per-app "content
   *                   missing" note while header/pills/theme still work.
   *
   * Boot sequence:
   *   1. Resolve the active project: 'study-active-project' key, falling
   *      back to the first registry entry (with a visible note if the
   *      saved id no longer exists).
   *   2. Record STUDY._audioBase[proj.id] = <projectDir>/audio/ (v4/step-3.1,
   *      API.md §9.5 "base-URL note") — the SAME cfg.base+proj.dir prefix
   *      every content file below is injected from, so STUDY.audioClip can
   *      later resolve a clip's relative filename into a real URL. Recorded
   *      unconditionally (whether or not this project actually has an
   *      audio/ overlay) — it's just a path prefix, never itself fetched.
   *   3. Render the language pills immediately from the registry — they
   *      must remain usable even if the project's files fail to load.
   *   4. Inject <dir>/manifest.js, then — if the manifest names one — its
   *      OPTIONAL <dir>/<audioIndex> overlay file SILENTLY (API.md §9.3): a
   *      missing/failed load is not reported anywhere (no fatal note, no
   *      `failed` entry) and never gates cfg.done. Then all cfg.files(M) IN
   *      PARALLEL via dynamic <script> tags (works on file:// where fetch()
   *      would hit CORS). Each content file assigns its own guarded global,
   *      so load order between them doesn't matter.
   *   5. When the last content file settles, call cfg.done with the
   *      manifest and the list of failures.
   */
  STUDY.boot = function(cfg){
    var REG=window.STUDY_PROJECTS||[];
    var pid=(REG[0]||{}).id||'pt';
    try{pid=localStorage.getItem('study-active-project')||pid;}catch(e){}
    var proj=null;
    for(var i=0;i<REG.length;i++){if(REG[i].id===pid)proj=REG[i];}
    var pnote=document.getElementById('projNote');
    if(!proj&&REG.length){proj=REG[0];
      if(pnote){pnote.hidden=false;pnote.textContent='Project "'+pid+'" not found in projects/registry.js — showing '+proj.name+' instead.';}}
    if(!proj){cfg.fatal('No study projects registered — projects/registry.js is empty.');return;}
    STUDY._audioBase[proj.id]=cfg.base+proj.dir+'/audio/';
    var box=document.getElementById('projPills');
    REG.forEach(function(p){
      var b=document.createElement('button'); b.type='button'; b.className='pill';
      b.textContent=p.flag+' '+p.name+(p.demo?' · demo':'');
      b.classList.toggle('on',p.id===proj.id);
      b.addEventListener('click',function(){if(p.id===proj.id)return;
        try{localStorage.setItem('study-active-project',p.id);}catch(e){} location.reload();});
      box.appendChild(b);
    });
    function inject(src,cb){var s=document.createElement('script');s.src=src;
      s.onload=function(){cb(true);};s.onerror=function(){cb(false);};document.head.appendChild(s);}
    inject(cfg.base+proj.dir+'/manifest.js',function(ok){
      var M=(window.STUDY_MANIFESTS||{})[proj.id];
      if(!ok||!M){cfg.fatal('Project "'+proj.id+'" is missing '+proj.dir+'/manifest.js');return;}
      /* v4/step-3.1 (API.md §9.3): the optional real-voice overlay index.
         Injected SILENTLY-OPTIONAL — its own inject() callback is a no-op, so
         a missing/failed load (a Pages visitor, a fresh clone, Firefox, a
         deliberately deleted overlay) produces no error note and no `failed`
         entry, and never delays cfg.done below. Absent field ⇒ today's
         behaviour, byte-for-byte. Engines never load this themselves — they
         only ever read window.STUDY_AUDIO at play time (STUDY.audioClip). */
      if(M.audioIndex){
        /* clip URLs must resolve against the SAME directory the overlay index lives in, not a
           hardcoded 'audio/'. Derive the base from audioIndex's dirname so §9.3's free-form path
           is honoured (e.g. a per-variant 'audio-eu/index.js') — otherwise the index loads and
           audioClip returns hits, but every URL points at the wrong dir and the button goes
           silent with no device fallback (L-01e). 'audio/index.js' -> 'audio/' (unchanged). */
        STUDY._audioBase[proj.id]=cfg.base+proj.dir+'/'+M.audioIndex.replace(/[^\/]*$/,'');
        inject(cfg.base+proj.dir+'/'+M.audioIndex,function(){});
      }
      var list=cfg.files(M)||[], left=list.length, failed=[];
      if(!left){cfg.done(M,failed);return;}
      /* inject in parallel — every content file assigns its own guarded global */
      list.forEach(function(f){
        inject(cfg.base+proj.dir+'/'+f,function(ok2){
          if(!ok2)failed.push(f);
          if(--left===0)cfg.done(M,failed);
        });
      });
    });
  };
})();


/* ===== Home affordance =====================================================
   Every app page under apps/ gets one consistent fixed "← Home" pill back to the
   dashboard — injected here ONCE so all six pages share it without editing each
   page's own header. index.html IS the dashboard (its path is not under /apps/),
   so it is skipped. Idempotent, keyboard-focusable, and hidden when printing. */
(function(){
  function addHome(){
    if(!/\/apps\//.test(location.pathname)) return;      // the app pages only, never the dashboard
    if(document.getElementById('studyHome')) return;     // don't double-inject on a re-run
    var a=document.createElement('a');
    a.id='studyHome'; a.href='../index.html';
    a.innerHTML='<span aria-hidden="true">←</span> Home';
    a.setAttribute('aria-label','Back to the study dashboard');
    var s=document.createElement('style');
    s.textContent=
      '#studyHome{position:fixed;top:10px;left:10px;z-index:900;display:inline-flex;align-items:center;gap:5px;'+
      'font:600 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;color:#f4f7fb;'+
      'background:rgba(23,73,126,.94);padding:8px 14px;border-radius:100px;'+
      'border:1px solid rgba(255,255,255,.18);box-shadow:0 3px 10px -2px rgba(0,0,0,.35);transition:background .12s}'+
      '#studyHome:hover{background:#17497e}'+
      '#studyHome:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
      '@media print{#studyHome{display:none}}';
    document.head.appendChild(s); document.body.appendChild(a);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addHome); else addHome();
})();
