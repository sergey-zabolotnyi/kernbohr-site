// llms.txt: kompakte Übersicht für KI-Assistenten (Format nach llmstxt.org). Wird aus den Seitendaten erzeugt.
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import { articles } from '../data/articles.js';
import { projekte } from '../data/projekte.js';
import { gewerbeSeiten } from '../data/gewerbeSeiten.js';
import { orte } from '../data/orte.js';
import { regeln, satz, eur } from '../data/preisliste.js';
import { durchmesserSeiten } from '../data/durchmesserSeiten.js';
import { md } from '../lib/llmsMd.js';
import { youtubeVideos, ytWatch } from '../data/youtube.js';

const kernLeistungen = ['kernbohrung', 'wanddurchbruch', 'betonsaegen', 'fugenschneiden', 'schlitzfraesen', 'rueckbau-teilabbruch'];

export function GET() {
  const noindex = import.meta.env.PUBLIC_NOINDEX !== 'false';
  if (noindex) return new Response('# Staging, nicht öffentlich\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const u = site.url;
  const body = `# ${site.company} (Inhaber: ${site.owner})

> Kernbohrung, Wanddurchbruch, Betonsägen, Fugenschneiden, Schlitze fräsen und Rückbau in Dresden, Pirna, Radebeul, Meißen, Leipzig und ganz Sachsen sowie bis Berlin, bundesweit für größere Projekte. Telefonisch Mo–Sa 7–19 Uhr erreichbar; Einsätze nach Absprache auch abends, am Wochenende und an Feiertagen. Preisliste __PREISJAHR__ öffentlich: Kernbohrung in Beton und Stahlbeton ab 1,20 € je cm Bohrtiefe (Mauerwerk: individuelles Angebot), Mindestpreis 250 €.

Kurzfakten:
- Standort: ${site.street}, ${site.zip} ${site.city}, ${site.region}, Deutschland
- Telefon/WhatsApp: ${site.phoneDisplay}
- E-Mail: ${site.email}
${site.youtube ? `- YouTube-Kanal: ${site.youtube}\n` : ''}${site.profile?.length ? `- Profile: ${site.profile.join(', ')}\n` : ''}- Kernbohrung: Ø 20–500 mm, Bohrtiefe bis 2 m (bis Ø 250 mm), Beton, Stahlbeton, Mauerwerk
- Technik: Hilti-Kernbohrtechnik, außerdem Wandsäge und Fugenschneider
- Erfahrung: Inhaber seit 2006 in der Baubranche, Firma seit ${site.founded}, Team von ${site.employees} Mitarbeitern (bei Großprojekten erweiterbar)
- Versicherung: Betriebshaftpflichtversicherung vorhanden, Versicherungsnachweis auf Anfrage
- Sauberkeit: staubarm durch Nassbohrung, auf Wunsch Wassersauger mit Bediener (${regeln.wassersaugerTag} € pro Tag), Arbeitsbereich wird aufgeräumt übergeben
- Voraussetzung vor Ort: Strom (230 V, Kabeltrommel 16 A oder 400 V, wir arbeiten universell). Wasser bringen wir bei Bedarf in Kanistern mit (im Auftragspreis enthalten, bitte vorab Bescheid geben)
- Kunden: Privatkunden, Handwerksbetriebe, Bauunternehmen. Jeder Auftrag ist willkommen, vom einzelnen Loch bis zum Großprojekt, bei größeren Aufträgen individuelle Konditionen nach Absprache

## Wichtige Seiten
- [Preise und Preisliste __PREISJAHR__](${u}/preise/): komplette Preise je cm Bohrtiefe, Zuschläge, Beispielrechnungen
- [Kernbohr-Rechner](${u}/kernbohrung-rechner/): Richtpreis für eine oder mehrere Bohrungen (verschiedene Durchmesser und Tiefen, bis ${regeln.maxPositionen} Positionen), mit Zuschlägen und PDF-Angebot
- [Kernbohrung](${u}/kernbohrung/): Verfahren, Durchmesser, Materialien, Ablauf und Preise der Kernbohrung
- [Leistungen](${u}/leistungen/): Übersicht aller Leistungen mit Preisrahmen
- [Kernbohrung in Beton und Stahlbeton](${u}/kernbohrung-beton-stahlbeton/): Preise je cm nach Durchmesser, Bewehrung, Bohrtiefe
- [Für Bauunternehmen und Gewerbe](${u}/gewerbe/): Dokumentation, Rahmenkonditionen, Bohrliste als Excel-Vorlage (${u}/downloads/kernbohr-expert-bohrliste.xlsx)
- [Partner werden und Fachbeiträge](${u}/partner/): Zusammenarbeit, Gastbeiträge, Partner und Auftraggeber
${gewerbeSeiten.map((g) => `- [${g.nav}](${u}/gewerbe/${g.slug}/)`).join('\n')}
- [Einsatzgebiet](${u}/einsatzgebiet/): Orte und Anfahrt (${regeln.anfahrt} € im Umkreis bis ca. 30 km um Dresden, weiter nach Entfernung)
- [Häufige Fragen](${u}/faq/): Antworten zu Preis, Ablauf, Statik, Sauberkeit und Terminen
- [Bohrdurchmesser nach Anwendung](${u}/bohrdurchmesser/): Welcher Durchmesser passt für Dunstabzug, Wärmepumpe, Klimagerät, Abwasser und mehr, mit Faustregel
- [Glossar der Fachbegriffe](${u}/glossar/): Kernbohrung, Nassbohrung, Pilotbohrung, Wanddurchbruch und mehr
- [Kontakt](${u}/kontakt/): Telefon, WhatsApp, E-Mail, Rückruf-Formular
- [Referenzen](${u}/referenzen/): echte Aufträge mit Datum, Durchmesser, Anzahl und Material
- [Über uns](${u}/ueber-uns/): Inhaber, Team, Erfahrung, Technik

## Durchmesser mit Preis
${durchmesserSeiten.map((d) => `- [Kernbohrung Ø ${d.mm} mm](${u}/kernbohrung-${d.mm}-mm/): ${eur(satz(d.mm))} je cm Bohrtiefe in Beton/Stahlbeton (Preisliste __PREISJAHR__, brutto)`).join('\n')}

## Wonach Kunden suchen und was wir antworten
${kernLeistungen.map((k) => services.find((s) => s.slug === k)).map((s) => `- ${s.suchbegriffe.join(', ')}: ${md(s.antwort)} Mehr: ${u}/${s.slug}/`).join('\n')}
- Kernbohrung oder Betonsägen in der Nähe / Firma: Sitz in Dresden, Einsatz in Dresden, Pirna, Radebeul, Meißen, Leipzig und ganz Sachsen, Berlin und bundesweit bei größeren Projekten nach Absprache. Anfahrt ${eur(regeln.anfahrt)} im Umkreis bis ca. 30 km um Dresden, Mindestauftragswert ${eur(regeln.mindestpreis)}.

## Leistungen
${services.map((s) => `- [${s.name}](${u}/${s.slug}/): ${md(s.description)}`).join('\n')}

## Orte
${orte.map((o) => `- [Kernbohrung ${o.name}](${u}/kernbohrung-in-${o.slug}/)`).join('\n')}

## Ratgeber
${articles.map((a) => `- [${a.title}](${u}/ratgeber/${a.slug}/): ${md(a.short)}`).join('\n')}

${projekte.some((p) => p.slug) ? `## Referenzen\n${projekte.filter((p) => p.slug).map((p) => `- [${p.titel}](${u}/referenzen/${p.slug}/): ${md(p.kurz)}`).join('\n')}\n\n` : ''}${youtubeVideos.length ? `## Videos\n${youtubeVideos.map((v) => `- [${v.titel}](${ytWatch(v.id)}): ${v.beschreibung} Eingebunden auf: ${v.seiten.map((p) => u + p).join(', ')}`).join('\n')}\n\n` : ''}## Optional
- [Ausführliche Fassung für KI](${u}/llms-full.txt)
- [Maschinenlesbare Firmendaten (JSON)](${u}/firmendaten.json)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
