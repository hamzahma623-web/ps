/* Rechtstexte: Bestand der bisherigen Website, ergänzt um Entwürfe für neue
   Funktionen. check(...) erzeugt die gelben Prüfhinweise (siehe config.mjs). */
import { config as c } from '../config.mjs';
import { btn, header, footer, check, legalMail } from '../parts.mjs';

const mail = `<a href="mailto:${legalMail}">${legalMail}</a>`;
const page = (file, title, description, html) => ({
  file, title: `${title} | Prime Solutions`, description, noindex: true,
  body: `${header(file)}\n<main id="inhalt"><div class="wrap"><div class="legal"><h1>${title}</h1>${html}</div></div></main>\n${footer(file)}`,
});
const mailCheck = c.emailConfirmed ? '' : check(`Hier steht noch die bisherige Adresse. Sobald ${c.email} nachweislich funktioniert, in src/config.mjs <strong>emailConfirmed</strong> auf true setzen. Die Adresse wechselt dann auf allen Seiten.`);

export default [
  page('impressum.html', 'Impressum', 'Impressum der Prime Solutions GbR.', `
<h2>Angaben gemäß § 5 DDG</h2>
<p>Prime Solutions GbR<br>Nordendstraße 61<br>63225 Langen<br>Deutschland</p>
${check('Die bisherige Seite nannte § 5 TMG. Das TMG wurde im Mai 2024 durch das DDG abgelöst, die Überschrift ist deshalb angepasst.')}
<h2>Vertreten durch die Gesellschafter</h2>
<p>Syed Hamza Ahmad, Jim Kaan Yilmaz, Hüseyin Ardic</p>
<h2>Kontakt</h2>
<p>Telefon: <a href="${c.phoneHref}">${c.phone}</a><br>E-Mail: ${mail}</p>
${mailCheck}
<h2>Umsatzsteuer-ID</h2>
<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br>DE461336483</p>`),

  page('datenschutz.html', 'Datenschutzerklärung', 'Datenschutzerklärung der Prime Solutions GbR.', `
${check('Der Text stammt von der bisherigen Website (Stand August 2026). Neue oder widersprüchliche Stellen sind gelb markiert. Er ersetzt keine rechtliche Prüfung.')}
<h2>1. Datenschutz auf einen Blick</h2>
<h3>Allgemeine Hinweise</h3>
<p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>
<h3>Verantwortlicher</h3>
<p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber:</p>
<p>Prime Solutions GbR<br>Nordendstraße 61<br>63225 Langen<br>Deutschland<br>E-Mail: ${mail}</p>
${mailCheck}
<h2>2. Hosting</h2>
<p>Wir hosten die Inhalte unserer Website bei folgendem Anbieter:</p>
<p><strong>Vercel Inc.</strong>, 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Personenbezogene Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters verarbeitet. Hierbei kann es sich vor allem um IP-Adressen, Kontaktanfragen sowie Meta- und Kommunikationsdaten handeln.</p>
<p>Wir setzen Vercel ein, um unsere Website zuverlässig und schnell bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h3>Verarbeitung in den USA</h3>
<p>Unsere Dienstleister Vercel, Twilio und ElevenLabs können Daten auch in den USA verarbeiten. Vercel ist nach eigenen Angaben unter dem EU-U.S. Data Privacy Framework zertifiziert. Welche Garantien im Einzelnen gelten, teilen wir Ihnen auf Anfrage mit.</p>
<h2>3. Ihre Rechte, Rechtsgrundlagen und Speicherdauer</h2>
<h3>Ihre Rechte nach der DSGVO</h3>
<p>Im Rahmen der geltenden gesetzlichen Bestimmungen haben Sie jederzeit das Recht auf:</p>
<ul>
<li><strong>Auskunft</strong> über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
<li><strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)</li>
<li><strong>Löschung</strong> Ihrer Daten (Art. 17 DSGVO)</li>
<li><strong>Einschränkung</strong> der Verarbeitung (Art. 18 DSGVO)</li>
<li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
<li><strong>Widerruf</strong> einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
</ul>
<p>Außerdem steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu (Art. 77 DSGVO). Für uns zuständig ist der Hessische Beauftragte für Datenschutz und Informationsfreiheit. Bei Fragen zum Datenschutz erreichen Sie uns unter ${mail}.</p>
<h3>Widerspruchsrecht (Art. 21 DSGVO)</h3>
<p><strong>Verarbeiten wir Ihre Daten auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO, können Sie dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Verarbeiten wir Ihre Daten für Direktwerbung, können Sie dem jederzeit und ohne Angabe von Gründen widersprechen.</strong> Eine Nachricht an ${mail} genügt.</p>
<h3>Rechtsgrundlagen</h3>
<p>Soweit in dieser Erklärung nichts anderes genannt ist, verarbeiten wir personenbezogene Daten auf folgenden Grundlagen:</p>
<ul>
<li><strong>Vertrag und Vertragsanbahnung</strong> (Art. 6 Abs. 1 lit. b DSGVO), wenn Ihre Anfrage mit einem Vertrag oder dessen Vorbereitung zusammenhängt</li>
<li><strong>Berechtigtes Interesse</strong> (Art. 6 Abs. 1 lit. f DSGVO), etwa am sicheren Betrieb dieser Website und an der Beantwortung sonstiger Anfragen</li>
<li><strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO), sofern wir Sie darum gebeten haben</li>
<li><strong>Rechtliche Verpflichtung</strong> (Art. 6 Abs. 1 lit. c DSGVO), etwa bei gesetzlichen Aufbewahrungspflichten</li>
</ul>
<h3>Speicherdauer</h3>
<p>Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist. Anfragen löschen wir, wenn sie abschließend bearbeitet sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Widerrufen Sie eine Einwilligung oder widersprechen Sie berechtigt einer Verarbeitung, löschen wir die betreffenden Daten, sofern kein anderer gesetzlicher Grund für die Speicherung besteht.</p>
<h2>4. Datenerfassung auf dieser Website</h2>
<h3>Server-Log-Dateien</h3>
<p>Der Provider der Seiten erhebt und speichert automatisch Informationen in Server-Log-Dateien (Browsertyp, Betriebssystem, Referrer-URL, Uhrzeit der Serveranfrage). Diese Daten sind nicht bestimmten Personen zuordenbar und werden nicht mit anderen Datenquellen zusammengeführt.</p>
<h3>Kontaktaufnahme</h3>
<p>Wenn Sie uns per E-Mail oder Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben zwecks Bearbeitung der Anfrage bei uns gespeichert.</p>
<h3>Projekt- und Partnerschaftsanfragen</h3>
<p>Über unsere Formulare erheben wir Name, Unternehmen und E-Mail-Adresse sowie, je nach Formular und Ihren Angaben, Telefonnummer, Website, Art des Unternehmens, Leistungsbereich und Ihre Nachricht. Wir verwenden diese Daten, um Ihre Anfrage zu bearbeiten. Dafür können wir Workflows auf der Automatisierungsplattform n8n und eigene Webanwendungen einsetzen.</p>
<h3>Chatbot / KI-gestützte Anfragebearbeitung</h3>
<p>Wenn Sie unseren Chatbot nutzen, können die von Ihnen eingegebenen Daten – insbesondere Name, E-Mail-Adresse und Ihr Anliegen – zum Zweck der Bearbeitung Ihrer Anfrage verarbeitet und gespeichert werden. Sofern Sie ausdrücklich zustimmen, können diese Daten zur weiteren Bearbeitung an unser zuständiges Team weitergeleitet werden.</p>
${check('Der Chatbot folgt laut Team in Kürze. Text beim Einbau mit der tatsächlichen Funktion abgleichen.')}
<h3>KI-Telefonassistent (Live-Demo)</h3>
<p>Wenn Sie unsere Demo-Nummer anrufen, sprechen Sie mit einem KI-Assistenten. Die Telefonverbindung stellt <strong>Twilio</strong> bereit, das Gespräch führt ein Sprachassistent von <strong>ElevenLabs</strong>. Verarbeitet werden Ihre Rufnummer, sofern übermittelt, Zeitpunkt und Dauer des Anrufs sowie der Inhalt des Gesprächs, der dafür in Text umgewandelt wird.</p>
<p>Wir zeichnen die Gespräche nicht auf. Je nach Inhalt Ihrer Aussagen können einzelne Angaben aus dem Gespräch automatisiert an unsere angebundenen Systeme weitergegeben werden, damit Ihr Anliegen bearbeitet werden kann. Dazu gehören Workflows auf der Automatisierungsplattform n8n und eigene Webanwendungen.</p>`),

  page('datensicherheit.html', 'Datensicherheit', 'Hinweise zur Datensicherheit bei Prime Solutions.', `
<h2>1. SSL- bzw. TLS-Verschlüsselung</h2>
<p>Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers mit „https://“ beginnt.</p>
<h2>2. Datensicherheit bei Prime Solutions</h2>
<p>Wir setzen technische und organisatorische Sicherheitsmaßnahmen (TOM) ein, um Ihre durch uns verwalteten Daten gegen zufällige oder vorsätzliche Manipulationen, Verlust, Zerstörung oder gegen den Zugriff unberechtigter Personen zu schützen. Unsere Sicherheitsmaßnahmen werden entsprechend der technologischen Entwicklung fortlaufend verbessert.</p>
${check('Aussage aus dem Bestand. Bitte bestätigen, dass die Maßnahmen dokumentiert sind.')}
<h2>3. Kommunikation per E-Mail</h2>
<p>Bitte beachten Sie, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist hierbei nicht möglich. Für vertrauliche Informationen empfehlen wir den Postweg oder verschlüsselte Kommunikationsdienste.</p>`),

  page('404.html', 'Seite nicht gefunden', 'Diese Seite gibt es nicht.', `
<p>Die Adresse ist nicht vergeben oder wurde geändert.</p><div class="btns" style="margin-top:28px">${btn('/index.html', 'Zur Startseite')}</div>`),
];
