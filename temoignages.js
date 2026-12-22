// Témoignages validés. Le site les trie automatiquement du plus récent au plus ancien.

window.TEMOIGNAGES = [
  {"datePublication": "2026-12-22", "titre": "Un grand pas de côté", "auteur": "Marc Bonnet", "apercu": "De son arrivée à Cumaná à ses années à Caracas, Marc Bonnet évoque ses débuts dans l’enseignement, la musique et la découverte du Venezuela.", "fichier": "temoignages/temoignage-bonnet.html"},
  {"datePublication": "2026-12-16", "titre": "Venezuela : un pays riche, un peuple pauvre", "auteur": "Patrice Vignaud — témoignage audiovisuel (2024)", "apercu": "Un regard rétrospectif sur les richesses du Venezuela, ses contrastes sociaux et la création des IUT dans les années 1970.", "fichier": "temoignages/temoignage-vignaud.html"},
  {
  "datePublication": "2026-12-06",
  "titre": "De Caracas à Cumaná : aux origines des IUT vénézuéliens",
  "auteur": "Document historique — présentation avec l’aide de l’IA",
  "apercu": "L’IUT de la Région capitale, premier IUT vénézuélien, et les liens historiques et pédagogiques entre Caracas et Cumaná.",
  "fichier": "temoignages/temoignage-histoire-iut-rc.html"
},
  {
    datePublication: "2026-11-19",
    titre: "Former la relève : une autre dimension de la coopération française à l’IUT de Cumaná",
    auteur: "Philippe Vogt-Schilb — souvenirs et réflexion",
    apercu: "De la formation des coopérants à la préparation de la relève vénézuélienne : souvenirs et appel aux anciens étudiants et enseignants de l’IUT.",
    fichier: "temoignages/temoignage-releve.html"
  },

  {
    datePublication: "2026-10-20",
    titre: "Cumaná et Araya : une histoire entre mer, sel et rencontres",
    auteur: "Philippe Vogt-Schilb — repères historiques et souvenirs",
    apercu: "De la Primogénita aux salines d’Araya, des séismes aux flamants roses de Chacopata : quelques repères historiques et les images restées en mémoire depuis les années de coopération.",
    fichier: "temoignages/temoignage-cumana-araya.html"
  },
  {
    datePublication: "2026-10-12",
    titre: "Federico Rivero Palacio et la création des IUT du Venezuela",
    auteur: "Dúmar Ramirez — El Conocimiento es Vida",
    apercu: "Un regard sur le rôle de Federico Rivero Palacio et l’apport de la coopération française à la création des IUT vénézuéliens, présenté par l’ingénieur Dúmar Ramirez.",
    fichier: "temoignages/presentation-federico-rivero.html"
  },
     {
    datePublication: "2026-10-09",
    titre: "Venezuela, années 1970 : les promesses et les contradictions de l’abondance",
    auteur: "Éclairage historique — Ph. V‑S., avec l’aide de l’IA",
    apercu: "La manne pétrolière nourrit de grandes ambitions, mais révèle aussi les tensions entre importations et production locale, les inégalités et les défis du développement régional.",
    fichier: "temoignages/temoignage-contexte.html"
  },
    {
  datePublication: "2026-10-03",
  titre: "Qui étaient les VSNA ?",
  auteur: "Repères historiques (mis en forme par l'IA)",

  apercu: "Qui étaient les VSNA ? Quelques repères pour comprendre le statut des jeunes Français qui effectuèrent leur service national en coopération au Venezuela et enseignèrent notamment à l'IUT de Cumaná.",

  fichier: "temoignages/temoignage-vsna.html"
},
    {
  datePublication: "2026-10-02",
  titre: "Aux origines des IUT vénézuéliens et de la coopération française",
  auteur: "Rafael Pico, Noel Jaen y Javier Gómez, Prof. Rodolfo Bazó.",

  apercu: "Une histoire de la création des IUT au Venezuela qui retrace le choix du modèle français, le rôle de l'IUT de Cachan et l'arrivée des premiers coopérants français en 1970.",

  fichier: "temoignages/temoignage-origines-iut.html"
},
    {
    datePublication: "2026-10-02",
    titre: "Les Instituts Universitaires de Technologie au Venezuela",
    auteur: "María Egilda Castellano de Sjöstrand",

    apercu: "Un document de référence sur l'origine et le développement des Instituts Universitaires de Technologie au Venezuela, créés dans les années 1970 en s'inspirant notamment du modèle français.",

    fichier: "temoignages/presentation-iut-venezuela.html"
  },
  {
    datePublication: "2026-09-30",
    titre: "Mes années à Cumaná",
    auteur: "Philippe Vogt-Schilb",
    apercu: "C'était mon premier voyage en avion. Entre Noël et le Nouvel An, j'ai quitté la France, un roman de Raphaëlle Billetdoux à la main, pour poser mes valises à Cumaná, de l'autre côté de l'Atlantique…",
    fichier: "temoignages/temoignage-pvs.html"
  }
];


// Versions espagnoles des récits et des présentations.
// La langue est celle de la page générée ; aucun changement du générateur requis.
(() => {
  const originaux = window.TEMOIGNAGES.map(item => ({...item}));
  const versionsEspagnoles = {
  "temoignages/temoignage-bonnet.html": {"titre": "Un gran paso hacia un lado", "auteur": "Marc Bonnet", "apercu": "Desde su llegada a Cumaná hasta sus años en Caracas, Marc Bonnet recuerda sus comienzos en la docencia, la música y el descubrimiento de Venezuela.", "fichier": "/temoignages/temoignage-bonnet-es.html"},
  "temoignages/temoignage-vignaud.html": {"titre": "Venezuela: un país rico, un pueblo pobre", "auteur": "Patrice Vignaud — testimonio audiovisual (2024)", "apercu": "Una mirada retrospectiva a las riquezas de Venezuela, sus contrastes sociales y la creación de los IUT en los años setenta.", "fichier": "/temoignages/temoignage-vignaud-es.html"},
  "temoignages/temoignage-histoire-iut-rc.html": {
  "titre": "De Caracas a Cumaná: los orígenes de los IUT venezolanos",
  "auteur": "Documento histórico — presentación con ayuda de la IA",
  "apercu": "El IUT de la Región Capital, primer IUT venezolano, y los vínculos históricos y pedagógicos entre Caracas y Cumaná.",
  "fichier": "/temoignages/temoignage-histoire-iut-rc-es.html"
},
  "temoignages/temoignage-releve.html": {
    "titre": "Formar a quienes tomarían el relevo: otra dimensión de la cooperación francesa en el IUT de Cumaná",
    "auteur": "Philippe Vogt-Schilb — recuerdos y reflexiones",
    "apercu": "De la formación de los cooperantes a la preparación del relevo venezolano: recuerdos e invitación a antiguos estudiantes y docentes del IUT.",
    "fichier": "/temoignages/temoignage-releve-es.html"
  },

  "temoignages/temoignage-pvs.html": {
    "titre": "Mis años en Cumaná",
    "apercu": "Era mi primer viaje en avión. Entre Navidad y Año Nuevo, salí de Francia, con una novela de Raphaëlle Billetdoux en la mano, para llegar a Cumaná, al otro lado del Atlántico…",
    "fichier": "/temoignages/temoignage-pvs-es.html"
  },
  "temoignages/temoignage-contexte.html": {
    "titre": "Venezuela, años setenta: las promesas y las contradicciones de la abundancia",
    "auteur": "Contexto histórico — Ph. V‑S., con ayuda de la IA",
    "apercu": "La bonanza petrolera alimenta grandes ambiciones, pero también revela las tensiones entre las importaciones y la producción nacional, las desigualdades y los retos del desarrollo regional.",
    "fichier": "/temoignages/temoignage-contexte-es.html"
  },
  "temoignages/temoignage-cumana-araya.html": {
    "titre": "Cumaná y Araya: una historia entre el mar, la sal y los encuentros",
    "auteur": "Philippe Vogt-Schilb — historia y recuerdos",
    "apercu": "De la Primogénita a las salinas de Araya, de los terremotos a los flamencos rosados de Chacopata: referencias históricas e imágenes que siguen en la memoria desde los años de cooperación.",
    "fichier": "/temoignages/temoignage-cumana-araya-es.html"
  },
  "temoignages/temoignage-vsna.html": {
    "titre": "¿Quiénes eran los VSNA?",
    "auteur": "Referencias históricas (edición con ayuda de la IA)",
    "apercu": "¿Quiénes eran los VSNA? Algunas claves para entender la condición de los jóvenes franceses que cumplían su servicio nacional en cooperación en Venezuela y enseñaban, entre otros lugares, en el IUT de Cumaná.",
    "fichier": "/temoignages/temoignage-vsna-es.html"
  },
  "temoignages/temoignage-origines-iut.html": {
    "titre": "Los orígenes de los IUT venezolanos y de la cooperación francesa",
    "apercu": "La historia de la creación de los IUT en Venezuela: la elección del modelo francés, el papel del IUT de Cachan y la llegada de los primeros cooperantes franceses en 1970.",
    "fichier": "/temoignages/temoignage-origines-iut-es.html"
  },
  "temoignages/presentation-iut-venezuela.html": {
    "titre": "Los Institutos Universitarios de Tecnología en Venezuela",
    "apercu": "Un documento de referencia sobre el origen y el desarrollo de los Institutos Universitarios de Tecnología en Venezuela, creados en los años setenta e inspirados, en particular, en el modelo francés.",
    "fichier": "/temoignages/presentation-iut-venezuela-es.html"
  },
  "temoignages/presentation-federico-rivero.html": {
    "titre": "Federico Rivero Palacio y la creación de los IUT de Venezuela",
    "apercu": "Una mirada al papel de Federico Rivero Palacio y al aporte de la cooperación francesa en la creación de los IUT venezolanos, presentada por el ingeniero Dúmar Ramirez.",
    "fichier": "/temoignages/presentation-federico-rivero-es.html"
  }
};
    let langueAppliquee = '';

  function actualiserTemoignages() {
    const langue = document.documentElement.lang
      .toLowerCase().split('-')[0];

    if (langue === langueAppliquee) return;
    langueAppliquee = langue;

    window.TEMOIGNAGES.forEach((item, index) => {
      const original = originaux[index];
      const version = versionsEspagnoles[original.fichier || original.titre];

      if (version) {
        Object.assign(item, original, langue === 'es' ? version : {});
      }
    });

    const tries = [...window.TEMOIGNAGES].sort((a, b) =>
      String(b.datePublication || '')
        .localeCompare(String(a.datePublication || ''))
    );

    document.querySelectorAll('#testimonyList .testimony-card')
      .forEach((carte, index) => {
        const item = tries[index];
        if (!item) return;

        const original = originaux[window.TEMOIGNAGES.indexOf(item)];
        if (!versionsEspagnoles[original.fichier || original.titre]) return;

        const titre = carte.querySelector('h3');
        const apercu = carte.querySelector('.testimony-preview');
        const meta = carte.querySelector('.testimony-meta');
        const frame = carte.querySelector('iframe');
        const full = carte.querySelector('.testimony-full');
        if (full && !item.fichier && typeof sanitizeTestimony === 'function') {
          full.replaceChildren(sanitizeTestimony(item.contenu || ''));
        }

        if (titre) {
          const lien = titre.querySelector('a');
          if (lien) { lien.textContent = item.titre; lien.href = '/' + item.fichier.replace(/^\/+/, ''); }
          else titre.textContent = item.titre;
        }
        if (apercu) apercu.textContent = item.apercu;

        if (meta) {
          const date = new Intl.DateTimeFormat(
            langue === 'es' ? 'es-VE' : 'fr-FR',
            {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              timeZone: 'UTC'
            }
          ).format(new Date(item.datePublication + 'T00:00:00Z'));

          meta.textContent = item.auteur
            + (langue === 'es' ? ' · Publicado el ' : ' · Publié le ')
            + date;
        }

        if (frame) {
          frame.title = item.titre;
          if (frame.getAttribute('src') !== item.fichier) {
            frame.setAttribute('src', item.fichier);
          }
        }
      });
  }

  actualiserTemoignages();

  new MutationObserver(actualiserTemoignages).observe(
    document.documentElement,
    {attributes: true, attributeFilter: ['lang']}
  );
})();
