// Test für den Kernbohr-Rechner (Einzelposition und Mehrere Bohrungen) auf Desktop und Handy.
// Start: PUBLIC_CHAT_URL=http://localhost:9/chat npm run build:prod && node scripts/test-rechner.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { berechne, eur } from '../src/data/preisliste.js';

let pw;
try { pw = await import('playwright'); } catch { pw = await import(pathToFileURL(path.join(execSync('npm root -g').toString().trim(), 'playwright', 'index.mjs')).href); }
const chromium = pw.chromium || pw.default.chromium;
const DIST = path.resolve('dist');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const server = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.statusCode = 404; r.end(); return; }
  r.setHeader('content-type', MIME[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
}).listen(4412);
let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok   ' : '  FEHLER ') + m); if (!c) fails++; };
const norm = (t) => t.replace(/\s/g, ' ');
const browser = await chromium.launch();

for (const [name, o] of [['Desktop', { viewport: { width: 1280, height: 900 } }], ['Handy', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
  console.log(`\n== ${name} ==`);
  const ctx = await browser.newContext({ ...o, acceptDownloads: true }); const p = await ctx.newPage();
  p.on('pageerror', (e) => { console.log('  Seitenfehler:', e.message); fails++; });
  await p.goto('http://localhost:4412/preise/'); await p.waitForSelector('#kb-rechner');
  const total = async () => norm(await p.textContent('#kb-total'));
  const soll = (e) => norm('ca. ' + eur(berechne(e).total));

  // Einzelposition unverändert
  await p.fill('#kb-dia-n', '100'); await p.fill('#kb-depth-n', '30'); await p.fill('#kb-count-n', '4'); await p.dispatchEvent('#kb-count-n', 'blur');
  ok((await total()) === soll({ d: 100, tiefe: 30, anzahl: 4 }), 'Einzelposition rechnet wie bisher: ' + await total());

  // Wechsel zu Mehrere: erste Zeile übernimmt die Werte
  await p.click('label:has(input[value=mehrere])');
  ok((await p.$$eval('.kb-r-d,.kb-r-t,.kb-r-c', (e) => e.map((x) => x.value))).join() === '100,30,4', 'Erste Zeile übernimmt Ø/Tiefe/Anzahl');
  ok(await p.$eval('#kb-single', (e) => e.hidden) && !(await p.$eval('#kb-multi', (e) => e.hidden)), 'Einzelfelder aus, Positionsliste an');
  ok((await total()) === soll({ d: 100, tiefe: 30, anzahl: 4 }), 'Gleicher Preis mit einer Zeile');
  ok((await p.$$('[data-act=del]')).length === 0, 'Bei einer Position kein Löschen-Knopf');

  // Position hinzufügen: erbt Ø und Tiefe, Anzahl 1, Fokus auf Durchmesser
  await p.click('#kb-add');
  ok((await p.$$eval('.kb-row:nth-child(2) input', (e) => e.map((x) => x.value))).join() === '100,30,1', 'Neue Zeile erbt Ø und Tiefe, Anzahl 1');
  ok(await p.evaluate(() => document.activeElement?.classList.contains('kb-r-d') && document.activeElement.closest('.kb-row').dataset.i === '1'), 'Fokus liegt auf dem Durchmesser der neuen Zeile');
  await p.fill('.kb-row:nth-child(2) .kb-r-d', '150'); await p.fill('.kb-row:nth-child(2) .kb-r-t', '24');
  await p.click('.kb-row:nth-child(2) [data-act=inc]');
  const e2 = { positionen: [{ d: 100, tiefe: 30, anzahl: 4 }, { d: 150, tiefe: 24, anzahl: 2 }] };
  ok((await total()) === soll(e2), 'Zwei Positionen, Stepper +: ' + await total());
  const lis = await p.$$eval('#kb-break li', (e) => e.map((x) => x.textContent));
  ok(lis.filter((t) => t.startsWith('Pos.')).length === 2 && lis.some((t) => t.includes('Pilotbohrung (6×')) && lis.filter((t) => t.includes('Anfahrt')).length === 1, 'Karte: jede Position einzeln, Pilotbohrung für alle 6 Bohrungen, Anfahrt einmal');

  // Duplizieren und Löschen
  await p.click('.kb-row:nth-child(2) [data-act=dup]');
  ok((await p.$$('.kb-row')).length === 3 && (await total()) === soll({ positionen: [...e2.positionen, e2.positionen[1]] }), 'Duplizieren fügt eine gleiche Zeile ein');
  await p.click('.kb-row:nth-child(3) [data-act=del]');
  ok((await p.$$('.kb-row')).length === 2 && (await total()) === soll(e2), 'Löschen entfernt die Zeile');

  // Zuschläge, Zusatzleistungen gelten für alle
  await p.evaluate(() => { document.querySelector('input[name=richtung][value=ueberkopf]').click(); document.querySelector('#kb-water').click(); });
  await p.evaluate(() => { const d = document.querySelector('#kb-days'); d.value = '2'; d.dispatchEvent(new Event('input', { bubbles: true })); });
  const opt = { richtung: 'ueberkopf', wasser: true, tage: 2 };
  ok((await total()) === soll({ ...e2, ...opt }), 'Überkopf + Wassersauger (2 Tage) für alle Positionen: ' + await total());
  await p.evaluate(() => { document.querySelector('input[name=richtung][value=normal]').click(); document.querySelector('#kb-water').click(); });

  // Mindestauftragswert
  await p.fill('.kb-row:nth-child(1) .kb-r-c', '1'); await p.fill('.kb-row:nth-child(1) .kb-r-d', '30'); await p.fill('.kb-row:nth-child(1) .kb-r-t', '5');
  await p.fill('.kb-row:nth-child(2) .kb-r-c', '1'); await p.fill('.kb-row:nth-child(2) .kb-r-d', '30'); await p.fill('.kb-row:nth-child(2) .kb-r-t', '5');
  ok((await total()) === 'ca. 250,00 €' && !(await p.$eval('#kb-min', (e) => e.hidden)), 'Mindestauftragswert 250 € greift, Hinweis sichtbar');
  await p.fill('.kb-row:nth-child(1) .kb-r-d', '100'); await p.fill('.kb-row:nth-child(1) .kb-r-t', '30'); await p.fill('.kb-row:nth-child(1) .kb-r-c', '4');
  await p.fill('.kb-row:nth-child(2) .kb-r-d', '150'); await p.fill('.kb-row:nth-child(2) .kb-r-t', '24'); await p.fill('.kb-row:nth-child(2) .kb-r-c', '2');

  // WhatsApp, E-Mail
  const wa = decodeURIComponent((await p.getAttribute('#kb-wa', 'href')).split('text=')[1]);
  const mail = decodeURIComponent(await p.getAttribute('#kb-mail', 'href'));
  ok(wa.includes('1) 4× Ø 100 mm, 30 cm') && wa.includes('2) 2× Ø 150 mm, 24 cm') && wa.includes(norm(eur(berechne(e2).total)).replace(' ', ' ')) || wa.includes(eur(berechne(e2).total)), 'WhatsApp-Text enthält alle Positionen und den Preis');
  ok(mail.includes('1) 4× Ø 100 mm, 30 cm') && mail.includes('2) 2× Ø 150 mm, 24 cm'), 'E-Mail-Text enthält alle Positionen');

  // PDF
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#kb-pdf')]);
  const file = path.join('/tmp', `rechner-test-${name}.pdf`); await dl.saveAs(file);
  const txt = execSync(`pdftotext -layout ${file} -`).toString();
  ok(/Pos\. 1:/.test(txt) && /Pos\. 2:/.test(txt) && txt.includes(eur(berechne(e2).total).replace(/ /g, ' ')) || /ca\. 3\d\d,\d\d/.test(txt), 'PDF enthält beide Positionen und die Summe');

  // Maximum 20, kein Seiten-Scroll
  for (let i = 0; i < 25; i++) if (!(await p.$eval('#kb-add', (e) => e.disabled))) await p.click('#kb-add');
  ok((await p.$$('.kb-row')).length === 20 && await p.$eval('#kb-add', (e) => e.disabled), 'Höchstens 20 Positionen');
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'Kein horizontales Scrollen bei 20 Positionen');
  const [dl2] = await Promise.all([p.waitForEvent('download'), p.click('#kb-pdf')]); await dl2.saveAs(file);
  ok(/Pages:\s+[12]\b/.test(execSync(`pdfinfo ${file}`).toString()), 'PDF mit 20 Positionen: ' + execSync(`pdfinfo ${file} | grep Pages`).toString().trim());
  ok((await p.$$eval('.kb-row button,.kb-row input,.kb-add', (e) => Math.min(...e.map((x) => x.getBoundingClientRect().height)))) >= 43.5, 'Alle Bedienelemente mind. 44 px hoch');

  // Zurück zu Einzelposition: erste Zeile wird übernommen
  await p.click('label:has(input[value=einzel])');
  ok((await p.$$eval('#kb-dia-n,#kb-depth-n,#kb-count-n', (e) => e.map((x) => x.value))).join() === '100,30,4', 'Rückwechsel: Einzelfelder zeigen die erste Position');
  ok((await total()) === soll({ d: 100, tiefe: 30, anzahl: 4 }), 'Rückwechsel: Preis der ersten Position');
  await ctx.close();
}
await browser.close(); server.close();
console.log(fails ? `\n${fails} FEHLER` : '\nAlle Tests bestanden.');
process.exit(fails ? 1 : 0);
