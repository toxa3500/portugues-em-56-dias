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
    return function(s){return s.replace(/\{([^{}]*\|\|[^{}]*)\}/g,function(m,body){var p=body.split('||');return p[Math.min(getIdx(),p.length-1)];});};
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
    if(seen)return seen;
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
   *                 'cards') — commands address pages by this tag, or '*'
   * @param handlers map of app-specific commands: {cmdName: function(c) ->
   *                 touchedBool}. A handler returns true when it changed
   *                 saved state, so the page knows to re-render.
   *
   * Two commands are handled here for EVERY page so they work suite-wide:
   *   setTheme   validates 'auto'|'light'|'dark' and writes 'study-theme'
   *   setProject validates against the registry and switches the whole suite
   *
   * Commands carrying a `project` field are skipped unless it matches PID.
   * The seen-key is recorded even when no command matched this page, so a
   * later edit to the same inbox id will NOT re-run (new batches need a
   * fresh id).
   *
   * Returns {touched, reload}:
   *   touched — an app handler changed state; caller should re-render
   *   reload  — setProject switched to another project; caller should
   *             location.reload() so the new project boots
   */
  STUDY.applyInbox = function(PID, tag, handlers){
    var touched=false, reload=false; handlers=handlers||{};
    try{
      var box=window.CLAUDE_INBOX;
      if(!box||!box.id||!(box.commands||[]).length)return {touched:false,reload:false};
      var seen=STUDY.loadSeen();
      var key=box.id+':'+PID+':'+tag; if(seen[key])return {touched:false,reload:false};
      box.commands.forEach(function(c){
        if(c.project&&c.project!==PID)return;
        if(c.app!==tag&&c.app!=='*')return;
        /* B3: isolate each command's dispatch so ONE throwing handler can't
           abort the batch and skip the seen-stamp below — that would re-run
           the whole batch on every page load (partial-reapply hazard). A
           failed command is simply dropped; the batch is still stamped once. */
        try{
          if(c.cmd==='setTheme'&&/^(auto|light|dark)$/.test(c.v||'')){try{localStorage.setItem('study-theme',c.v);}catch(e){}}
          else if(c.cmd==='setProject'&&c.v&&(window.STUDY_PROJECTS||[]).some(function(p){return p.id===c.v;})){
            /* reload only if the write actually stuck — a storage-blocked browser
               would otherwise re-apply + reload forever */
            var wrote=false;
            try{localStorage.setItem('study-active-project',c.v);wrote=localStorage.getItem('study-active-project')===c.v;}catch(e){}
            if(wrote&&c.v!==PID)reload=true;}
          else if(handlers[c.cmd]){if(handlers[c.cmd](c))touched=true;}
        }catch(e){}
      });
      seen[key]=STUDY.todayLocal();
      try{localStorage.setItem('study-inbox-applied',JSON.stringify(seen));}catch(e){}
    }catch(e){}
    return {touched:touched,reload:reload};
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
      try{document.execCommand('copy'); ok();}catch(e){if(fail)fail();}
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
   *   2. Render the language pills immediately from the registry — they
   *      must remain usable even if the project's files fail to load.
   *   3. Inject <dir>/manifest.js, then all cfg.files(M) IN PARALLEL via
   *      dynamic <script> tags (works on file:// where fetch() would hit
   *      CORS). Each content file assigns its own guarded global, so load
   *      order between them doesn't matter.
   *   4. When the last file settles, call cfg.done with the manifest and
   *      the list of failures.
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
