// Test für den E-Mail-Triage (worker/src/mail.js). KI-Dienst, Telegram und Speicher werden nachgebildet.
// Start: node scripts/test-mail.mjs   (vorher einmal: cd worker && npm install)
import worker from '../worker/src/index.js';
import { processMail, looksRelevant, waLink } from '../worker/src/mail.js';

let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok   ' : '  FEHLER ') + m); if (!c) fails++; };
const baseEnv = { PROVIDER_URL: 'https://provider.test/v1', API_KEY: 'k', MODEL: 'test', TELEGRAM_BOT_TOKEN: 't', TELEGRAM_CHAT_ID: '111, 222', MAIL_WEBHOOK_SECRET: 'geheim' };
const kv = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); }, m }; };
const cls = (o) => ({ category: 'HOT_LEAD', confidence: 0.95, urgency: 'normal', summary: 'Zwei Kernbohrungen Ø 250.', sender_name: 'Max Muster', company: 'Muster Bau GmbH', phones: ['0351 1234567'], emails: [], location: 'Dresden, Neustadt', deadline: 'KW 50', ...o });
const mail = (o = {}) => ({ messageId: '<a@b>', from: { name: 'Max Muster', address: 'max@muster-bau.de' }, subject: 'Anfrage Kernbohrung', text: 'Bitte Angebot für zwei Kernbohrungen.', attachments: [{ filename: 'Plan.pdf' }], ...o });

// ai: Funktion (n) => Response | throw ; tg: Statuscode für Telegram
function run(env, m, { ai, tg = 200 } = {}) {
  const sent = []; let aiCalls = 0;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes('api.telegram.org')) { const b = JSON.parse(init.body); sent.push(b); return new Response('{}', { status: tg }); }
    aiCalls++; return ai(aiCalls);
  };
  return processMail({ ...baseEnv, ...env }, m).then((r) => ({ r, sent, aiCalls }));
}
const answer = (o) => new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(o) } }] }), { status: 200 });

console.log('\n== Wichtige Anfrage ==');
{
  const { r, sent } = await run({}, mail(), { ai: () => answer(cls()) });
  ok(r.status === 'sent' && r.category === 'HOT_LEAD', 'HOT_LEAD wird gesendet');
  ok(sent.length === 2 && sent.map((s) => s.chat_id).join() === '111,222', 'beide Empfänger bekommen die Meldung');
  ok(/Горячий запрос/.test(sent[0].text) && /Muster Bau GmbH/.test(sent[0].text) && /0351 1234567/.test(sent[0].text) && /Plan\.pdf/.test(sent[0].text), 'Text enthält Label, Firma, Telefon, Anhang');
  ok(sent[0].reply_markup?.inline_keyboard[0][0].url === 'https://wa.me/4935112345 67'.replace(' ', ''), 'WhatsApp-Knopf mit normalisierter Nummer');
  ok(!/Проверить вручную/.test(sent[0].text), 'keine Handprüfung nötig bei hoher Sicherheit');
  ok((sent[0].text.match(/Max Muster/g) || []).length === 1, 'Name erscheint nur einmal');
}
console.log('\n== Ausfall der KI: Mail geht nicht verloren ==');
for (const [name, ai] of [['Dienst 500', () => new Response('x', { status: 500 })], ['Netzwerkfehler', () => { throw new Error('timeout'); }], ['kein JSON', () => new Response(JSON.stringify({ choices: [{ message: { content: 'Hallo' } }] }))], ['falsche Kategorie', () => answer(cls({ category: 'WAS' }))]]) {
  const { r, sent } = await run({}, mail(), { ai });
  ok(r.status === 'sent_fallback' && /AI-анализ недоступен — проверьте письмо вручную/.test(sent[0]?.text || ''), `${name}: Fallback-Meldung mit Hinweis`);
}
console.log('\n== Spam: nur bei hoher Sicherheit und ohne Geschäftsbezug verworfen ==');
{
  let x = await run({}, mail({ subject: 'SEO Ranking Garantie', text: 'Platz 1 bei Google', attachments: [] }), { ai: () => answer(cls({ category: 'SPAM', confidence: 0.99 })) });
  ok(x.r.status === 'spam' && x.sent.length === 0, 'eindeutiger Spam wird nicht gesendet');
  x = await run({}, mail({ subject: 'Neue Kunden', text: 'Hallo', attachments: [] }), { ai: () => answer(cls({ category: 'SPAM', confidence: 0.6 })) });
  ok(x.r.status === 'sent' && /Проверить вручную/.test(x.sent[0].text), 'unsicherer Spam kommt mit «Проверить вручную»');
  x = await run({}, mail({ subject: 'Angebot Kernbohrung', attachments: [] }), { ai: () => answer(cls({ category: 'SPAM', confidence: 0.99 })) });
  ok(x.r.status === 'sent' && /Проверить вручную/.test(x.sent[0].text), 'Spam-Urteil mit Geschäftsbezug wird überstimmt');
  x = await run({}, mail({ subject: 'Hi', text: 'Bitte antworten', attachments: [{ filename: 'Bohrliste.xlsx' }] }), { ai: () => answer(cls({ category: 'LOW_PRIORITY', confidence: 0.9 })) });
  ok(x.r.status === 'sent' && x.r.category === 'IMPORTANT_BUSINESS', 'Low Priority mit Plan oder Liste wird hochgestuft');
  x = await run({}, mail({ subject: 'Newsletter', text: 'Neuigkeiten', attachments: [] }), { ai: () => answer(cls({ category: 'LOW_PRIORITY', confidence: 0.95, urgency: 'low' })) });
  ok(x.r.status === 'sent' && x.sent[0].disable_notification === true, 'Newsletter nur stumm');
}
console.log('\n== SKIP_LOW: Rundschreiben ausblenden, nichts Wichtiges verlieren ==');
{
  const low = (o) => cls({ category: 'LOW_PRIORITY', confidence: 0.95, urgency: 'low', ...o });
  let x = await run({ SKIP_LOW: '1' }, mail({ subject: 'Newsletter', text: 'Neuigkeiten', attachments: [] }), { ai: () => answer(low()) });
  ok(x.r.status === 'low_skipped' && x.sent.length === 0, 'Newsletter wird mit SKIP_LOW nicht gemeldet');
  x = await run({ SKIP_LOW: '1' }, mail({ subject: 'Angebot für Sie', text: 'Rabatt auf Beton', attachments: [] }), { ai: () => answer(low()) });
  ok(x.r.status === 'sent' && x.sent.length === 2, 'Low Priority mit Geschäftsbezug wird trotzdem gemeldet');
  x = await run({}, mail({ subject: 'Newsletter', text: 'Neuigkeiten', attachments: [] }), { ai: () => answer(low()) });
  ok(x.r.status === 'sent' && x.sent[0].disable_notification === true, 'ohne SKIP_LOW weiter stumm gemeldet');
}
console.log('\n== Doppelte Mails und Telegram-Ausfall ==');
{
  const env = { SEEN: kv() };
  let x = await run(env, mail(), { ai: () => answer(cls()) });
  ok(x.r.status === 'sent', 'erste Mail gesendet');
  x = await run(env, mail(), { ai: () => answer(cls()) });
  ok(x.r.status === 'duplicate' && x.sent.length === 0 && x.aiCalls === 0, 'gleiche Message-ID wird nicht erneut gesendet');
  const env2 = { SEEN: kv() };
  x = await run(env2, mail(), { ai: () => answer(cls()), tg: 500 });
  ok(x.r.status === 'telegram_failed' && env2.SEEN.m.size === 0, 'Telegram-Ausfall: nicht als gesehen markiert');
  x = await run(env2, mail(), { ai: () => answer(cls()) });
  ok(x.r.status === 'sent', 'zweiter Versuch geht durch');
}
console.log('\n== Sicherheit ==');
{
  const { sent } = await run({}, mail({ subject: '<b>x</b> & <script>', from: { name: '<i>Evil</i>', address: 'a@b.de' } }), { ai: () => answer(cls({ summary: '<a href="http://evil">klick</a>', sender_name: '', company: '' })) });
  ok(!/<script|<a href|<i>/.test(sent[0].text) && /&lt;script&gt;/.test(sent[0].text), 'HTML aus der Mail wird maskiert');
  ok(looksRelevant({ subject: 'Rechnung 123' }) && !looksRelevant({ subject: 'Hi', text: 'Gewinnspiel' }), 'Relevanz-Erkennung');
  ok(waLink('+49 177 190 90 49') === 'https://wa.me/491771909049' && waLink('0177 1909049') === 'https://wa.me/491771909049' && waLink('12') === '', 'Telefonnummern für WhatsApp');
}
console.log('\n== Webhook /mail-in ==');
{
  globalThis.fetch = async (url) => String(url).includes('telegram') ? new Response('{}') : answer(cls());
  const call = (auth, body) => worker.fetch(new Request('https://w.test/mail-in', { method: 'POST', headers: { 'content-type': 'application/json', ...(auth ? { Authorization: auth } : {}) }, body: JSON.stringify(body) }), baseEnv);
  ok((await call(null, mail())).status === 401, 'ohne Token abgelehnt');
  ok((await call('Bearer falsch', mail())).status === 401, 'falsches Token abgelehnt');
  ok((await call('Bearer geheim', { x: 1 })).status === 400, 'ungültige Daten abgelehnt');
  const r = await call('Bearer geheim', mail());
  ok(r.status === 200 && (await r.json()).status === 'sent', 'gültige Mail wird verarbeitet');
}
console.log('\n== Cloudflare Email Routing (rohe Mail mit Anhang) ==');
try {
  const raw = ['From: Max Muster <max@muster-bau.de>', 'To: info@kernbohr-expert.de', 'Subject: =?UTF-8?B?QW5mcmFnZSBLZXJuYm9ocnVuZw==?=', 'Message-ID: <raw1@muster-bau.de>', 'MIME-Version: 1.0', 'Content-Type: multipart/mixed; boundary="b1"', '', '--b1', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: quoted-printable', '', 'Bitte Angebot f=C3=BCr 2 Bohrungen =C3=98 250, Tel. 0351 1234567', '--b1', 'Content-Type: application/pdf; name="Plan.pdf"', 'Content-Disposition: attachment; filename="Plan.pdf"', 'Content-Transfer-Encoding: base64', '', 'JVBERi0xLjQK', '--b1--', ''].join('\r\n');
  const sent = []; let forwarded = null;
  globalThis.fetch = async (url, init) => { if (String(url).includes('telegram')) { sent.push(JSON.parse(init.body)); return new Response('{}'); } return answer(cls()); };
  await worker.email({ raw: new Response(raw).body, from: 'max@muster-bau.de', headers: new Headers(), forward: async (to) => { forwarded = to; } }, { ...baseEnv, FORWARD_TO: 'info@kernbohr-expert.de' });
  ok(sent.length === 2 && /Plan\.pdf/.test(sent[0].text) && /Anfrage Kernbohrung/.test(sent[0].text), 'MIME wird gelesen: Betreff (Base64) und Anhang erkannt');
  ok(forwarded === 'info@kernbohr-expert.de', 'Kopie wird an das Postfach weitergeleitet');
} catch (e) { ok(false, 'Email-Handler: ' + e.message + ' (cd worker && npm install?)'); }

console.log(fails ? `\n${fails} Fehler` : '\nAlle Tests bestanden.');
process.exit(fails ? 1 : 0);
