# kernbohr-expert.de (Astro, statisch)

## Erstmalig / nach Updates
```
npm.cmd install
npm.cmd run dev
```
Dann http://localhost:4321 öffnen. (Auf Mac/Linux: `npm` statt `npm.cmd`.)

## Fotos und Videos einbinden
1. Dateien in den Ordner `originals` kopieren (Namen siehe `media.config.mjs`).
2. `npm.cmd run media` ausführen. Bilder werden optimiert (WebP) und automatisch auf den passenden Seiten angezeigt.
3. Zuordnung/Beschreibungen ändern: `media.config.mjs` und `src/data/services.js` (Feld `media`).

## Daten ändern
- Firmendaten: `src/data/site.js`
- Leistungen und FAQ: `src/data/services.js`
- Ratgeber-Artikel: `src/data/articles.js`
- **Preise** (Preisliste 2026): `src/data/preisliste.js`. Eine Quelle für Rechner und /preise/ (Staffel, Anfahrt, Mindestpreis, Zuschläge).
- Preistexte/FAQ: `src/data/preise.js`
- Video-Vorschaubilder: `public/posters/<id>.jpg`
- Alles in `[ ]` muss der Inhaber bestätigen.

## Builds
- `npm.cmd run build`: **Staging** (noindex, robots.txt sperrt alles)
- `npm.cmd run build:prod`: **Live** (ohne noindex, mit Sitemap). Nur nach Freigabe!
- Ergebnis liegt in `dist/`.

## Livegang
Backup der alten Seite, Weiterleitungen (`public/.htaccess` für Apache oder `public/_redirects` für Cloudflare/Netlify), Impressum und Datenschutz juristisch prüfen.

## Prüfung vor Livegang
`npm.cmd run check` baut die Live-Version und prüft alle Seiten (Titel, Beschreibungen, canonical, JSON-LD, Links, Sitemap, robots.txt, llms.txt, Preise, Keywords). Muss mit "OK: keine Fehler" enden.
KI-Dateien: `/llms.txt`, `/llms-full.txt`, `/firmendaten.json` (werden aus den Datendateien erzeugt, Preise nur in `src/data/preisliste.js` ändern).

## Chat-Assistent (optional, Cloudflare Worker)

Код: `worker/` (Worker) и `src/components/Chat.astro` (виджет). Виджет показывается **только** если задана переменная `PUBLIC_CHAT_URL`.

1. `cd worker` → `npx wrangler login` (аккаунт Cloudflare; **переносить DNS домена не нужно**, Worker живёт на адресе `*.workers.dev`).
2. В `wrangler.toml` проверьте `PROVIDER_URL`/`MODEL` (Groq или xAI Grok) и `ALLOWED_ORIGINS` (добавьте адрес тестового домена).
3. `npx wrangler secret put API_KEY` → вставьте ключ API (в репозиторий ключ не попадает).
4. `npx wrangler deploy` → получите адрес вида `https://kernbohr-chat.<аккаунт>.workers.dev`.
5. В корне сайта создайте файл `.env` со строкой `PUBLIC_CHAT_URL=https://kernbohr-chat.<аккаунт>.workers.dev` и пересоберите сайт.
6. В Datenschutz автоматически появляется раздел «Chat-Assistent» (нужна юридическая проверка и договор с провайдером).

### Возможности Kerni (кратко)
Язык клиента (de/en/ro/ru/it) определяется по сообщению; форма заявки с фото (до 3, сжимаются в браузере, EXIF удаляется, уходят вложением в письме); карточка цены с PDF-Angebot (тот же расчёт и PDF, что в калькуляторе); кнопка WhatsApp со сводкой; подсказка о времени обратного звонка; голосовой ввод (браузер); приветствие и подсказки по странице.

### Заявки из чата по e-mail
Kerni сам ничего не отправляет: когда клиент просит предложение, он собирает имя, телефон, город и суть, а в чате появляется карточка. Только после галочки согласия и кнопки «Anfrage absenden» Worker (`POST /lead`) шлёт письмо Иону через Brevo (EU).
1. Регистрация на brevo.com (бесплатный тариф), в «Senders» добавить и подтвердить `info@kernbohr-expert.de`. Для лучшей доставки добавить в DNS домена записи SPF/DKIM, которые покажет Brevo.
2. «SMTP & API» → создать API-ключ.
3. `cd worker` → `npx wrangler secret put BREVO_API_KEY` → `npx wrangler deploy` (адреса `MAIL_TO`/`MAIL_FROM` в `wrangler.toml`).
4. Пересобрать сайт (если `PUBLIC_CHAT_URL` уже задан, больше ничего менять не надо). Datenschutz уже содержит абзац про отправку заявки (нужна юридическая проверка; перед запуском принять договор об обработке данных (AVV/DPA) в аккаунтах Brevo и Groq).

Цены бот не придумывает: он вызывает `berechne()` из `src/data/preisliste.js`. Лимит расходов задайте в кабинете провайдера API.

## Aufrufstatistik ohne Cookies (optional, Umami)
Nur aktiv in der Live-Version (`build:prod`) und nur, wenn in `.env` gesetzt:
```
PUBLIC_UMAMI_ID=<Website-ID aus Umami>
# optional, nur bei eigenem Server: PUBLIC_UMAMI_SRC=https://<dein-umami>/script.js
```
Gezählt werden: Anruf, WhatsApp, E-Mail (Klicks), Rechner genutzt, PDF-Angebot, Formular, Kerni-Anfrage. Der Datenschutz-Text wechselt automatisch (Abschnitt 4). Vor Aktivierung: Umami-Konto anlegen (Cloud oder selbst gehostet), Auftragsverarbeitung bzw. Standort prüfen, Datenschutztext juristisch gegenlesen.

## Neue Seiten (Nov 2026)
- `/kernbohrung-rechner/` (Rechner als eigene Seite) und `/kernbohrung-<mm>-mm/` für 68, 82, 100, 125, 150, 200 mm. Daten: `src/data/durchmesserSeiten.js`, Preise kommen aus `preisliste.js`.
- Längere Texte der Leistungsseiten: `src/data/serviceSections.js`. Fachangaben (Richtwerte) bitte von Ion gegenlesen lassen.
- Sitemap: `lastmod` = letzter Git-Commit der jeweiligen Datei (benötigt Git beim Build, sonst Build-Datum).


## E-Mail-Triage: info@ → KI → Telegram

Wichtige Mails (Anfragen, Bauunternehmen, laufende Aufträge, Rechnungen, Behörden) kommen sofort per Telegram, Spam wird aussortiert. Im Zweifel gilt eine Mail als wichtig («Проверить вручную»); fällt die KI aus, kommt die Mail trotzdem als «AI-анализ недоступен». Die Mails bleiben immer im Postfach, der Dienst liest nur mit.

**Telegram (einmalig).** Bot bei @BotFather anlegen, Ion drückt Start beim Bot, die Chat-ID erfährt man über @userinfobot. Mehrere Empfänger mit Komma: `6411260269,123456789`.
`cd worker && npm install` (einmalig, für postal-mime), dann `npx wrangler secret put TELEGRAM_BOT_TOKEN`, `npx wrangler secret put TELEGRAM_CHAT_ID`, `npx wrangler secret put MAIL_WEBHOOK_SECRET`, `npx wrangler deploy`.
Optional gegen doppelte Meldungen: `npx wrangler kv namespace create SEEN` und die id in `worker/wrangler.toml` eintragen.

**Weg A: IMAP-Poller (empfohlen, solange die E-Mails bei Hostia liegen und DNS dort bleibt).** `tools/mail-poller/`: `npm install`, `.env.example` nach `.env` kopieren und ausfüllen (IMAP-Daten von Hostia, WEBHOOK_URL = Worker-Adresse + `/mail-in`), Test `node --env-file=.env poll.mjs` (Node 20.6 oder neuer), dann Cron jede Minute: `* * * * * cd /pfad/tools/mail-poller && node --env-file=.env poll.mjs >> poll.log 2>&1`. Läuft auf einem Rechner, der immer an ist (kleiner VPS).
**Weg B: Cloudflare Email Routing (sofort, aber DNS-Wechsel).** Nur sinnvoll, wenn die MX-Einträge einer Domain bei Cloudflare liegen. Dann Routing-Regel «Send to a Worker» auf `kernbohr-chat` und `FORWARD_TO` setzen. Für info@kernbohr-expert.de selbst nicht ohne Weiteres empfohlen, weil die Mails dann nicht mehr bei Hostia ankommen.

Test: `npm run test:mail`.

## Nach dem Hochladen: IndexNow (Bing, ChatGPT-Suche, Copilot)
`npm run indexnow` meldet alle Seiten aus `dist/sitemap.xml` sofort an Bing & Co. Nur nach dem Hochladen starten (der Schlüssel `public/<key>.txt` muss online sein). Einzelne Seiten: `npm run indexnow -- /kernbohrung-110-mm/`. Höchstens einmal pro Upload, nicht in Schleife.
