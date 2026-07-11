/* The ONE list of study projects (languages). Statically included by every page;
   STUDY.boot() renders the language pills straight from this array and loads
   everything else (manifest, content) from the project's `dir` at runtime.

   Adding a language: create projects/<id>/ with a manifest + content files
   (step-by-step recipe: API.md §8), then add ONE row here — no engine edits.

   Fields per row:
     id    short project id, also the value of the 'study-active-project' key
     name  display name shown on the language pills (native spelling)
     flag  emoji shown before the name
     dir   project folder, relative to the repo root
     demo  optional: true marks a sample project (pills show a '· demo' badge) */
window.STUDY_PROJECTS = [
  { id:'pt', name:'Português', flag:'🇵🇹', dir:'projects/pt' },
  { id:'es', name:'Español', flag:'🇪🇸', dir:'projects/es' },
  { id:'ja', name:'日本語', flag:'🇯🇵', dir:'projects/ja' }
];
