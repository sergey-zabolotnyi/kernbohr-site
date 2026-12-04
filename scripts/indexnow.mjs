// IndexNow: meldet Bing (und damit ChatGPT-Suche/Copilot), Yandex, Seznam u. a. neue und geänderte Seiten sofort.
// Start NACH dem Hochladen von dist/ (der Schlüssel muss online erreichbar sein): npm run indexnow
// Optional nur bestimmte Seiten: npm run indexnow -- /kernbohrung-110-mm/ /kernbohrung-160-mm/
import fs from 'node:fs';

const host = 'kernbohr-expert.de';
const key = '1a842007d0f68eb474140911d10e8f32'; // Datei public/1a842007d0f68eb474140911d10e8f32.txt enthält denselben Schlüssel
const keyLocation = `https://${host}/${key}.txt`;

const online = await fetch(keyLocation).then((r) => (r.ok ? r.text() : '')).catch(() => '');
if (online.trim() !== key) {
  console.error(`Schlüsseldatei nicht online (${keyLocation}). Erst dist/ hochladen, dann erneut starten.`);
  process.exit(1);
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => `https://${host}${p.startsWith('/') ? p : '/' + p}`)
  : [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
// 200/202 = angenommen; 422 = URLs passen nicht zum Host/Schlüssel; 429 = zu oft
console.log(`IndexNow: ${urlList.length} URLs gemeldet, Antwort ${res.status} ${res.statusText}`);
if (res.status >= 300) process.exit(1);
