import { site } from '../data/site.js';
import { staffel, regeln, satz } from '../data/preisliste.js';
import fs from 'node:fs';
import { projekte } from '../data/projekte.js';

// Preisspanne je cm aus der Preisliste __PREISJAHR__ (eine Quelle, nichts von Hand eintragen).
export const preisMin = Math.min(...staffel.map((z) => z[2]));
export const preisMax = Math.max(...staffel.map((z) => z[2]));

export const crumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Start', '/'], ...items].map(([name, p], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: site.url + p,
  })),
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export const articleSchema = (a, bild) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.h1,
  ...(bild ? { image: [`${site.url}/images/${bild}-1600.webp`, `${site.url}/images/${bild}-800.webp`] } : {}),
  description: a.description,
  datePublished: a.date,
  dateModified: a.date,
  inLanguage: 'de-DE',
  author: a.autor
    ? { '@type': 'Person', name: a.autor.name, ...(a.autor.url ? { url: a.autor.url } : {}) }
    : { '@type': 'Person', '@id': `${site.url}/#inhaber`, name: site.owner, url: `${site.url}/ueber-uns/` },
  publisher: { '@id': `${site.url}/#business` },
  mainEntityOfPage: `${site.url}/ratgeber/${a.slug}/`,
});

// Kernbohr-Leistungen mit Preis (Preisliste __PREISJAHR__): Angebot als Spanne je cm Bohrtiefe.
const MIT_PREIS = ['kernbohrung', 'kernbohrung-waermepumpe-klimaanlage', 'wanddurchbruch-dunstabzugshaube', 'kamin-sanitaer-anschluesse', 'kernbohrung-notdienst-wochenende'];
// Angebot mit Preisspanne je cm (für Leistungs-, Orts- und Durchmesserseiten).
export const cmAngebot = (min = preisMin, max = preisMax, text) => ({
  '@type': 'Offer',
  priceCurrency: 'EUR',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    priceCurrency: 'EUR',
    minPrice: min,
    maxPrice: max,
    unitText: 'cm Bohrtiefe',
    description: text || `Preisliste __PREISJAHR__, Beton und Stahlbeton, brutto. Mindestauftragswert ${regeln.mindestpreis} €.`,
  },
  seller: { '@id': site.url + '/#business' },
});

// Durchmesserseite: Satz aus der Preisliste für genau diesen Durchmesser.
export const durchmesserService = (mm, beschreibung) => {
  const p = satz(mm);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}/kernbohrung-${mm}-mm/#service`,
    url: `${site.url}/kernbohrung-${mm}-mm/`,
    serviceType: 'Kernbohrung',
    name: `Kernbohrung Ø ${mm} mm`,
    description: beschreibung,
    provider: { '@id': site.url + '/#business' },
    areaServed: [{ '@type': 'City', name: 'Dresden' }, { '@type': 'AdministrativeArea', name: 'Sachsen' }],
    ...(p ? { offers: cmAngebot(p, p, `Preisliste __PREISJAHR__: Ø ${mm} mm in Beton/Stahlbeton ${String(p.toFixed(2)).replace('.', ',')} € je cm Bohrtiefe, brutto. Anfahrt ${regeln.anfahrt} € im Umkreis bis ca. 30 km um Dresden, Mindestauftragswert ${regeln.mindestpreis} €.`) } : {}),
  };
};

export const preisAngebot = (slug) =>
  MIT_PREIS.includes(slug)
    ? {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          minPrice: preisMin,
          maxPrice: preisMax,
          unitText: 'cm Bohrtiefe',
          description: `Preisliste __PREISJAHR__: je nach Durchmesser (${regeln.minDurchmesser}–${regeln.maxDurchmesser} mm) und Material. Mindestauftragswert ${regeln.mindestpreis} €, Anfahrt ${regeln.anfahrt} € im Umkreis bis ca. 30 km um Dresden.`,
        },
        seller: { '@id': site.url + '/#business' },
      }
    : null;

// Aufnahmedatum eines eigenen Videos: Datum des Projekts, in dem es vorkommt (projekte.js), sonst Datum der Hero-Clips.
// ISO 8601 mit Zeitzone (Google verlangt das). Ein neues Projektvideo bekommt so automatisch das richtige Datum.
const HERO_DATUM = '2026-11-07';
const videoDauer = (id) => {
  try {
    const b = fs.readFileSync(`public/videos/${id}.mp4`);
    const i = b.indexOf('mvhd');
    if (i < 0) return null;
    const v1 = b[i + 4] === 1;
    const scale = v1 ? b.readUInt32BE(i + 24) : b.readUInt32BE(i + 16);
    const dur = v1 ? Number(b.readBigUInt64BE(i + 28)) : b.readUInt32BE(i + 20);
    const sek = Math.max(1, Math.round(dur / scale));
    return `PT${Math.floor(sek / 60) ? Math.floor(sek / 60) + 'M' : ''}${sek % 60}S`;
  } catch { return null; }
};
const videoDatum = (id) => {
  const p = projekte.find((x) => (x.videos || []).includes(id) || (x.galerien || []).some((g) => g.ids.includes(id)));
  return `${p?.datum ?? p?.veroeffentlicht ?? HERO_DATUM}T12:00:00+01:00`;
};

export const videoSchema = (v, base = site.url) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: v.caption,
  description: v.alt,
  thumbnailUrl: `${base}/posters/${v.id}.jpg`,
  contentUrl: `${base}/videos/${v.id}.mp4`,
  uploadDate: videoDatum(v.id),
  ...(videoDauer(v.id) ? { duration: videoDauer(v.id) } : {}),
});

// HowTo-Schema für den Ablauf (Schritte als [Name, Text]).
export const howToSchema = (name, steps) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name,
  step: steps.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: t })),
});

// Leistung für gewerbliche Auftraggeber (BusinessAudience), ohne Bewertungen oder erfundene Kennzahlen.
export const gewerbeServiceSchema = ({ name, description, path }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: site.url + path,
  serviceType: name,
  provider: { '@id': site.url + '/#business' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Bauunternehmen, Haustechnikbetriebe, Facility Management, Hausverwaltungen' },
  areaServed: [
    { '@type': 'City', name: 'Dresden' },
    { '@type': 'City', name: 'Leipzig' },
    { '@type': 'AdministrativeArea', name: 'Sachsen' },
    { '@type': 'Country', name: 'Deutschland' },
  ],
});
