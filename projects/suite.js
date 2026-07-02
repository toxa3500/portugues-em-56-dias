/* Shared runtime for every suite page (architecture: API.md §0).
   Loaded statically right after projects/registry.js + claude-inbox.js.
   Owns the cross-page plumbing that used to be copy-pasted per page:
   project resolution + language pills + content injection (STUDY.boot),
   the inbox applied-once registry with its one-time v2 migration
   (STUDY.loadSeen / STUDY.applyInbox), the theme button, the confetti,
   clipboard writing, and TTS voice selection. Engines stay per-page. */
(function(){
  var STUDY = window.STUDY = {};

  /* ---------- inbox: applied-once registry (key: id:project:app) ---------- */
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

  /* Applies window.CLAUDE_INBOX once per id:project:tag.
     setTheme/setProject are handled here for every page; app-specific commands
     go through `handlers` ({cmdName: function(c) -> touchedBool}).
     Returns {touched, reload} — reload is set when setProject switched away. */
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
        if(c.cmd==='setTheme'&&/^(auto|light|dark)$/.test(c.v||'')){try{localStorage.setItem('study-theme',c.v);}catch(e){}}
        else if(c.cmd==='setProject'&&c.v&&(window.STUDY_PROJECTS||[]).some(function(p){return p.id===c.v;})){
          /* reload only if the write actually stuck — a storage-blocked browser
             would otherwise re-apply + reload forever */
          var wrote=false;
          try{localStorage.setItem('study-active-project',c.v);wrote=localStorage.getItem('study-active-project')===c.v;}catch(e){}
          if(wrote&&c.v!==PID)reload=true;}
        else if(handlers[c.cmd]){if(handlers[c.cmd](c))touched=true;}
      });
      seen[key]=new Date().toISOString().slice(0,10);
      try{localStorage.setItem('study-inbox-applied',JSON.stringify(seen));}catch(e){}
    }catch(e){}
    return {touched:touched,reload:reload};
  };

  /* ---------- clipboard (execCommand fallback for file://) ---------- */
  STUDY.clip = function(txt, ok, fail){
    function fb(){
      var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      try{document.execCommand('copy'); ok();}catch(e){if(fail)fail();}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fb);}else{fb();}
  };
  /* standard copy button: swap label to '✓ Copied', restore after a beat */
  STUDY.copyText = function(btn, txt){
    function ok(){btn.textContent='✓ Copied'; setTimeout(function(){btn.textContent=btn.getAttribute('data-lbl');},1600);}
    btn.setAttribute('data-lbl', btn.getAttribute('data-lbl')||btn.textContent);
    STUDY.clip(txt, ok, function(){btn.textContent='Select & copy manually';});
  };

  /* ---------- TTS voice selection (exact variant locale, then language prefix) ---------- */
  STUDY.ttsVoice = function(M, activeVariant, voices){
    var want=((activeVariant||{}).ttsLocale||'').toLowerCase();
    for(var i=0;i<voices.length;i++){var l=(voices[i].lang||'').replace('_','-').toLowerCase();if(l===want)return voices[i];}
    for(var j=0;j<voices.length;j++){if(((voices[j].lang||'').toLowerCase()).indexOf(M.ttsLang)===0)return voices[j];}
    return null;
  };

  /* ---------- theme button (pre-paint snippet stays inline in each <head>) ---------- */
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

  /* ---------- project loader ----------
     cfg = { base: ''|'../',
             fatal: function(msg)   — where to render a fatal boot error,
             files: function(M) -> [paths relative to the project dir],
             done:  function(M, failedList) — call the page's __BOOT }        */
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
