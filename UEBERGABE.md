# Übergabe: Website-Relaunch Prime Solutions

Statische Website ohne Framework und ohne npm-Abhängigkeiten. Jede Seite in `public/` ist eine eigenständige HTML-Datei mit integriertem CSS und JavaScript und lässt sich per Doppelklick öffnen.

## Kurzanleitung: in sechs Schritten live

Nötig sind Zugang zum Vercel-Projekt sowie Webhook-Adresse und Passwort aus n8n. An DNS und E-Mail muss dafür nichts geändert werden.

1. **ZIP entpacken und ansehen.** `public/index.html` per Doppelklick öffnen. Mit installiertem Node.js zeigt `node src/serve.mjs` die Seite unter http://localhost:4173.
2. **n8n-Workflow.** `n8n/formular-anfragen.json` ist der fertige Workflow (Webhook, Text aufbereiten, E-Mail an info@prime-solutions.info). Er wird in n8n importiert und braucht dort zwei Zugangsdaten: „Header Auth“ mit dem Namen `X-Prime-Secret` und einem langen Zufallswert sowie „SMTP“ für das IONOS-Postfach (Host `smtp.ionos.de`, Port 465, SSL/TLS). Das richtet das Team ein. Benötigt werden danach nur die **Production URL** und der Zufallswert.
3. **In Vercel zwei Umgebungsvariablen setzen** (Settings, Environment Variables, für Preview und Production): `FORM_WEBHOOK_URL` ist die Production URL, `FORM_WEBHOOK_SECRET` der Zufallswert aus Schritt 2. Diese Werte nie in den Code schreiben.
4. **Formulare sind bereits eingeschaltet** (`formEndpoint` in `src/config.mjs`). Ohne Schritt 3 oder beim Öffnen per Doppelklick zeigen sie eine Fehlermeldung, das ist richtig so.
5. **Zuerst als Vorschau bereitstellen.** Den Ordner in einen neuen Branch des Repositorys legen oder im Ordner `npx vercel` ausführen (ohne `--prod`). Auf der Vorschau-Adresse beide Formulare absenden und prüfen, ob die E-Mails ankommen.
6. **Live schalten,** wenn die Liste „Vor dem Livegang“ unten erledigt ist: Branch übernehmen oder `npx vercel --prod`. Danach beide Formulare auf der echten Adresse noch einmal testen.

Zeigt ein Formular einen Fehler: 503 heißt, die Umgebungsvariable fehlt oder das Projekt wurde danach nicht neu bereitgestellt. 502 heißt, der Webhook ist nicht aktiv oder lehnt ab.

## Lokal ansehen und ändern

```
node build.mjs        erzeugt public/ aus src/
node src/serve.mjs    Vorschau unter http://localhost:4173
```

Nur in `src/` ändern, `public/` wird überschrieben.

| Datei | Inhalt |
| --- | --- |
| `src/config.mjs` | Kontaktdaten, Demo-Nummer, Formularadresse, Schalter |
| `src/pages/index.mjs` | Startseite, Texte stehen oben als Listen |
| `src/pages/partner.mjs` | Partnerseite |
| `src/pages/legal.mjs` | Impressum, Datenschutz, Datensicherheit, 404 |
| `src/parts.mjs` | Logo, Icons, Kopf- und Fußzeile, Formularfelder |
| `src/styles.css` | Designsystem, Farben und Abstände ganz oben in `:root` |
| `src/app.js` | Menü, Animationen, Formulare |
| `api/anfrage.js` | Formularempfang als Vercel-Funktion |
| `n8n/formular-anfragen.json` | Workflow zum Importieren in n8n |
| `vercel.json` | Build, saubere Adressen, Sicherheits-Header |

## Vor dem Livegang

1. **Formulare anschließen,** siehe Kurzanleitung Schritt 2 und 3, danach beide Formulare echt testen.
2. **Schutz vor Massenanfragen.** Die Funktion hat ein verstecktes Prüffeld, aber keine Begrenzung pro Absender. Empfehlung: Rate-Limit-Regel in der Vercel-Firewall für `/api/anfrage`.
3. **E-Mail-Adresse.** Erledigt: info@prime-solutions.info ist bestätigt und steht auf allen Seiten.
4. **Rechtstexte.** Vercel, Twilio, ElevenLabs, n8n und eigene Webanwendungen sind genannt. Laut Team erledigt: Vercel-Tarif Pro und die Speichereinstellungen in ElevenLabs. Offen: kurze rechtliche Prüfung. Werden die Formulare nicht über n8n oder eine eigene Webanwendung angeschlossen, den Dienst in `src/pages/legal.mjs` anpassen. Der Abschnitt „Chatbot“ bleibt bewusst stehen, weil ein Chatbot bald folgt.
5. **Schrift.** Erledigt: Hanken Grotesk (SIL Open Font License 1.1) liegt in `src/assets/hanken-grotesk.woff2` und wird beim Bauen in jede Seite eingebettet. Es gibt keine Anfrage an Google mehr.
6. **Demo-Nummer** +49 6103 7899962: laut Team erledigt.
7. **Freigabe von DPF-Cleantech** für den Screenshot: laut Team erledigt.

## Gestaltung

Es gibt keine Stockfotos. Alle Produktoberflächen (Anruf, Chat, Anfragenliste, Protokoll, Branchenbeispiele) sind HTML und CSS und lassen sich in `src/pages/` als Text ändern. Sie sind auf der Seite als beispielhaft gekennzeichnet. Einziges Bild ist der echte Screenshot der Referenz. Animationen laufen nur, solange sie sichtbar sind, und entfallen bei reduzierter Bewegung.

## Integration und Adressen

- `/partner` funktioniert auf Vercel durch `cleanUrls`. `impressum.html`, `datenschutz.html` und `datensicherheit.html` bleiben erreichbar und werden auf die Adresse ohne Endung geleitet.
- Alte Anker der Startseite: `#kontakt` und `#ablauf` gibt es weiterhin. `#leistungen`, `#projekt`, `#plattform`, `#pakete` und `#faq` entfallen, Besucher landen dann oben auf der Startseite.
- Bei Übernahme in ein bestehendes Projekt darf dessen `vercel.json` nicht ungeprüft überschrieben werden.
- Das Logo ist nach `src/assets/logo-original.jpg` als Vektor nachgezeichnet. Falls es eine originale Vektordatei gibt, die Pfade in `src/parts.mjs` ersetzen.
