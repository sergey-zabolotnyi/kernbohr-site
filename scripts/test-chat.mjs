// Test für den Kerni-Chat (Spracheingabe, Sprachwahl, Layout mit/ohne Tastatur auf Handy und Desktop).
// Voraussetzung: Seite wurde mit PUBLIC_CHAT_URL gebaut (dist/ vorhanden) und Playwright ist installiert.
// Start: PUBLIC_CHAT_URL=http://localhost:9/chat npm run build:prod && node scripts/test-chat.mjs
// Die Spracherkennung wird nachgebildet (Chrome-Verhalten und ein strenger iOS-Modus); echte iPhones ersetzt das nicht,
// dafür gibt es den Debug-Modus: Seite mit #kerni-debug öffnen, dann zeigt der Chat über dem Eingabefeld die Erkennungs-Ereignisse.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

let pw;
try { pw = await import('playwright'); } catch { pw = await import(pathToFileURL(path.join(execSync('npm root -g').toString().trim(), 'playwright', 'index.mjs')).href); }
const chromium = (pw.chromium || pw.default.chromium);

const DIST = path.resolve('dist');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.statusCode = 404; r.end(); return; }
  r.setHeader('content-type', MIME[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
}).listen(4411);
const URL = 'http://localhost:4411/';

let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok   ' : '  FEHLER ') + m); if (!c) fails++; };

// Nachgebildete Spracherkennung. mode: 'chrome' (lange Sitzung) | 'ios' (kurze Sitzungen, Objekt nach abort() hängt, Neustart nur über dasselbe Objekt)
const mockInit = (mode) => {
  window.__log = []; window.__phrases = ['eins zwei', 'drei vier', 'fünf sechs', 'sieben acht']; window.__n = 0; window.__zombie = false; window.__err = null;
  window.SpeechRecognition = class {
    constructor() { this.active = false; this.dead = window.__zombie; this.lang = ''; }
    start() {
      if (this.active) throw new DOMException('already started', 'InvalidStateError');
      this.active = true; window.__log.push('start ' + this.lang);
      if (this.dead || window.__hang) return; // hängt still, wie ein iOS-Objekt nach abort()
      setTimeout(() => {
        if (!this.active) return; this.onstart && this.onstart();
        if (window.__err) { const c = window.__err; window.__err = null; this.onerror && this.onerror({ error: c }); this.active = false; this.onend && this.onend(); return; }
        setTimeout(() => {
          if (!this.active) return;
          const t = window.__phrases[window.__n++ % window.__phrases.length]; const res = [{ transcript: t }]; res.isFinal = false;
          this.onresult && this.onresult({ results: [res] });
          setTimeout(() => { if (!this.active) return; res.isFinal = true; this.onresult && this.onresult({ results: [res] });
            if (mode === 'ios') setTimeout(() => { if (this.active) { this.active = false; this.onend && this.onend(); } }, 250);
          }, 120);
        }, 100);
      }, 60);
    }
    stop() { setTimeout(() => { if (this.active) { this.active = false; this.onend && this.onend(); } }, 30); }
    abort() { this.active = false; window.__zombie = mode === 'ios'; }
  };
};

// Tastatur nachbilden: visualViewport wird kleiner
const fakeKeyboard = (kb) => {
  const vv = window.__vv || (window.__vv = Object.assign(new EventTarget(), { offsetTop: 0, offsetLeft: 0, scale: 1 }));
  vv.height = window.innerHeight - kb; vv.width = window.innerWidth;
  Object.defineProperty(window, 'visualViewport', { value: vv, configurable: true });
  vv.dispatchEvent(new Event('resize'));
};

async function open(browser, ctxOpts, mode, hash = '') {
  const ctx = await browser.newContext(ctxOpts); const p = await ctx.newPage();
  p.on('pageerror', (e) => { console.log('  Seitenfehler:', e.message); fails++; });
  await p.addInitScript(mockInit, mode);
  await p.addInitScript(() => { const vv = Object.assign(new EventTarget(), { offsetTop: 0, offsetLeft: 0, scale: 1 }); Object.defineProperty(vv, 'height', { get: () => innerHeight, set(v) { Object.defineProperty(vv, 'height', { value: v, writable: true, configurable: true }); }, configurable: true }); Object.defineProperty(vv, 'width', { get: () => innerWidth, set(v) { Object.defineProperty(vv, 'width', { value: v, writable: true, configurable: true }); }, configurable: true }); Object.defineProperty(window, 'visualViewport', { value: vv, configurable: true }); window.__vv = vv; });
  await p.goto(URL + hash); await p.click('.kc-fab'); await p.click('.kc-ok'); await p.waitForTimeout(300);
  return { ctx, p };
}
const val = (p) => p.$eval('.kc-form textarea', (e) => e.value);
const micOn = (p) => p.$eval('.kc-mic', (e) => e.classList.contains('on'));
const tap = (p, sel) => p.evaluate((s) => document.querySelector(s).click(), sel);

const PHONES = [['iPhone SE', { width: 375, height: 667 }], ['iPhone 15', { width: 390, height: 844 }], ['iPhone Pro Max', { width: 430, height: 932 }], ['Android', { width: 360, height: 740 }]];
const mobile = (v) => ({ viewport: v, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });

const browser = await chromium.launch();

for (const mode of ['ios', 'chrome']) {
  console.log(`\n== Spracheingabe, Handy, Modus ${mode} ==`);
  let { ctx, p } = await open(browser, mobile({ width: 390, height: 844 }), mode);
  await tap(p, '.kc-mic'); await p.waitForTimeout(700);
  ok(await micOn(p), 'Mikrofon-Knopf aktiv nach Tippen');
  ok((await p.$eval('.kc-st', (e) => e.textContent)).startsWith('Höre zu'), 'Status "Höre zu" sichtbar');
  ok((await val(p)).includes('eins zwei'), 'Text erscheint live im Textfeld: ' + JSON.stringify(await val(p)));
  if (mode === 'ios') { await p.waitForTimeout(1500); ok((await val(p)).includes('drei vier'), 'Sprechpause: Aufnahme läuft weiter, zweiter Satz wird angehängt: ' + JSON.stringify(await val(p))); ok(await micOn(p), 'Knopf bleibt nach der Pause aktiv'); }
  await tap(p, '.kc-mic'); await p.waitForTimeout(500);
  ok(!(await micOn(p)), 'Zweites Tippen beendet die Aufnahme');
  const v1 = await val(p);
  for (let i = 2; i <= 4; i++) {
    await tap(p, '.kc-mic'); await p.waitForTimeout(700);
    ok(await micOn(p), `Durchgang ${i}: Mikrofon startet wieder`);
    ok((await val(p)).length > v1.length || i > 2, `Durchgang ${i}: neuer Text kommt an (${(await val(p)).length} Zeichen)`);
    await tap(p, '.kc-mic'); await p.waitForTimeout(500);
    ok(!(await micOn(p)), `Durchgang ${i}: Stopp funktioniert`);
  }
  const starts = await p.evaluate(() => window.__log.filter((l) => l.startsWith('start')).length);
  ok(starts >= 4, 'start() wurde mehrfach aufgerufen: ' + starts);
  // Enter während Aufnahme stoppt nur
  await p.fill('.kc-form textarea', ''); await tap(p, '.kc-mic'); await p.waitForTimeout(600);
  await p.focus('.kc-form textarea'); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  ok(!(await micOn(p)) && (await p.$$('.kc-me')).length === 0, 'Enter während Aufnahme beendet nur die Aufnahme (nichts gesendet)');
  await p.fill('.kc-form textarea', 'Zeile1'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('Zeile2');
  ok((await val(p)).includes('\n'), 'Shift+Enter macht Zeilenumbruch');
  const h1 = await p.$eval('.kc-form textarea', (e) => e.offsetHeight);
  await p.fill('.kc-form textarea', 'a\nb\nc\nd\ne\nf\ng\nh\ni'); await p.dispatchEvent('.kc-form textarea', 'input');
  const h2 = await p.$eval('.kc-form textarea', (e) => e.offsetHeight);
  ok(h2 > h1 && h2 <= 200, `Textfeld wächst (${h1}px -> ${h2}px) und ist begrenzt`);
  await p.fill('.kc-form textarea', ''); await p.dispatchEvent('.kc-form textarea', 'input');
  ok((await p.$eval('.kc-form textarea', (e) => e.offsetHeight)) <= h1 + 1, 'Nach dem Leeren wieder kompakt');
  // Senden während Aufnahme verwirft laufenden Text
  await p.route('**/chat', (r) => r.fulfill({ json: { reply: 'Testantwort' } }));
  await p.fill('.kc-form textarea', 'Hallo'); await tap(p, '.kc-mic'); await p.waitForTimeout(500);
  await tap(p, '.kc-snd'); await p.waitForTimeout(700);
  ok(!(await micOn(p)) && (await val(p)) === '', 'Senden während Aufnahme: Mikrofon aus, Feld leer');
  await ctx.close();
}

console.log('\n== Sprache wechseln ==');
{
  const { ctx, p } = await open(browser, { viewport: { width: 1280, height: 800 } }, 'chrome');
  await p.selectOption('.kc-sl', 'ru');
  ok((await p.$eval('.kc-sl', (e) => e.value)) === 'ru' && (await p.$eval('.kc-form textarea', (e) => e.placeholder)).includes('вопрос'), 'RU bleibt gewählt, Platzhalter russisch');
  await tap(p, '.kc-mic'); await p.waitForTimeout(300);
  ok((await p.evaluate(() => window.__log)).some((l) => l.endsWith('ru-RU')), 'Erkennung startet mit ru-RU');
  await p.selectOption('.kc-sl', 'it'); await p.waitForTimeout(500);
  ok((await p.$eval('.kc-sl', (e) => e.value)) === 'it' && !(await micOn(p)), 'Wechsel während Aufnahme: IT bleibt, Aufnahme gestoppt');
  await tap(p, '.kc-mic'); await p.waitForTimeout(300);
  ok((await p.evaluate(() => window.__log)).some((l) => l.endsWith('it-IT')), 'Danach it-IT');
  await ctx.close();
}

console.log('\n== Fehlerfälle ==');
{
  const { ctx, p } = await open(browser, mobile({ width: 390, height: 844 }), 'ios');
  await p.evaluate(() => { window.__err = 'not-allowed'; });
  await tap(p, '.kc-mic'); await p.waitForTimeout(500);
  ok(!(await micOn(p)) && (await p.$eval('.kc-st', (e) => e.textContent)).includes('nicht erlaubt'), 'Zugriff verweigert: klare Meldung, Knopf zurückgesetzt');
  await tap(p, '.kc-mic'); await p.waitForTimeout(700);
  ok(await micOn(p) && (await val(p)).length > 0, 'Danach geht das Mikrofon wieder (frisches Objekt)');
  await tap(p, '.kc-mic'); await p.waitForTimeout(400);
  // Hängendes Objekt (iOS-Zombie): Meldung nach Zeitlimit, nächstes Tippen startet frisch
  await p.evaluate(() => { window.__hang = true; });
  await p.fill('.kc-form textarea', '');
  await tap(p, '.kc-mic'); await p.waitForTimeout(3000);
  ok(!(await micOn(p)) && (await p.$eval('.kc-st', (e) => e.textContent)).includes('reagiert nicht'), 'Hängt die Erkennung: Hinweis statt stummem Fehler');
  await p.evaluate(() => { window.__hang = false; window.__zombie = false; });
  await tap(p, '.kc-mic'); await p.waitForTimeout(700);
  ok(await micOn(p) && (await val(p)).length > 0, 'Nächstes Tippen startet wieder und erkennt Sprache');
  await tap(p, '.kc-mic');
  await ctx.close();
}

console.log('\n== Layout: Handys, Tastatur zu / offen ==');
for (const [name, v] of PHONES) {
  const { ctx, p } = await open(browser, mobile(v), 'chrome');
  const rect = (s) => p.$eval(s, (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; });
  await tap(p, '.kc-x'); await p.waitForTimeout(200); await p.evaluate(() => window.scrollTo(0, 600)); await p.waitForTimeout(100);
  await p.click('.kc-fab'); await p.waitForTimeout(300);
  let pr = await rect('#kc-panel');
  ok(pr.l === 0 && pr.t === 0 && Math.round(pr.r) === v.width && Math.round(pr.b) === v.height, `${name}: Fenster füllt den ganzen Bildschirm (${Math.round(pr.r)}x${Math.round(pr.b)})`);
  ok(await p.$eval('.sticky', (e) => getComputedStyle(e).display) === 'none', `${name}: Aktionsleiste der Seite ist im Vollbild ausgeblendet`);
  const hd = await rect('.kc-panel header'), fm = await rect('.kc-form'), lg = await rect('.kc-log');
  ok(hd.t === 0 && Math.round(fm.b) === v.height && lg.t >= hd.b - 1 && lg.b <= fm.t + 1, `${name}: Kopf oben, Eingabe unten, Dialog dazwischen`);
  ok((await rect('.kc-x')).h >= 44, `${name}: Schließen-Knopf mindestens 44px`);
  for (const kb of [300, 340]) {
    await p.evaluate(fakeKeyboard, kb); await p.waitForTimeout(150);
    pr = await rect('#kc-panel'); const vvBottom = v.height - kb;
    ok(pr.b <= vvBottom + 1 && pr.t >= 0, `${name}, Tastatur ${kb}px: Fenster endet über der Tastatur (${Math.round(pr.b)} <= ${vvBottom})`);
    for (const s of ['.kc-sl', '.kc-mic', '.kc-snd', '.kc-form textarea']) {
      const r = await rect(s);
      ok(r.b <= vvBottom && r.t >= pr.t && r.h >= 44 - 1, `${name}, Tastatur ${kb}px: ${s} sichtbar und mind. 44px hoch (${Math.round(r.h)})`);
    }
    ok(await p.$eval('.sticky', (e) => getComputedStyle(e).display) === 'none', `${name}, Tastatur ${kb}px: Aktionsleiste ausgeblendet`);
    const logh = (await rect('.kc-log')).h; ok(logh >= 40, `${name}, Tastatur ${kb}px: Nachrichtenfeld bleibt nutzbar (${Math.round(logh)}px)`);
  }
  await p.evaluate(fakeKeyboard, 0); await p.waitForTimeout(150);
  ok(await p.$eval('#kc-panel', (e) => Math.round(e.getBoundingClientRect().bottom)) === v.height, `${name}: Nach Tastatur wieder volle Höhe`);
  // Schließen: Seite zurück an alter Scrollposition, Aktionsleiste wieder da
  await tap(p, '.kc-x'); await p.waitForTimeout(300);
  ok(await p.$eval('.sticky', (e) => getComputedStyle(e).display) !== 'none', `${name}: Aktionsleiste nach Schließen zurück`);
  ok(Math.abs((await p.evaluate(() => window.scrollY)) - 600) <= 2, `${name}: Scrollposition der Seite bleibt erhalten (${await p.evaluate(() => window.scrollY)})`);
  await ctx.close();
}

console.log('\n== Layout: Desktop ==');
{
  const { ctx, p } = await open(browser, { viewport: { width: 1280, height: 800 } }, 'chrome');
  const r = await p.$eval('#kc-panel', (e) => { const x = e.getBoundingClientRect(); return { w: x.width, b: x.bottom, t: x.top }; });
  ok(r.w >= 380 && r.w <= 420 && r.t >= 0 && r.b <= 800, `Fenster ${Math.round(r.w)}px breit, im Bild`);
  const sizes = await p.$$eval('.kc-mic,.kc-snd,.kc-sl', (els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  ok(sizes.every((h) => h >= 44), 'Knöpfe mindestens 44px hoch: ' + sizes.join(','));
  await ctx.close();
}

await browser.close(); server.close();
console.log(fails ? `\n${fails} FEHLER` : '\nAlle Tests bestanden.');
process.exit(fails ? 1 : 0);
