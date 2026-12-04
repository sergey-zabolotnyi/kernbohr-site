# YouTube ↔ Website: so werden Videos verknüpft

Ziel: Jedes Video bringt Anfragen auf die passende Seite, und jede Seite zeigt passende Videos.
Google und KI-Suchen (ChatGPT, Perplexity, AI Overviews) erkennen dadurch Kanal und Firma als dieselbe Quelle.

## 1. Kanal einmalig eintragen
`src/data/site.js` → `youtube: 'https://www.youtube.com/@<handle>'`.
Danach erscheint der Kanal im Footer, im Schema (`sameAs`) und in `llms.txt`.
Im Kanal selbst unter „Anpassen → Basisinfo → Links“: `https://kernbohr-expert.de/` und `https://kernbohr-expert.de/kernbohrung-rechner/` eintragen, Kanalbeschreibung mit „Kernbohrung Dresden“ und Ort.

## 2. Pro Video auf YouTube
**Titel:** Leistung + Ø/Material + Ort, z. B. `Kernbohrung Ø 200 mm für Wärmepumpe | Neustadt in Sachsen`.

**Beschreibung (Vorlage):**
```
Kernbohrung Ø 200 mm durch eine Ziegelwand für die Durchführung einer Wärmepumpe, Wohnhaus in Neustadt in Sachsen.
(nur Angaben verwenden, die auch im Projektbericht stehen)

▶ Ihren Preis berechnen (Preisliste 2026): https://kernbohr-expert.de/kernbohrung-rechner/?utm_source=youtube&utm_medium=video&utm_campaign=wp-neustadt-200
▶ Ganzer Projektbericht mit Fotos: https://kernbohr-expert.de/referenzen/waermepumpe-neustadt-sachsen/?utm_source=youtube&utm_medium=video&utm_campaign=wp-neustadt-200
▶ Foto per WhatsApp senden: https://wa.me/491771909049

Kapitel
0:00 <Abschnitt>
0:20 <Abschnitt>
...

Kernbohr-Expert · Burkersdorfer Weg 19, 01189 Dresden · +49 177 190 90 49
```
- Erste Zeile = was zu sehen ist (wird in Suche und KI-Antworten zitiert).
- `utm_campaign` = kurzer Name des Videos, immer gleich für alle Links in diesem Video. Umami zeigt dann, welches Video Besucher gebracht hat.
- Kapitel (Zeitmarken ab 0:00) helfen Google, Abschnitte direkt in der Suche zu zeigen.
- Untertitel: automatisch erzeugen lassen, dann korrigieren (Fachwörter: Kernbohrung, Bohrkrone, Bewehrung).
- Angepinnter Kommentar: Link zum Rechner.

## 3. Video auf der Website einbinden
In `src/data/youtube.js` einen Eintrag ergänzen (Felder sind dort beschrieben).
- Vorschaubild als `public/posters/yt-<id>.jpg` speichern (1280×720), damit beim Laden der Seite keine Verbindung zu Google entsteht.
- `seiten`: die Referenz des Projekts und die passende Leistungs-/Durchmesser-/Ortsseite.
- `transkript`: 3–8 Sätze, was im Video passiert (Durchmesser, Material, Tiefe, Ablauf). Nur echte Angaben.

Der Player lädt erst nach Klick (youtube-nocookie.com). Der Abschnitt „5d. Eingebettete YouTube-Videos“ in der Datenschutzerklärung erscheint automatisch, sobald ein Video eingetragen ist.
`npm run check` prüft ID, Datum, Vorschaubild und Zielseiten.

## 4. Welche Videos zuerst
1. Je Referenz ein Video (IKEA Ø 150, Wärmepumpe Ø 200, Pieschen Elektro, Schlitz ESMS): Material ist schon vorhanden.
2. „Was kostet eine Kernbohrung?“ (Rechner am Bildschirm zeigen) → Ziel `/preise/` und `/kernbohrung-rechner/`.
3. Häufige Fälle als Kurzvideo (Shorts): Dunstabzug Ø 125/150, Klimaanlage Ø 68/82, Wallbox. Ziel jeweils die Durchmesser-Seite.
