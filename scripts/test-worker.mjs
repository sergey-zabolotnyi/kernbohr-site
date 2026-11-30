// Test für den Chat-Worker: mehrere Positionen, parallele Werkzeugaufrufe, Fehler des KI-Dienstes. Der KI-Dienst wird nachgebildet.
// Start: node scripts/test-worker.mjs
import worker from '../worker/src/index.js';
import { berechne, eur } from '../src/data/preisliste.js';

let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok   ' : '  FEHLER ') + m); if (!c) fails++; };
const env = { PROVIDER_URL: 'https://provider.test/v1', API_KEY: 'x', MODEL: 'test', ALLOWED_ORIGINS: 'https://kernbohr-expert.de' };
const tc = (id, args, name = 'richtpreis') => ({ id, type: 'function', function: { name, arguments: JSON.stringify(args) } });
const answer = (content, tool_calls) => new Response(JSON.stringify({ choices: [{ message: tool_calls ? { role: 'assistant', content: null, tool_calls } : { role: 'assistant', content } }] }), { status: 200 });

async function ask(text, script) {
  const calls = []; let n = 0;
  globalThis.fetch = async (url, init) => { const body = JSON.parse(init.body); calls.push(body); return script(n++, body); };
  const req = new Request('https://w.test/', { method: 'POST', headers: { Origin: 'https://kernbohr-expert.de', 'content-type': 'application/json', 'CF-Connecting-IP': 't' + Math.random() }, body: JSON.stringify({ messages: [{ role: 'user', content: text }], lang: 'ru' }) });
  const res = await worker.fetch(req, env); return { j: await res.json(), calls };
}
const Q = 'Я хотел сказать что мне нужно рассчитать две дырки диаметром 250 мм на 40 см и две дырки 300 мм на 70 см';
const sollMulti = berechne({ positionen: [{ d: 250, tiefe: 40, anzahl: 2 }, { d: 300, tiefe: 70, anzahl: 2 }] });

console.log('\n== Eine Berechnung mit zwei Positionen ==');
{
  const { j, calls } = await ask(Q, (i, b) => i === 0 ? answer(null, [tc('1', { positionen: [{ durchmesser_mm: 250, tiefe_cm: 40, anzahl: 2 }, { durchmesser_mm: 300, tiefe_cm: 70, anzahl: 2 }] })]) : answer('Richtwert: ' + b.messages.at(-1).content.slice(0, 40)));
  const tool = JSON.parse(calls[1].messages.at(-1).content);
  ok(tool.gesamt_brutto === eur(sollMulti.total), `Werkzeug rechnet beide Positionen: ${tool.gesamt_brutto}`);
  ok(j.preis && j.preis.positionen.length === 2 && j.preis.positionen[1].d === 300 && j.preis.positionen[1].tiefe === 70, 'Antwort enthält beide Positionen für die Preiskarte');
  ok(!j.calc && j.reply, 'keine Fehlermeldung');
}
console.log('\n== Zwei getrennte Werkzeugaufrufe (altes Verhalten des Modells) ==');
{
  const { j } = await ask(Q, (i) => i === 0 ? answer(null, [tc('1', { durchmesser_mm: 250, tiefe_cm: 40, anzahl: 2 }), tc('2', { durchmesser_mm: 300, tiefe_cm: 70, anzahl: 2 })]) : answer('Richtwerte genannt.'));
  ok(j.reply === 'Richtwerte genannt.' && !j.calc, 'wird ohne Fehler beantwortet');
}
console.log('\n== Dienst lehnt nach Werkzeugergebnis mit 400 ab ==');
{
  const { j, calls } = await ask(Q, (i, b) => i === 0 ? answer(null, [tc('1', { positionen: [{ durchmesser_mm: 250, tiefe_cm: 40, anzahl: 2 }] })]) : i === 1 ? new Response('{"error":"tool_use_failed"}', { status: 400 }) : answer('Antwort ohne weitere Werkzeuge.'));
  ok(j.reply === 'Antwort ohne weitere Werkzeuge.' && !j.calc, 'Wiederholung mit tool_choice none statt Abbruch');
  ok(calls.at(-1).tool_choice === 'none' && calls.at(-1).tools, 'Werkzeugliste bleibt (sonst lehnt der Dienst den Verlauf ab)');
}
console.log('\n== Ungültige Maße ==');
{
  const { calls } = await ask('Ø 700 mm', (i) => i === 0 ? answer(null, [tc('1', { positionen: [{ durchmesser_mm: 700, tiefe_cm: 40 }] })]) : answer('Nicht möglich.'));
  ok(JSON.parse(calls[1].messages.at(-1).content).fehler?.includes('700'), 'klare Fehlermeldung statt Absturz');
}
console.log('\n== Mehr als 20 Positionen ==');
{
  const { calls } = await ask('viele', (i) => i === 0 ? answer(null, [tc('1', { positionen: Array.from({ length: 21 }, () => ({ durchmesser_mm: 100, tiefe_cm: 30 })) })]) : answer('Zu viele.'));
  ok(!!JSON.parse(calls[1].messages.at(-1).content).fehler, 'mehr als 20 Positionen werden abgelehnt');
}
console.log('\n== KI-Dienst nicht erreichbar ==');
{
  const { j } = await ask(Q, () => new Response('boom', { status: 500 }));
  ok(j.calc === true && /nicht erreichbar/.test(j.reply), 'Fehlermeldung mit calc-Flag (Widget zeigt trotzdem die Preiskarte)');
}
console.log('\n== Rückruf-Formular ==');
{
  const sent = [];
  const rk = async (body, e = {}) => { sent.length = 0; globalThis.fetch = async (url) => { sent.push(String(url)); return new Response('{}', { status: 200 }); };
    const res = await worker.fetch(new Request('https://w.test/rueckruf', { method: 'POST', headers: { Origin: 'https://kernbohr-expert.de', 'content-type': 'application/json', 'CF-Connecting-IP': 'rk' + Math.random() }, body: JSON.stringify(body) }), { ...env, ...e }); return { s: res.status, j: await res.json() }; };
  const full = { TELEGRAM_BOT_TOKEN: 't', TELEGRAM_CHAT_ID: '1', BREVO_API_KEY: 'b', MAIL_TO: 'a@b.de', MAIL_FROM: 'a@b.de' };
  let r = await rk({ telefon: '0177 190 90 49', einwilligung: true }, full);
  ok(r.s === 200 && sent.some((u) => u.includes('api.telegram.org')) && sent.some((u) => u.includes('brevo')), 'E-Mail und Telegram-Hinweis werden ausgelöst');
  r = await rk({ telefon: '0177 190 90 49' }, full); ok(r.s === 400 && sent.length === 0, 'ohne Einwilligung nichts gesendet');
  r = await rk({ telefon: '12', einwilligung: true }, full); ok(r.s === 400, 'zu kurze Nummer abgelehnt');
  r = await rk({ telefon: '0177 190 90 49', einwilligung: true, hp: 'x' }, full); ok(r.s === 400, 'Honeypot blockt Bots');
  r = await rk({ telefon: '0177 190 90 49', einwilligung: true }, { TELEGRAM_BOT_TOKEN: 't', TELEGRAM_CHAT_ID: '1' }); ok(r.s === 503 && sent.length === 0, 'ohne E-Mail-Versand kein Erfolg (Nummer ginge sonst verloren)');
  const bodies = []; globalThis.fetch = async (u, init) => { bodies.push([String(u), String(init.body)]); return new Response('{}', { status: 200 }); };
  await worker.fetch(new Request('https://w.test/rueckruf', { method: 'POST', headers: { Origin: 'https://kernbohr-expert.de', 'content-type': 'application/json', 'CF-Connecting-IP': 'rkx' }, body: JSON.stringify({ telefon: '0177 190 90 49', name: 'Max', einwilligung: true }) }), { ...env, ...full });
  const tg = bodies.find(([u]) => u.includes('telegram')), mail = bodies.find(([u]) => u.includes('brevo'));
  ok(tg && !/0177|Max/.test(tg[1]), 'Telegram-Nachricht enthält keine Nummer und keinen Namen');
  ok(mail && /0177 190 90 49/.test(mail[1]), 'E-Mail enthält die Nummer');
  globalThis.fetch = async (u) => String(u).includes('telegram') ? new Response('err', { status: 500 }) : new Response('{}', { status: 200 });
  r = await worker.fetch(new Request('https://w.test/rueckruf', { method: 'POST', headers: { Origin: 'https://kernbohr-expert.de', 'content-type': 'application/json', 'CF-Connecting-IP': 'rky' }, body: JSON.stringify({ telefon: '0177 190 90 49', einwilligung: true }) }), { ...env, ...full });
  ok(r.status === 200, 'Telegram-Ausfall stört den Erfolg nicht, E-Mail genügt');
  r = await rk({ telefon: '0177 190 90 49', einwilligung: true }, {}); ok(r.s === 503, 'nichts konfiguriert: Fehler statt falschem Erfolg');
}
console.log(fails ? `\n${fails} FEHLER` : '\nAlle Tests bestanden.');
process.exit(fails ? 1 : 0);
