/* ==========================================================
   QUI SI MODIFICA TUTTO IL CONTENUTO DEL SITO.
   Le voci segnate "ESEMPIO" sono segnaposto da sostituire.
   Immagini: mettile in assets/ e scrivi il percorso, es. "assets/progetti/upl.jpg"
   ========================================================== */

window.SITO = {
  nome: "Giorgia Areddia",
  ruolo: "Digital marketing",
  email: "areddiagiorgia04@gmail.com",
  telefono: "+39 349 297 1497",
  instagram: "https://www.instagram.com/",          // ESEMPIO: il tuo profilo
  whatsapp: "https://wa.me/393492971497",
  linkedin: "https://www.linkedin.com/in/giorgia-areddia-17312b291/",
  piva: "01278470313"
};

/* Ogni progetto diventa una copertina in Progetti (ordinata per "rilevanza": 1 = la prima)
   e una pagina di dettaglio. screenshot = cattura del profilo Instagram da telefono (750x1624);
   cover = immagine orizzontale facoltativa che sostituisce la cattura nella copertina.
   reel: link pubblici di reel o post Instagram (https://www.instagram.com/reel/XXXX/)
   compaiono come embed nella pagina del progetto quando il sito e' online. */
window.PROGETTI = [
  {
    slug: "filippo-concari",
    rilevanza: 4,
    cliente: "Filippo Concari",
    titolo: "Marketing manager",
    categoria: "Marketing management",
    anno: "2025 - oggi",
    handle: "filippoconcari",
    profilo: "https://www.instagram.com/filippoconcari/",
    follower: "", avatar: "assets/profili/filippo-concari-avatar.jpg", cover: "",
    screenshot: "assets/profili/filippo-concari.jpg",
    intro: "Seguo tutto il marketing di Filippo: creo i contenuti, gestisco i social su Instagram, TikTok e YouTube, curo il funnel e coordino il team ads.",
    lavoro: ["Marketing manager", "Creazione di tutti i contenuti", "Instagram, TikTok, YouTube", "Funnel", "Coordinamento team ads"],
    risultati: [],
    reel: []
  },
  {
    slug: "dicembre-goriziano-2025",
    rilevanza: 3,
    cliente: "Dicembre Goriziano 2025",
    titolo: "Comune di Gorizia",
    categoria: "Social, PR e contenuti",
    anno: "2025",
    handle: "dicembregoriziano",
    profilo: "https://www.instagram.com/dicembregoriziano/",
    follower: "", avatar: "assets/profili/dicembre-goriziano-avatar.jpg", cover: "",
    screenshot: "assets/profili/dicembre-goriziano.jpg",
    intro: "La comunicazione degli eventi natalizi del Comune di Gorizia, dall'inizio alla fine: social, rapporti con la stampa, tutti i contenuti e il coordinamento di fotografi e videomaker.",
    lavoro: ["Gestione social", "PR e ufficio stampa", "Creazione di tutti i contenuti", "Coordinamento fotografi e videomaker"],
    risultati: [],
    reel: []
  },
  {
    slug: "bcc-venezia-giulia",
    rilevanza: 2,
    cliente: "BCC Venezia Giulia",
    titolo: "Rubrica BCC SPIEGA",
    categoria: "Video e frontwoman",
    anno: "2026",
    handle: "bcc.veneziagiulia",
    profilo: "https://www.instagram.com/bcc.veneziagiulia/",
    follower: "", avatar: "assets/profili/bcc-venezia-giulia-avatar.jpg", cover: "",
    screenshot: "assets/profili/bcc-venezia-giulia.jpg",
    intro: "Per la rubrica BCC SPIEGA realizzo i video e ci metto la faccia come frontwoman.",
    lavoro: ["Creazione video", "Frontwoman", "Rubrica BCC SPIEGA"],
    risultati: [],
    reel: [
      "https://www.instagram.com/reel/DZaU00EASg4/",
      "https://www.instagram.com/reel/DZ-X2CfjXVz/",
      "https://www.instagram.com/reel/Daia-hoAVHc/",
      "https://www.instagram.com/reel/DblJ-Uch44_/",
      "https://www.instagram.com/reel/Dds71xdiNyW/",
      "https://www.instagram.com/reel/Dcdvq8OB4YE/"
    ]
  },
  {
    slug: "stefania-spadafora",
    rilevanza: 1,
    cliente: "Stefania Spadafora",
    titolo: "Monte-Carlo Startup Festival 2026",
    categoria: "Contenuti per eventi",
    anno: "2026",
    handle: "stefaniaspadafora",
    profilo: "https://www.instagram.com/stefaniaspadafora/",
    follower: "", avatar: "assets/profili/stefania-spadafora-avatar.jpg", cover: "",
    screenshot: "assets/profili/stefania-spadafora.jpg",
    inEvidenza: true,
    intro: "Contenuti raw creati sul posto durante la prima edizione del Monte-Carlo Startup Festival, la serata degli Unicorn Awards ideata da Stefania Spadafora con Metodo Unicorno. Ero lì insieme al team Elev8.",
    lavoro: ["Contenuti raw", "Copertura evento", "Team Elev8"],
    risultati: [],
    reel: [],
    evento: {
      titolo: "Monte-Carlo Startup Festival · Unicorn Awards 2026",
      fatti: [
        ["Data", "7 dicembre 2026"],
        ["Luogo", "Salle des Arts, One Monte-Carlo"],
        ["In sala", "circa 150 ospiti tra founder e investitori"],
        ["Conduzione", "Vanessa Grey, RTL 102.5"]
      ],
      testo: [
        "La prima edizione del primo festival del Principato di Monaco dedicato a startup e tecnologia, a pochi passi dal Casinò. L'ha ideato l'ingegnera Stefania Spadafora, fondatrice di Metodo Unicorno, il percorso con cui prepara le startup tecnologiche ai round di investimento.",
        "In sala c'erano founder, business angel, fondi di venture capital, family office e grandi aziende arrivati da Italia, Francia, Svizzera, Lussemburgo, Monaco, Bruxelles e Stati Uniti. Le startup, selezionate dal comitato tecnico-scientifico di Metodo Unicorno, sono state valutate da una giuria di investitori e premiate negli Unicorn Awards: premi di categoria, riconoscimenti Best Frontier Innovation e il Partner 24 Ore Special Award.",
        "A condurre la serata c'era Vanessa Grey di RTL 102.5. Media partner Il Sole 24 Ore Professionale, partner ufficiale l'incubatore Ecoarea."
      ],
      fonte: { nome: "Milano Finanza", url: "https://www.milanofinanza.it/news/monte-carlo-al-via-il-primo-startup-festival-internazionale-con-metodo-unicorno-di-stefania-spadafora-202612151056157840" },
      post: [
        "https://www.instagram.com/p/Dguo9SZjQZb/",
        "https://www.instagram.com/reel/DgsyBubFlHH/",
        "https://www.instagram.com/reel/DgqJvwWRtId/"
      ]
    }
  },
  {
    slug: "dinamici",
    rilevanza: 11,
    cliente: "Dinamici",
    titolo: "Ospedale San Polo di Monfalcone",
    categoria: "Video per una raccolta fondi",
    anno: "2025",
    handle: "associazionedinamici",
    profilo: "https://www.instagram.com/associazionedinamici/",
    follower: "", avatar: "assets/profili/dinamici-avatar.jpg", cover: "",
    screenshot: "assets/profili/dinamici.jpg",
    intro: "Due video per il progetto di costruzione dell'area di attesa delle strutture complesse di Oncologia e Medicina dell'Ospedale San Polo di Monfalcone.",
    lavoro: ["Creazione di 2 video"],
    risultati: [],
    reel: [
      "https://www.instagram.com/reel/DGJKjVNtS-F/",
      "https://www.instagram.com/reel/DJ4qNmMN6wz/"
    ]
  },
  {
    slug: "vtyres-treviso",
    rilevanza: 8,
    cliente: "Vtyres Treviso",
    titolo: "Profilo Instagram aziendale",
    categoria: "Social media management",
    anno: "2026",
    handle: "vtyres_srl",
    profilo: "https://www.instagram.com/vtyres_srl/",
    follower: "", avatar: "assets/profili/vtyres-treviso-avatar.jpg", cover: "",
    screenshot: "assets/profili/vtyres-treviso.jpg",
    intro: "Gestione del profilo Instagram: creazione e pubblicazione dei contenuti.",
    lavoro: ["Gestione profilo Instagram", "Creazione contenuti", "Pubblicazione"],
    risultati: [],
    reel: []
  },
  {
    slug: "essenzia",
    rilevanza: 9,
    cliente: "Essénzia Studio Massaggi",
    titolo: "Profilo Instagram",
    categoria: "Social media management",
    anno: "2026",
    handle: "essenzia_studiomassaggi",
    profilo: "https://www.instagram.com/essenzia_studiomassaggi/",
    follower: "", avatar: "assets/profili/essenzia-avatar.jpg", cover: "",
    screenshot: "assets/profili/essenzia.jpg",
    intro: "Gestione del profilo Instagram: creazione e pubblicazione dei contenuti.",
    lavoro: ["Gestione profilo Instagram", "Creazione contenuti", "Pubblicazione"],
    risultati: [],
    reel: []
  },
  {
    slug: "vivace-eventi",
    rilevanza: 7,
    cliente: "Vivace Eventi",
    titolo: "Profilo Instagram",
    categoria: "Social media management",
    anno: "2025",
    handle: "vivace.eventi",
    profilo: "https://www.instagram.com/vivace.eventi/",
    follower: "", avatar: "assets/profili/vivace-eventi-avatar.jpg", cover: "",
    screenshot: "assets/profili/vivace-eventi.jpg",
    intro: "Gestione del profilo Instagram e creazione dei contenuti.",
    lavoro: ["Gestione profilo Instagram", "Creazione contenuti"],
    risultati: [],
    reel: []
  },
  {
    slug: "new-drop",
    rilevanza: 6,
    cliente: "New Drop",
    titolo: "Social e portfolio",
    categoria: "Social media management",
    anno: "2025",
    handle: "newdropmarketing",
    profilo: "https://www.instagram.com/newdropmarketing/",
    follower: "", avatar: "assets/profili/new-drop-avatar.jpg", cover: "",
    screenshot: "assets/profili/new-drop.jpg",
    intro: "Gestione dei social e supporto nella creazione del portfolio.",
    lavoro: ["Gestione social", "Creazione del portfolio"],
    risultati: [],
    reel: []
  },
  {
    slug: "goni",
    rilevanza: 5,
    cliente: "GONI",
    titolo: "Profilo vetrina",
    categoria: "Social media management",
    anno: "2025",
    handle: "impresagoni",
    profilo: "https://www.instagram.com/impresagoni/",
    follower: "", avatar: "assets/profili/goni-avatar.jpg", cover: "",
    screenshot: "assets/profili/goni.jpg",
    intro: "Gestione del profilo Instagram come vetrina dei lavori dell'impresa.",
    lavoro: ["Gestione profilo vetrina"],
    risultati: [],
    reel: []
  },
  {
    slug: "bebbo-pt",
    rilevanza: 10,
    cliente: "Bebbo PT",
    titolo: "Creazione contenuti",
    categoria: "Creazione contenuti",
    anno: "2026",
    handle: "bebboeo",
    profilo: "https://www.instagram.com/bebboeo/",
    follower: "", avatar: "assets/profili/bebbo-pt-avatar.jpg", cover: "",
    screenshot: "assets/profili/bebbo-pt.jpg",
    intro: "Creazione dei contenuti per il profilo.",
    lavoro: ["Creazione contenuti"],
    risultati: [],
    reel: []
  },
  {
    slug: "al-ponte-del-calvario",
    rilevanza: 12,
    cliente: "Al Ponte del Calvario",
    titolo: "Agriturismo",
    categoria: "Social media management",
    anno: "2025",
    handle: "alpontedelcalvario",
    profilo: "https://www.instagram.com/alpontedelcalvario/",
    follower: "", avatar: "assets/profili/al-ponte-del-calvario-avatar.jpg", cover: "",
    screenshot: "assets/profili/al-ponte-del-calvario.jpg",
    intro: "Gestione dei social e dei contenuti dell'agriturismo.",
    lavoro: ["Gestione social", "Contenuti"],
    risultati: [],
    reel: []
  },
  {
    slug: "graunar-wines",
    rilevanza: 13,
    cliente: "Graunar Wines",
    titolo: "Cantina e agriturismo nel Collio",
    categoria: "Social media management",
    anno: "2025",
    handle: "graunarwines",
    profilo: "https://www.instagram.com/graunarwines/",
    follower: "", avatar: "assets/profili/graunar-wines-avatar.jpg", cover: "",
    screenshot: "assets/profili/graunar-wines.jpg",
    intro: "Gestione dei social e dei contenuti della cantina.",
    lavoro: ["Gestione social", "Contenuti"],
    risultati: [],
    reel: []
  }
];
