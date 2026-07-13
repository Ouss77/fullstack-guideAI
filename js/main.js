/* ============================================================
   Guide — Développement web assisté par IA
   Script commun : navigation, progression, recherche, thème,
   raccourcis clavier, boutons copier, retour en haut.
   Tout est en composants indépendants (un module = une fonction init).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Données de navigation (source unique) ---------- */
  var WEEKS = ["Semaine 1 — Fondations", "Semaine 2 — Sécurité & logique", "Semaine 3 — Données & architecture", "Semaine 4 — Le cœur de la méthode", "Semaine 5 — React en profondeur", "Semaine 6 — Le backend", "Semaine 7 — Assembler & fiabiliser", "Semaine 8 — En ligne"];
  var SESSIONS = [{"id": "seance-01", "href": "pages/seance-01.html", "num": 1, "title": "Le web expliqué & les outils", "mod": "intro", "week": 0}, {"id": "seance-02", "href": "pages/seance-02.html", "num": 2, "title": "HTML & CSS — lire et modifier", "mod": "html", "week": 0}, {"id": "seance-03", "href": "pages/seance-03.html", "num": 3, "title": "Git & GitHub — le filet de sécurité", "mod": "git", "week": 1}, {"id": "seance-04", "href": "pages/seance-04.html", "num": 4, "title": "JavaScript — la logique", "mod": "js", "week": 1}, {"id": "seance-05", "href": "pages/seance-05.html", "num": 5, "title": "JavaScript — les données", "mod": "js", "week": 2}, {"id": "seance-06", "href": "pages/seance-06.html", "num": 6, "title": "Anatomie d'une application", "mod": "arch", "week": 2}, {"id": "seance-07", "href": "pages/seance-07.html", "num": 7, "title": "Développer avec les agents IA", "mod": "ia", "week": 3}, {"id": "seance-08", "href": "pages/seance-08.html", "num": 8, "title": "React — les composants", "mod": "react", "week": 3}, {"id": "seance-09", "href": "pages/seance-09.html", "num": 9, "title": "React — l'état", "mod": "react", "week": 4}, {"id": "seance-10", "href": "pages/seance-10.html", "num": 10, "title": "React — les données externes", "mod": "react", "week": 4}, {"id": "seance-11", "href": "pages/seance-11.html", "num": 11, "title": "Express & API REST", "mod": "node", "week": 5}, {"id": "seance-12", "href": "pages/seance-12.html", "num": 12, "title": "Bases de données — MongoDB & SQL", "mod": "db", "week": 5}, {"id": "seance-13", "href": "pages/seance-13.html", "num": 13, "title": "Fullstack — les trois couches", "mod": "node", "week": 6}, {"id": "seance-14", "href": "pages/seance-14.html", "num": 14, "title": "Debugging & clean code", "mod": "deploy", "week": 6}, {"id": "seance-15", "href": "pages/seance-15.html", "num": 15, "title": "Déploiement & autonomie", "mod": "deploy", "week": 7}];
  var EXTRAS = [{"id": "chapitre-ia", "href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "mod": "ia"}, {"id": "apprendre-seul", "href": "pages/apprendre-seul.html", "title": "Apprendre seul après la formation", "mod": "arch"}, {"id": "roadmap", "href": "pages/roadmap.html", "title": "Les prochaines technologies", "mod": "react"}];
  var ANNEXES = [{"id": "preparation", "href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "mod": "intro"}, {"id": "outils-budget", "href": "pages/outils-budget.html", "title": "Outils IA — budget & alternatives", "mod": "ia"}, {"id": "securite-api", "href": "pages/securite-api.html", "title": "Sécuriser son API avant la mise en ligne", "mod": "git"}, {"id": "evaluation", "href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "mod": "node"}, {"id": "kit-formateur", "href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "mod": "deploy"}];
  var HOME = { id: 'accueil', href: 'index.html', title: 'Introduction & programme' };
  var ORDER = [HOME].concat(SESSIONS).concat(EXTRAS).concat(ANNEXES);
  var SEARCH_INDEX = [{"href": "index.html", "title": "Introduction & programme", "heading": null, "anchor": null, "mod": "intro"}, {"href": "pages/seance-01.html", "title": "Séance 01 — Le web expliqué & les outils", "heading": null, "anchor": null, "mod": "intro"}, {"href": "pages/seance-01.html", "title": "Séance 01 — Le web expliqué & les outils", "heading": "Déroulé", "anchor": "deroule", "mod": "intro"}, {"href": "pages/seance-01.html", "title": "Séance 01 — Le web expliqué & les outils", "heading": "Exercices", "anchor": "exercices", "mod": "intro"}, {"href": "pages/seance-01.html", "title": "Séance 01 — Le web expliqué & les outils", "heading": "Mémo de la séance — à garder sous la main", "anchor": null, "mod": "intro"}, {"href": "pages/seance-02.html", "title": "Séance 02 — HTML & CSS — lire et modifier", "heading": null, "anchor": null, "mod": "html"}, {"href": "pages/seance-02.html", "title": "Séance 02 — HTML & CSS — lire et modifier", "heading": "Déroulé", "anchor": "deroule", "mod": "html"}, {"href": "pages/seance-02.html", "title": "Séance 02 — HTML & CSS — lire et modifier", "heading": "Exercices", "anchor": "exercices", "mod": "html"}, {"href": "pages/seance-02.html", "title": "Séance 02 — HTML & CSS — lire et modifier", "heading": "Mémo de la séance — HTML & CSS essentiels", "anchor": null, "mod": "html"}, {"href": "pages/seance-03.html", "title": "Séance 03 — Git & GitHub — le filet de sécurité", "heading": null, "anchor": null, "mod": "git"}, {"href": "pages/seance-03.html", "title": "Séance 03 — Git & GitHub — le filet de sécurité", "heading": "Déroulé", "anchor": "deroule", "mod": "git"}, {"href": "pages/seance-03.html", "title": "Séance 03 — Git & GitHub — le filet de sécurité", "heading": "Exercices", "anchor": "exercices", "mod": "git"}, {"href": "pages/seance-03.html", "title": "Séance 03 — Git & GitHub — le filet de sécurité", "heading": "Mémo de la séance — les commandes Git essentielles", "anchor": null, "mod": "git"}, {"href": "pages/seance-04.html", "title": "Séance 04 — JavaScript — la logique", "heading": null, "anchor": null, "mod": "js"}, {"href": "pages/seance-04.html", "title": "Séance 04 — JavaScript — la logique", "heading": "Déroulé", "anchor": "deroule", "mod": "js"}, {"href": "pages/seance-04.html", "title": "Séance 04 — JavaScript — la logique", "heading": "Exercices", "anchor": "exercices", "mod": "js"}, {"href": "pages/seance-04.html", "title": "Séance 04 — JavaScript — la logique", "heading": "Mémo de la séance — la syntaxe JavaScript de base", "anchor": null, "mod": "js"}, {"href": "pages/seance-05.html", "title": "Séance 05 — JavaScript — les données", "heading": null, "anchor": null, "mod": "js"}, {"href": "pages/seance-05.html", "title": "Séance 05 — JavaScript — les données", "heading": "Déroulé", "anchor": "deroule", "mod": "js"}, {"href": "pages/seance-05.html", "title": "Séance 05 — JavaScript — les données", "heading": "Exercices", "anchor": "exercices", "mod": "js"}, {"href": "pages/seance-05.html", "title": "Séance 05 — JavaScript — les données", "heading": "Mémo de la séance — les données en JavaScript", "anchor": null, "mod": "js"}, {"href": "pages/seance-06.html", "title": "Séance 06 — Anatomie d'une application", "heading": null, "anchor": null, "mod": "arch"}, {"href": "pages/seance-06.html", "title": "Séance 06 — Anatomie d'une application", "heading": "Déroulé", "anchor": "deroule", "mod": "arch"}, {"href": "pages/seance-06.html", "title": "Séance 06 — Anatomie d'une application", "heading": "Exercices", "anchor": "exercices", "mod": "arch"}, {"href": "pages/seance-06.html", "title": "Séance 06 — Anatomie d'une application", "heading": "Mémo de la séance — la carte d'un projet", "anchor": null, "mod": "arch"}, {"href": "pages/seance-07.html", "title": "Séance 07 — Développer avec les agents IA", "heading": null, "anchor": null, "mod": "ia"}, {"href": "pages/seance-07.html", "title": "Séance 07 — Développer avec les agents IA", "heading": "Déroulé", "anchor": "deroule", "mod": "ia"}, {"href": "pages/seance-07.html", "title": "Séance 07 — Développer avec les agents IA", "heading": "Exercices", "anchor": "exercices", "mod": "ia"}, {"href": "pages/seance-07.html", "title": "Séance 07 — Développer avec les agents IA", "heading": "Mémo de la séance — la méthode IA", "anchor": null, "mod": "ia"}, {"href": "pages/seance-08.html", "title": "Séance 08 — React — les composants", "heading": null, "anchor": null, "mod": "react"}, {"href": "pages/seance-08.html", "title": "Séance 08 — React — les composants", "heading": "Déroulé", "anchor": "deroule", "mod": "react"}, {"href": "pages/seance-08.html", "title": "Séance 08 — React — les composants", "heading": "Exercices", "anchor": "exercices", "mod": "react"}, {"href": "pages/seance-08.html", "title": "Séance 08 — React — les composants", "heading": "Mémo de la séance — React : composants & props", "anchor": null, "mod": "react"}, {"href": "pages/seance-09.html", "title": "Séance 09 — React — l'état", "heading": null, "anchor": null, "mod": "react"}, {"href": "pages/seance-09.html", "title": "Séance 09 — React — l'état", "heading": "Déroulé", "anchor": "deroule", "mod": "react"}, {"href": "pages/seance-09.html", "title": "Séance 09 — React — l'état", "heading": "Exercices", "anchor": "exercices", "mod": "react"}, {"href": "pages/seance-09.html", "title": "Séance 09 — React — l'état", "heading": "Mémo de la séance — React : l'état", "anchor": null, "mod": "react"}, {"href": "pages/seance-10.html", "title": "Séance 10 — React — les données externes", "heading": null, "anchor": null, "mod": "react"}, {"href": "pages/seance-10.html", "title": "Séance 10 — React — les données externes", "heading": "Déroulé", "anchor": "deroule", "mod": "react"}, {"href": "pages/seance-10.html", "title": "Séance 10 — React — les données externes", "heading": "Exercices", "anchor": "exercices", "mod": "react"}, {"href": "pages/seance-10.html", "title": "Séance 10 — React — les données externes", "heading": "Mémo de la séance — appeler une API", "anchor": null, "mod": "react"}, {"href": "pages/seance-11.html", "title": "Séance 11 — Express & API REST", "heading": null, "anchor": null, "mod": "node"}, {"href": "pages/seance-11.html", "title": "Séance 11 — Express & API REST", "heading": "Déroulé", "anchor": "deroule", "mod": "node"}, {"href": "pages/seance-11.html", "title": "Séance 11 — Express & API REST", "heading": "Exercices", "anchor": "exercices", "mod": "node"}, {"href": "pages/seance-11.html", "title": "Séance 11 — Express & API REST", "heading": "Mémo de la séance — Express & REST", "anchor": null, "mod": "node"}, {"href": "pages/seance-12.html", "title": "Séance 12 — Bases de données — MongoDB & SQL", "heading": null, "anchor": null, "mod": "db"}, {"href": "pages/seance-12.html", "title": "Séance 12 — Bases de données — MongoDB & SQL", "heading": "Déroulé", "anchor": "deroule", "mod": "db"}, {"href": "pages/seance-12.html", "title": "Séance 12 — Bases de données — MongoDB & SQL", "heading": "Exercices", "anchor": "exercices", "mod": "db"}, {"href": "pages/seance-12.html", "title": "Séance 12 — Bases de données — MongoDB & SQL", "heading": "Mémo de la séance — Mongoose ↔ SQL", "anchor": null, "mod": "db"}, {"href": "pages/seance-13.html", "title": "Séance 13 — Fullstack — les trois couches", "heading": null, "anchor": null, "mod": "node"}, {"href": "pages/seance-13.html", "title": "Séance 13 — Fullstack — les trois couches", "heading": "Déroulé", "anchor": "deroule", "mod": "node"}, {"href": "pages/seance-13.html", "title": "Séance 13 — Fullstack — les trois couches", "heading": "Exercices", "anchor": "exercices", "mod": "node"}, {"href": "pages/seance-13.html", "title": "Séance 13 — Fullstack — les trois couches", "heading": "Mémo de la séance — les trois couches", "anchor": null, "mod": "node"}, {"href": "pages/seance-14.html", "title": "Séance 14 — Debugging & clean code", "heading": null, "anchor": null, "mod": "deploy"}, {"href": "pages/seance-14.html", "title": "Séance 14 — Debugging & clean code", "heading": "Déroulé", "anchor": "deroule", "mod": "deploy"}, {"href": "pages/seance-14.html", "title": "Séance 14 — Debugging & clean code", "heading": "Exercices", "anchor": "exercices", "mod": "deploy"}, {"href": "pages/seance-14.html", "title": "Séance 14 — Debugging & clean code", "heading": "Mémo de la séance — l'arbre de diagnostic", "anchor": null, "mod": "deploy"}, {"href": "pages/seance-15.html", "title": "Séance 15 — Déploiement & autonomie", "heading": null, "anchor": null, "mod": "deploy"}, {"href": "pages/seance-15.html", "title": "Séance 15 — Déploiement & autonomie", "heading": "Déroulé", "anchor": "deroule", "mod": "deploy"}, {"href": "pages/seance-15.html", "title": "Séance 15 — Déploiement & autonomie", "heading": "Exercices", "anchor": "exercices", "mod": "deploy"}, {"href": "pages/seance-15.html", "title": "Séance 15 — Déploiement & autonomie", "heading": "Mémo de la séance — mettre en ligne", "anchor": null, "mod": "deploy"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": null, "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Les quatre outils et leurs usages", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Écrire un bon prompt : les 4 ingrédients", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Demander une nouvelle fonctionnalité", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Demander une explication", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Demander un refactoring (nettoyage du code)", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Demander des tests", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Signaler un bug", "anchor": null, "mod": "ia"}, {"href": "pages/chapitre-ia.html", "title": "Développer avec les agents IA", "heading": "Vérifier le code généré : la checklist", "anchor": null, "mod": "ia"}, {"href": "pages/apprendre-seul.html", "title": "Comment apprendre seul après la formation", "heading": null, "anchor": null, "mod": "arch"}, {"href": "pages/roadmap.html", "title": "Les prochaines technologies à apprendre", "heading": null, "anchor": null, "mod": "react"}, {"href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "heading": null, "anchor": null, "mod": "intro"}, {"href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "heading": "1. Les logiciels à installer", "anchor": null, "mod": "intro"}, {"href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "heading": "2. Vérifier que tout fonctionne", "anchor": null, "mod": "intro"}, {"href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "heading": "3. Les comptes à créer (gratuits)", "anchor": null, "mod": "intro"}, {"href": "pages/preparation.html", "title": "Préparer son poste (avant la séance 1)", "heading": "4. Dépannage — les problèmes fréquents", "anchor": null, "mod": "intro"}, {"href": "pages/outils-budget.html", "title": "Outils IA — budget & alternatives", "heading": null, "anchor": null, "mod": "ia"}, {"href": "pages/outils-budget.html", "title": "Outils IA — budget & alternatives", "heading": "Le panorama", "anchor": null, "mod": "ia"}, {"href": "pages/outils-budget.html", "title": "Outils IA — budget & alternatives", "heading": "Le plan B 100 % gratuit", "anchor": null, "mod": "ia"}, {"href": "pages/outils-budget.html", "title": "Outils IA — budget & alternatives", "heading": "Économiser son quota — 4 habitudes", "anchor": null, "mod": "ia"}, {"href": "pages/securite-api.html", "title": "Sécuriser son API avant la mise en ligne", "heading": null, "anchor": null, "mod": "git"}, {"href": "pages/securite-api.html", "title": "Sécuriser son API avant la mise en ligne", "heading": "Le minimum vital (déjà couvert par la formation)", "anchor": null, "mod": "git"}, {"href": "pages/securite-api.html", "title": "Sécuriser son API avant la mise en ligne", "heading": "Un cran au-dessus : la clé API simple (optionnel, 20 minutes)", "anchor": null, "mod": "git"}, {"href": "pages/securite-api.html", "title": "Sécuriser son API avant la mise en ligne", "heading": "Et la vraie authentification ?", "anchor": null, "mod": "git"}, {"href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "heading": null, "anchor": null, "mod": "node"}, {"href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "heading": "A. L'application en ligne — 8 points", "anchor": null, "mod": "node"}, {"href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "heading": "B. La compréhension — 8 points", "anchor": null, "mod": "node"}, {"href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "heading": "C. Le dépôt GitHub — 4 points", "anchor": null, "mod": "node"}, {"href": "pages/evaluation.html", "title": "Grille d'évaluation du projet final", "heading": "Lecture du score", "anchor": null, "mod": "node"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": null, "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 4 — les 6 extraits de l'atelier lecture", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 4 — « Trouver l'intrus » (une fonction sur trois est boguée)", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 11 — le quiz des statuts (avec corrigé)", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 13 — les 3 pannes à introduire (une par couche)", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 14 — les 4 applications cassées de l'atelier « urgences »", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Séance 14 — les 10 messages d'erreur à projeter (avec traduction)", "anchor": null, "mod": "deploy"}, {"href": "pages/kit-formateur.html", "title": "Kit du formateur — matériel des ateliers", "heading": "Logistique — les 3 gestes qui sauvent une session", "anchor": null, "mod": "deploy"}];

  var page = document.body.getAttribute('data-page') || '';
  var root = document.body.getAttribute('data-root') || '';
  function link(item) { return root + item.href; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }

  /* ---------- Stockage (progression, thème, semaines repliées) ---------- */
  var store = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var K = { done: 'gfw:completed', last: 'gfw:last', theme: 'gfw:theme', folded: 'gfw:folded' };

  var progress = {
    completed: function () { return store.get(K.done, []); },
    isDone: function (id) { return this.completed().indexOf(id) !== -1; },
    toggle: function (id) {
      var list = this.completed();
      var i = list.indexOf(id);
      if (i === -1) list.push(id); else list.splice(i, 1);
      store.set(K.done, list);
      return i === -1;
    },
    percent: function () {
      return Math.round(this.completed().filter(function (id) {
        return id.indexOf('seance-') === 0;
      }).length / SESSIONS.length * 100);
    }
  };

  /* ============================================================
     COMPOSANT : Sidebar (sommaire, progression, semaines repliables)
     ============================================================ */
  function initSidebar() {
    var el = $('#sidebar');
    if (!el) return;
    var folded = store.get(K.folded, []);
    var currentWeek = -1;
    SESSIONS.forEach(function (s) { if (s.id === page) currentWeek = s.week; });

    var h = [];
    h.push('<div class="sb-brand"><a href="' + link(HOME) + '">' +
      '<span class="sb-brand-eyebrow">Formation · 30h</span>' +
      '<span class="sb-brand-title">Développement web <em>assisté par IA</em></span></a>' +
      '<button class="theme-toggle" id="theme-toggle" type="button" aria-label="Changer de thème" title="Mode clair / sombre"><span class="tt-icon" aria-hidden="true"></span></button>' +
      '</div>');

    h.push('<div class="sb-search"><input type="search" id="search-input" placeholder="Rechercher…  ( / )" ' +
      'aria-label="Rechercher dans le cours" autocomplete="off">' +
      '<div class="sb-results" id="search-results" role="listbox" hidden></div></div>');

    h.push('<div class="sb-progress" aria-label="Progression du cours">' +
      '<div class="sb-progress-track"><div class="sb-progress-bar" id="progress-bar"></div></div>' +
      '<span class="sb-progress-label" id="progress-label"></span></div>');

    h.push('<nav class="sb-nav" aria-label="Sommaire du cours">');
    h.push(navLink(HOME, null));
    WEEKS.forEach(function (label, wi) {
      var isFolded = folded.indexOf(wi) !== -1 && wi !== currentWeek;
      h.push('<div class="sb-group' + (isFolded ? ' folded' : '') + '" data-week="' + wi + '">');
      var total = SESSIONS.filter(function (s) { return s.week === wi; }).length;
      h.push('<button type="button" class="sb-week" aria-expanded="' + (!isFolded) + '" title="' + label + '">' +
        '<span class="sb-week-caret" aria-hidden="true">▾</span>' +
        '<span class="sb-week-text">' + label + '</span>' +
        '<span class="sb-count" data-count-week="' + wi + '" data-total="' + total + '">0/' + total + '</span></button>');
      h.push('<div class="sb-group-items">');
      SESSIONS.forEach(function (s) { if (s.week === wi) h.push(navLink(s, s.num)); });
      h.push('</div></div>');
    });
    h.push('<div class="sb-week sb-week-static">Chapitres de référence</div>');
    EXTRAS.forEach(function (x) { h.push(navLink(x, null)); });
    h.push('<div class="sb-week sb-week-static">Annexes</div>');
    ANNEXES.forEach(function (x) { h.push(navLink(x, null)); });
    h.push('</nav>');
    el.innerHTML = h.join('');

    /* Semaines repliables */
    el.querySelectorAll('.sb-group').forEach(function (group) {
      var btn = group.querySelector('.sb-week');
      btn.addEventListener('click', function () {
        var isFolded = group.classList.toggle('folded');
        btn.setAttribute('aria-expanded', String(!isFolded));
        var wi = parseInt(group.getAttribute('data-week'), 10);
        var list = store.get(K.folded, []);
        var i = list.indexOf(wi);
        if (isFolded && i === -1) list.push(wi);
        if (!isFolded && i !== -1) list.splice(i, 1);
        store.set(K.folded, list);
      });
    });

    refreshProgressUI();
    var current = el.querySelector('.is-current');
    if (current) {
      var target = current.offsetTop - el.clientHeight / 2;
      if (target > 0) el.scrollTop = target;   /* défile la sidebar uniquement, jamais la page */
    }
  }

  function navLink(item, num) {
    var done = progress.isDone(item.id);
    var cls = 'sb-link' + (page === item.id ? ' is-current' : '') +
              (item.mod ? ' mod-' + item.mod : '') + (done ? ' is-done' : '');
    var badge = done
      ? '<span class="sb-num sb-check" aria-label="Terminée">✓</span>'
      : (num ? '<span class="sb-num">' + String(num).padStart(2, '0') + '</span>'
             : '<span class="sb-num sb-dot" aria-hidden="true"></span>');
    return '<a class="' + cls + '" href="' + link(item) + '" title="' + item.title + '"' +
      (page === item.id ? ' aria-current="page"' : '') + '>' + badge +
      '<span class="sb-label">' + item.title + '</span></a>';
  }

  function refreshProgressUI() {
    var bar = $('#progress-bar'), label = $('#progress-label');
    if (!bar) return;
    var completed = progress.completed();
    var doneCount = completed.filter(function (id) { return id.indexOf('seance-') === 0; }).length;
    var pct = progress.percent();
    bar.style.width = pct + '%';
    label.textContent = doneCount + ' / ' + SESSIONS.length + ' séances terminées · ' + pct + '%';
    /* compteurs par semaine */
    document.querySelectorAll('.sb-count[data-count-week]').forEach(function (badge) {
      var wi = parseInt(badge.getAttribute('data-count-week'), 10);
      var total = parseInt(badge.getAttribute('data-total'), 10);
      var done = SESSIONS.filter(function (s) {
        return s.week === wi && completed.indexOf(s.id) !== -1;
      }).length;
      badge.textContent = done + '/' + total;
      badge.classList.toggle('is-full', done === total);
    });
  }

  /* ============================================================
     COMPOSANT : Progression (bouton "terminé" + reprise)
     ============================================================ */
  function initCompletion() {
    var host = $('#complete-slot');
    if (host) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'complete-btn';
      btn.id = 'complete-btn';
      btn.addEventListener('click', toggleComplete);
      host.appendChild(btn);
      renderCompletion();
      initStickyBar();
    }
    if (page && page !== 'accueil') store.set(K.last, page);
  }

  function toggleComplete() {
    var nowDone = progress.toggle(page);
    var linkEl = $('#sidebar .sb-link.is-current');
    if (linkEl) {
      linkEl.classList.toggle('is-done', nowDone);
      var badge = linkEl.querySelector('.sb-num');
      if (nowDone) { badge.className = 'sb-num sb-check'; badge.textContent = '✓'; }
      else {
        badge.className = 'sb-num';
        var sess = SESSIONS.filter(function (x) { return x.id === page; })[0];
        badge.textContent = sess ? String(sess.num).padStart(2, '0') : '';
      }
    }
    refreshProgressUI();
    renderCompletion();
  }

  function renderCompletion() {
    var done = progress.isDone(page);
    var b = $('#complete-btn');
    if (b) {
      b.classList.toggle('is-done', done);
      b.innerHTML = done
        ? '✓ Terminé — <span>cliquer pour annuler</span>'
        : 'Marquer comme terminé →';
    }
    /* barre sticky : avant -> bouton terminé ; après -> CTA séance suivante */
    var slot = $('#sticky-primary-slot');
    if (slot) {
      if (done && nextItem) {
        slot.innerHTML = '<a class="sticky-primary is-next" href="' + link(nextItem) + '">✓ Terminé — Suivant : ' + nextItem.title + ' →</a>';
      } else {
        slot.innerHTML = '<button type="button" class="sticky-primary">Marquer comme terminé →</button>';
        slot.querySelector('button').addEventListener('click', toggleComplete);
      }
    }
  }

  /* Barre sticky en bas de page : apparaît au scroll, se retire quand
     les contrôles réels (bouton + précédent/suivant) sont visibles. */
  function initStickyBar() {
    var bar = document.createElement('div');
    bar.className = 'sticky-bar';
    bar.setAttribute('aria-hidden', 'true');
    var prevHtml = prevItem ? '<a class="sb-pn" href="' + link(prevItem) + '" title="' + prevItem.title + '">← ' + prevItem.title + '</a>' : '';
    var nextHtml = nextItem ? '<a class="sb-pn" href="' + link(nextItem) + '" title="' + nextItem.title + '">' + nextItem.title + ' →</a>' : '';
    bar.innerHTML = prevHtml + '<span id="sticky-primary-slot"></span>' + nextHtml;
    document.body.appendChild(bar);
    renderCompletion();

    var controlsVisible = false;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        controlsVisible = entries[0].isIntersecting;
        update();
      }, { rootMargin: '0px 0px -40px 0px' });
      io.observe($('#complete-slot'));
    }
    function update() {
      var show = window.scrollY > 600 && !controlsVisible;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', String(!show));
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
  }

  function initResume() {
    var slot = $('#resume-slot');
    if (!slot) return;
    var last = store.get(K.last, null);
    if (!last) return;
    var item = ORDER.filter(function (x) { return x.id === last; })[0];
    if (!item) return;
    var doneCount = progress.completed().filter(function (id) { return id.indexOf('seance-') === 0; }).length;
    slot.innerHTML =
      '<a class="resume-card" href="' + link(item) + '">' +
      '<span class="resume-eyebrow">Reprendre où vous en étiez</span>' +
      '<span class="resume-title">' + item.title + ' →</span>' +
      '<span class="resume-meta">' + doneCount + ' / ' + SESSIONS.length + ' séances terminées</span></a>';
  }

  /* ============================================================
     COMPOSANT : Précédent / Suivant + retour semaine
     ============================================================ */
  var prevItem = null, nextItem = null;
  function initPrevNext() {
    var el = $('#prevnext');
    if (!el) return;
    var i = -1;
    ORDER.forEach(function (it, k) { if (it.id === page) i = k; });
    if (i === -1) { el.remove(); return; }
    prevItem = ORDER[i - 1] || null;
    nextItem = ORDER[i + 1] || null;
    var h = [];
    if (prevItem) h.push('<a class="pn pn-prev" href="' + link(prevItem) + '"><span class="pn-dir">← Précédent</span><span class="pn-title">' + prevItem.title + '</span></a>');
    else h.push('<span class="pn pn-empty"></span>');
    if (nextItem) h.push('<a class="pn pn-next" href="' + link(nextItem) + '"><span class="pn-dir">Suivant →</span><span class="pn-title">' + nextItem.title + '</span></a>');
    else h.push('<span class="pn pn-empty"></span>');
    el.innerHTML = h.join('');
  }

  /* ============================================================
     COMPOSANT : Recherche (titres + sous-titres, navigation directe)
     ============================================================ */
  function initSearch() {
    var input = $('#search-input'), box = $('#search-results');
    if (!input || !box) return;
    var results = [], active = -1;

    function norm(s) {
      return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    function run() {
      var q = norm(input.value.trim());
      active = -1;
      if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
      results = SEARCH_INDEX.filter(function (e) {
        return norm(e.title).indexOf(q) !== -1 || (e.heading && norm(e.heading).indexOf(q) !== -1);
      }).slice(0, 8);
      if (!results.length) {
        box.innerHTML = '<div class="sb-result-empty">Aucun résultat</div>';
        box.hidden = false; return;
      }
      box.innerHTML = results.map(function (e, i) {
        return '<a class="sb-result mod-' + (e.mod || '') + '" role="option" data-i="' + i + '" href="' +
          root + e.href + (e.anchor ? '#' + e.anchor : '') + '">' +
          '<span class="sb-result-page">' + e.title + '</span>' +
          (e.heading ? '<span class="sb-result-heading">' + e.heading + '</span>' : '') + '</a>';
      }).join('');
      box.hidden = false;
    }
    function highlight() {
      box.querySelectorAll('.sb-result').forEach(function (r, i) {
        r.classList.toggle('is-active', i === active);
      });
    }
    input.addEventListener('input', run);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, results.length - 1); highlight(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); highlight(); }
      else if (e.key === 'Enter') {
        var pick = box.querySelector('.sb-result' + (active >= 0 ? '[data-i="' + active + '"]' : ''));
        if (pick) window.location.href = pick.getAttribute('href');
      } else if (e.key === 'Escape') { box.hidden = true; input.blur(); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.sb-search')) box.hidden = true;
    });
  }

  /* ============================================================
     COMPOSANT : Thème clair / sombre
     ============================================================ */
  function initTheme() {
    var btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set(K.theme, next);
    });
  }

  /* ============================================================
     COMPOSANT : Boutons "Copier" sur les blocs de prompt
     ============================================================ */
  function initCopyButtons() {
    document.querySelectorAll('.prompt, .lesson-prompt-text').forEach(function (block) {
      var text = block.innerText.trim();   /* capturé avant l'ajout du bouton */
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = 'Copier';
      btn.setAttribute('aria-label', 'Copier ce prompt');
      btn.addEventListener('click', function () {
        function ok() { btn.textContent = 'Copié ✓'; btn.classList.add('is-copied');
          setTimeout(function () { btn.textContent = 'Copier'; btn.classList.remove('is-copied'); }, 1800); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); ok(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
      block.appendChild(btn);
    });
  }

  /* ============================================================
     COMPOSANT : Retour en haut
     ============================================================ */
  function initScrollTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'scroll-top';
    btn.setAttribute('aria-label', 'Revenir en haut de la page');
    btn.innerHTML = '↑';
    document.body.appendChild(btn);
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        btn.classList.toggle('is-visible', window.scrollY > 600);
        ticking = false;
      });
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }

  /* ============================================================
     COMPOSANT : Raccourcis clavier (← → naviguer, / rechercher)
     ============================================================ */
  function initShortcuts() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      if (e.key === 'ArrowLeft' && prevItem) window.location.href = link(prevItem);
      else if (e.key === 'ArrowRight' && nextItem) window.location.href = link(nextItem);
      else if (e.key === '/') {
        e.preventDefault();
        if (window.matchMedia('(max-width: 1020px)').matches) document.body.classList.add('nav-open');
        var s = $('#search-input'); if (s) s.focus();
      }
    });
  }

  /* ============================================================
     COMPOSANT : Tiroir mobile
     ============================================================ */
  function initDrawer() {
    var btn = $('#menu-toggle'), overlay = $('#overlay');
    if (!btn || !overlay) return;
    function close() { document.body.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- Démarrage ---------- */
  initSidebar();
  initTheme();
  initSearch();
  initPrevNext();
  initCompletion();
  initResume();
  initCopyButtons();
  initScrollTop();
  initShortcuts();
  initDrawer();
})();
