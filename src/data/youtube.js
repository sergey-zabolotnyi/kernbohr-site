// YouTube-Videos des Firmenkanals, die auf der Website eingebunden werden.
// NUR echte, veröffentlichte Videos eintragen. Solange die Liste leer ist, erscheint nichts auf der Seite
// und der YouTube-Abschnitt in der Datenschutzerklärung bleibt ausgeblendet.
//
// Felder:
//   id           YouTube-Video-ID (der Teil nach ?v= bzw. youtu.be/)
//   titel        Titel wie auf YouTube
//   beschreibung 1–2 Sätze: was ist zu sehen (Durchmesser, Material, Ort). Wird für Schema und KI-Suche genutzt.
//   datum        Veröffentlichungsdatum auf YouTube, 'JJJJ-MM-TT'
//   dauer        Länge als ISO 8601, z. B. 'PT1M24S' (1:24 min)
//   poster       Vorschaubild, lokal unter public/posters/yt-<id>.jpg ablegen (1280×720).
//                Bei Shorts: hochkant 720×1280 (Quelle: https://i.ytimg.com/vi/<id>/oar2.jpg herunterladen).
//                Lokal, damit beim Seitenaufruf KEINE Verbindung zu Google entsteht (DSGVO).
//   seiten       Pfade, auf denen das Video erscheint, z. B. ['/kernbohrung/', '/referenzen/ikea-dresden-ladeinfrastruktur/']
//   format       'hoch' für Shorts (9:16), sonst weglassen (16:9)
//   kapitel      optional: [['0:00', 'Anzeichnen'], ['0:35', 'Bohren'], ...]
//   transkript   optional, aber empfohlen: gesprochener Text bzw. Ablauf in Sätzen. Wird unter dem Video
//                aufklappbar angezeigt und ist der stärkste Hebel, damit Google und KI-Suchen den Inhalt zitieren.
//
// Beispiel (auskommentiert lassen, bis das Video wirklich online ist):
// {
//   id: 'AbCdEfGhIjK',
//   titel: 'Kernbohrung Ø 150 mm in Stahlbeton für Ladestationen | IKEA Dresden',
//   beschreibung: '11 Kernbohrungen Ø 150 mm in Stahlbeton auf dem Parkdeck, nass gebohrt mit Hilti-Kernbohrgerät auf Bohrständer.',
//   datum: '2026-12-10',
//   dauer: 'PT1M24S',
//   poster: '/posters/yt-AbCdEfGhIjK.jpg',
//   seiten: ['/referenzen/ikea-dresden-ladeinfrastruktur/', '/kernbohrung-150-mm/'],
//   kapitel: [['0:00', 'Bohrstelle anzeichnen'], ['0:20', 'Bohrständer setzen'], ['0:45', 'Nassbohren'], ['1:10', 'Bohrkern ziehen']],
//   transkript: 'Wir setzen den Bohrständer mit einem Dübel ...',
// },
export const youtubeVideos = [
  // Kanal https://www.youtube.com/@kernbohr-expert, Shorts vom 03./04.12.2026. Titel und Beschreibung wörtlich von YouTube (ohne Hashtags).
  {
    id: 'Q6-weS5HmWs',
    titel: 'Fugenschneiden in Beton | Kernbohr-Expert Dresden',
    beschreibung: 'Fugenschneiden in einer Betonfläche in Wilsdruff bei Dresden, im Auftrag der HIW Hoch- und Ingenieurbau Wilsdruff GmbH: Schnittlinien angezeichnet, Fuge für Fuge mit handgeführtem Trennschleifer geschnitten.',
    datum: '2026-12-18',
    dauer: 'PT38S',
    format: 'hoch',
    poster: '/posters/yt-Q6-weS5HmWs.jpg',
    seiten: ['/referenzen/fugenschneiden-beton-hiw/', '/fugenschneiden/', '/betonsaegen/'],
  },
  {
    id: 'Ch8fix6t3Sg',
    titel: 'Kernbohrung Ø 200 mm in Granit | Wärmepumpe Freital',
    beschreibung: 'Kernbohrung Ø 200 mm, 90 cm tief durch eine Granitwand für eine Wärmepumpe in Freital: nass gebohrt mit Hilti-Kernbohrgerät auf Schiene, im Heizungskeller zwischen bestehenden Rohrleitungen.',
    datum: '2026-12-17',
    dauer: 'PT27S',
    format: 'hoch',
    poster: '/posters/yt-Ch8fix6t3Sg.jpg',
    seiten: ['/referenzen/kernbohrung-waermepumpe-freital/', '/kernbohrung-in-freital/', '/kernbohrung-200-mm/'],
  },
  {
    id: 'jGP7_PjIj_A',
    titel: 'Kernbohrung im NH Hotel Leipzig',
    beschreibung: 'Kernbohrungen Ø 150 mm in Stahlbeton für Elektro-Durchführungen im NH Hotel in Leipzig: nass gebohrt mit Hilti-Kernbohrgerät auf Schiene, unter der Decke und am Lichtschacht.',
    datum: '2026-12-16',
    dauer: 'PT28S',
    format: 'hoch',
    poster: '/posters/yt-jGP7_PjIj_A.jpg',
    seiten: ['/referenzen/kernbohrung-nh-hotel-leipzig/', '/kernbohrung-in-leipzig/'],
  },
  {
    id: '_WvF7iC7w8E',
    titel: 'Kernbohrung Ø 200 mm: Bohrkrone und Kern',
    beschreibung: 'Kernbohrung mit Hilti-Kernbohrgerät auf Bohrständer: Aufbau, Bohrkrone Ø 200 mm, Kern und fertiges Bohrloch.',
    datum: '2026-12-04',
    dauer: 'PT19S',
    format: 'hoch',
    poster: '/posters/yt-_WvF7iC7w8E.jpg',
    seiten: ['/', '/kernbohrung-200-mm/', '/kernbohrung-waermepumpe-klimaanlage/'],
  },
  {
    id: 'ES4IhS0rsr8',
    titel: 'Kernbohrung über Kopf in Dresden',
    beschreibung: 'Bohren an der Decke: genau nach Markierung. Kernbohrung Ø 20–500 mm, bis 2 m Tiefe. Einsatz in Dresden und Sachsen.',
    datum: '2026-12-03',
    dauer: 'PT22S',
    format: 'hoch',
    poster: '/posters/yt-ES4IhS0rsr8.jpg',
    seiten: ['/', '/kernbohrung/'],
  },
  {
    id: 'C0JwmGTmjKI',
    titel: 'Kernbohren an der Wand: Hilti-Kernbohrgerät',
    beschreibung: 'Kernbohrung an der Wand mit Hilti-Kernbohrgerät auf Bohrständer. Ø 20 bis 500 mm, bis 2 m Tiefe, in Beton, Stahlbeton und Mauerwerk.',
    datum: '2026-12-03',
    dauer: 'PT20S',
    format: 'hoch',
    poster: '/posters/yt-C0JwmGTmjKI.jpg',
    seiten: ['/', '/kernbohrung/'],
  },
  {
    id: 'PtsxyM7KVv8',
    titel: 'Kernbohrung bis Ø 500 mm | Hilti Kernbohrgerät',
    beschreibung: 'Große Durchmesser für Wanddurchbrüche und Haustechnik: Kernbohrung bis Ø 500 mm.',
    datum: '2026-12-03',
    dauer: 'PT22S',
    format: 'hoch',
    poster: '/posters/yt-PtsxyM7KVv8.jpg',
    seiten: ['/wanddurchbruch/', '/kernbohrung-250-mm/', '/kernbohrung-300-mm/'],
  },
  {
    id: 'DkDaw2v6hfE',
    titel: 'Wandsäge und Bodenschnitt: Schneiden statt Stemmen',
    beschreibung: 'Betonsägen mit Wandsäge und Bodensäge: sauber geschnitten, mit Wasser. Für Öffnungen, Fugen und Durchbrüche in Dresden und Sachsen.',
    datum: '2026-12-03',
    dauer: 'PT22S',
    format: 'hoch',
    poster: '/posters/yt-DkDaw2v6hfE.jpg',
    seiten: ['/betonsaegen/', '/fugenschneiden/'],
  },
];

export const videosFuer = (path) => youtubeVideos.filter((v) => v.seiten?.includes(path));

// Anzeige: eigene Videos der Seite zuerst, dann bis zu `n` mit weiteren Kanalvideos auffüllen (neueste zuerst),
// damit die Reihe nicht halb leer wirkt. Schema bekommen nur die eigenen (siehe YouTubeVideos.astro).
export const videosAnzeige = (path, n = 3) => {
  const eigene = videosFuer(path);
  if (!eigene.length) return [];
  const rest = youtubeVideos.filter((v) => !eigene.includes(v)).sort((a, b) => b.datum.localeCompare(a.datum));
  return [...eigene, ...rest].slice(0, Math.max(n, eigene.length));
};

// Link von der Website zu YouTube (mit Quelle, damit YouTube Studio die Website als Traffic-Quelle zeigt).
export const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;

// Link aus der YouTube-Beschreibung zur Website, mit UTM-Parametern für die Statistik (Umami wertet sie aus).
// kampagne = kurzer Name des Videos, z. B. 'ikea-150mm'. Ziel = Pfad, z. B. '/kernbohrung-rechner/'.
export const ytZiel = (ziel, kampagne) =>
  `https://kernbohr-expert.de${ziel}?utm_source=youtube&utm_medium=video&utm_campaign=${encodeURIComponent(kampagne)}`;
