/* The ONE list of study projects (languages). Statically included by every page.
   Adding a language: create projects/<id>/ with a manifest + content files (recipe: API.md §8),
   then add ONE row here — no engine edits needed. Fields: id, name, flag, dir, demo? */
window.STUDY_PROJECTS = [
  { id:'pt', name:'Português', flag:'🇵🇹', dir:'projects/pt' },
  { id:'es', name:'Español', flag:'🇪🇸', dir:'projects/es', demo:true }
];
