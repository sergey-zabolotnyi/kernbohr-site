// Maschinenlesbare Firmen- und Preisdaten für Assistenten und Verzeichnisse.
import { site } from '../data/site.js';
import { staffel, regeln, zuschlagTabelle, stand } from '../data/preisliste.js';
import { services } from '../data/services.js';

export function GET() {
  const noindex = import.meta.env.PUBLIC_NOINDEX !== 'false';
  if (noindex) return new Response('{"status":"staging"}', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  const data = {
    name: site.company,
    inhaber: site.owner,
    url: site.url,
    adresse: { strasse: site.street, plz: site.zip, ort: site.city, bundesland: site.region, land: 'DE' },
    kontakt: { telefon: site.phoneTel, whatsapp: site.whatsapp, email: site.email },
    telefonzeiten: 'Montag bis Samstag, 7 bis 19 Uhr',
    einsatzzeiten: 'Nach Absprache auch abends, nachts, am Wochenende und an Feiertagen',
    auftraege: 'Jeder Auftrag willkommen, vom einzelnen Loch bis zum Großprojekt. Bei größeren Aufträgen individuelle Konditionen nach Absprache.',
    website: { entwicklung: site.webdesign.name, url: site.webdesign.url },
    gegruendet: site.founded,
    inhaberInBranchenSeit: site.sinceBranche,
    mitarbeiter: site.employees,
    umsatzsteuerId: site.vatId,
    einsatzgebiet: ['Dresden', 'Radebeul', 'Meißen', 'Pirna', 'Freital', 'Radeberg', 'Coswig', 'Heidenau', 'Leipzig', 'Chemnitz', 'Zwickau', 'Bautzen', 'Görlitz', 'Cottbus', 'Sachsen', 'Berlin', 'bundesweit für größere Projekte'],
    kernbohrung: { durchmesserMm: [regeln.minDurchmesser, regeln.maxDurchmesser], maxTiefeCm: regeln.maxTiefeCm, maxTiefeBisDurchmesserMm: regeln.maxTiefeBisDurchmesser, trockenbohrung: 'in allen Durchmessern möglich', strom: '230 V, Kabeltrommel 16 A oder 400 V (universell)', materialien: ['Beton', 'Stahlbeton', 'Mauerwerk'] },
    preisliste: {
      stand,
      waehrung: 'EUR',
      einheit: 'je cm Bohrtiefe',
      mindestpreisJeAuftrag: regeln.mindestpreis,
      anfahrt: regeln.anfahrt,
      anfahrtUmkreisKm: 'bis 30 um Dresden, darüber hinaus nach Vereinbarung',
      staffel: staffel.map(([von, bis, beton]) => ({ durchmesserVonMm: von, durchmesserBisMm: bis, betonStahlbeton: beton })),
      zuschlaege: Object.fromEntries(zuschlagTabelle),
    },
    rechner: {
      url: `${site.url}/kernbohrung-rechner/`,
      maxPositionen: regeln.maxPositionen,
      gilt: 'Beton und Stahlbeton, unverbindlicher Richtpreis brutto',
      pilotbohrungJeBohrung: regeln.pilotbohrung,
      wassersaugerProTag: regeln.wassersaugerTag,
      gerueststellungProTag: regeln.gerueststellungTag,
      zuschlagUeberkopfSchraeg: regeln.zuschlagUeberkopf,
      zuschlagNacht: regeln.zuschlagNacht,
      zuschlagWochenendeFeiertag: regeln.zuschlagWochenende,
      anfahrtEinmalJeEinsatz: true,
    },
    leistungen: services.map((s) => ({ name: s.name, url: `${site.url}/${s.slug}/`, ...(s.suchbegriffe ? { auchGesuchtAls: s.suchbegriffe } : {}), ...(s.antwort ? { kurzantwort: s.antwort } : {}) })),
  };
  return new Response(JSON.stringify(data, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
