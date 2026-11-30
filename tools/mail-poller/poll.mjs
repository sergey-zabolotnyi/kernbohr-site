// IMAP-Poller für info@kernbohr-expert.de: liest neue Mails (nur lesen, nichts wird verändert oder gelöscht)
// und schickt sie an den Worker (/mail-in), der sie per KI sortiert und an Telegram meldet.
// Start einmalig:  cd tools/mail-poller && npm install
// Dauerbetrieb:    cron jede Minute:  * * * * * cd /pfad/tools/mail-poller && node --env-file=.env poll.mjs >> poll.log 2>&1   (Node 20.6 oder neuer)
// Konfiguration nur über Umgebungsvariablen (siehe .env.example), keine Zugangsdaten im Code.
import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const need = (k) => { const v = process.env[k]; if (!v) { console.error(`${k} fehlt`); process.exit(2); } return v; };
const HOST = need('IMAP_HOST'), USER = need('IMAP_USER'), PASS = need('IMAP_PASS'), HOOK = need('WEBHOOK_URL'), SECRET = need('MAIL_WEBHOOK_SECRET');
const STATE = process.env.STATE_FILE || new URL('./state.json', import.meta.url).pathname;
const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};

const client = new ImapFlow({ host: HOST, port: +(process.env.IMAP_PORT || 993), secure: process.env.IMAP_SECURE !== 'false', auth: { user: USER, pass: PASS }, logger: false });
let failed = false;
try {
  await client.connect();
  const lock = await client.getMailboxLock('INBOX');
  try {
    const { uidValidity, uidNext } = client.mailbox;
    // Erster Lauf (oder neues Postfach): nur den aktuellen Stand merken, alte Mails nicht nachträglich melden.
    if (!state.uidNext || String(state.uidValidity) !== String(uidValidity)) {
      writeFileSync(STATE, JSON.stringify({ uidValidity: String(uidValidity), uidNext }));
      console.log(`Start: ab UID ${uidNext} werden neue Mails gemeldet`);
    } else if (uidNext > state.uidNext) {
      let next = state.uidNext;
      for await (const msg of client.fetch(`${state.uidNext}:*`, { uid: true, source: true }, { uid: true })) {
        if (msg.uid < state.uidNext) continue;
        const p = await simpleParser(msg.source);
        const res = await fetch(HOOK, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SECRET}` }, signal: AbortSignal.timeout(30000),
          body: JSON.stringify({ messageId: p.messageId || `uid-${msg.uid}`, date: p.date, from: { name: p.from?.value?.[0]?.name || '', address: p.from?.value?.[0]?.address || 'unbekannt@invalid' }, subject: p.subject || '', text: p.text || '', attachments: (p.attachments || []).map((a) => ({ filename: a.filename || 'Anhang' })) }),
        });
        if (!res.ok) { console.error(`UID ${msg.uid}: Worker ${res.status}, nächster Lauf versucht es erneut`); failed = true; break; }
        next = msg.uid + 1;
        console.log(`UID ${msg.uid} gemeldet`);
      }
      writeFileSync(STATE, JSON.stringify({ uidValidity: String(uidValidity), uidNext: next }));
    }
  } finally { lock.release(); }
  await client.logout();
} catch (e) { console.error('Fehler: ' + e.message); failed = true; }
process.exit(failed ? 1 : 0);
