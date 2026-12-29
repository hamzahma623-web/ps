import { config as c } from '../config.mjs';
import { arcs, link, btn, ico, header, footer, field, formEnd } from '../parts.mjs';

/* ---------- Bausteine der Produktoberflächen ---------- */
const bars = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const voice = `<span class="voice" aria-hidden="true">${bars(16, i => `<i style="--h:${(.25 + .75 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * .6))).toFixed(2)};--d:-${(i * 37 % 110) / 100}s"></i>`)}</span>`;
const pairs = list => `<dl>${list.map(([k, v]) => `<div class="pair"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/* ---------- Leistungen ---------- */
const services = [
  { id: 'voice-automation', name: 'Voice Automation',
    text: 'Ein KI-Telefonassistent nimmt Anrufe an, auch wenn niemand frei ist. Sie verpassen weniger Anrufe, Ihr Team bleibt bei der Arbeit.',
    list: ['Eingehende Anrufe annehmen', 'Kundenfragen beantworten', 'Termine vereinbaren', 'Bestellungen aufnehmen', 'Interessenten qualifizieren', 'Zulässige automatisierte Rückrufe', 'Weiterleitung an Mitarbeiter', 'Gesprächs­zusammen­fassungen'],
    cls: 'night',
    pic: `<figure role="img" aria-label="Tonspur eines Gesprächs mit drei erkannten Stellen: Anliegen, Rückfrage und vereinbarter Termin."><div class="track" aria-hidden="true">
      <div class="bars">${bars(92, i => { const t = i / 92, own = t > .26 && t < .64; const h = Math.max(.05, Math.abs(Math.sin(i * .82) * Math.cos(i * .31)) * (.35 + .65 * Math.abs(Math.sin(t * 9.4)))); return `<i${own ? ' class="a"' : ''} style="--h:${h.toFixed(2)}"></i>`; })}</div>
      <ol class="marks"><li><small>0:04</small>Heizung ausgefallen</li><li><small>0:11</small>Adresse und Gerät geklärt</li><li><small>0:32</small>Techniker kommt heute</li></ol></div></figure>` },
  { id: 'chat-automation', name: 'Chat Automation',
    text: 'Fragen auf Website, WhatsApp und Instagram werden zügig beantwortet, ohne dass Ihr Team täglich dieselben Texte schreibt.',
    list: ['Chatbots für Ihre Website', 'WhatsApp-Automatisierung', 'Instagram-DM-Automatisierung', 'Häufige Fragen beantworten', 'Kundenanfragen erfassen', 'Interessenten qualifizieren', 'Termine vereinbaren'],
    pic: `<figure role="img" aria-label="Chatverlauf auf einem Smartphone: Eine Frage zur Fahrradreparatur endet mit einem Werkstatttermin."><div class="phone" aria-hidden="true"><div class="screen"><header><b>Fahrradwerkstatt</b><small>KI-Assistent</small></header>
      <p class="bub me">Repariert ihr auch E-Bikes?</p><p class="bub">Ja, alle gängigen Modelle. Was ist denn los?</p><p class="bub me">Die Bremse schleift</p><p class="bub">Das sehen wir uns an. Passt Montag um 9 Uhr?</p><p class="bub me">Perfekt</p></div></div></figure>` },
  { id: 'revenue-automation', name: 'Revenue Automation',
    text: 'Aus eingehenden Anfragen werden vorbereitete Beratungstermine. Ihr Vertrieb spricht zuerst mit den passenden Interessenten.',
    list: ['Anfragen automatisch verarbeiten', 'Interessenten qualifizieren', 'Beratungstermine buchen', 'An Termine erinnern', 'Anfragen im Team verteilen', 'Zulässige Nachverfolgung', 'Vertriebssysteme anbinden', 'Individuelle Auswertungen'],
    pic: `<figure role="img" aria-label="Liste eingegangener Anfragen. Eine Anfrage zu einer Photovoltaikanlage ist qualifiziert und hat bereits einen Termin."><ul class="ui leads" aria-hidden="true">
      <li><div><b>Badsanierung</b><small>Unterlagen angefordert</small></div><span class="chip grey">Rückfrage läuft</span></li>
      <li class="pick"><div><b>Photovoltaik, Einfamilienhaus</b><small>Eigentümer, Dach geeignet, Start im Frühjahr</small></div><span class="chip">Termin Do, 14 Uhr</span></li>
      <li><div><b>Fenster, Altbau</b><small>Erinnerung verschickt</small></div><span class="chip grey">Termin morgen</span></li>
      <li><div><b>Wartungsvertrag</b><small>An den Kundendienst übergeben</small></div><span class="chip grey">Zugeteilt</span></li></ul></figure>` },
  { id: 'custom-automation', name: 'Custom Automation',
    text: 'Wo es kein fertiges Produkt gibt, entwickeln wir die passende Lösung: Schnittstellen, Dashboards, interne Assistenten oder eigene Software.',
    list: ['Geschäftsprozesse automatisieren', 'CRM- und ERP-Integrationen', 'Kassensystemintegrationen', 'Individuelle Dashboards', 'Interne KI-Assistenten', 'API-Integrationen', 'Individuelle Softwareentwicklung', 'Wiederkehrende Aufgaben abnehmen'],
    pic: `<figure data-run role="img" aria-label="Interner Assistent beantwortet die Frage, welche Aufträge auf Material warten, mit Daten aus Warenwirtschaft und Kalender."><div class="ui ask" aria-hidden="true"><div class="q">Welche Aufträge warten auf Material?<span class="caret"></span></div>
      <div class="a">Zwei Aufträge. Für den ersten ist die Montage schon geplant.<table><tr><td><b>Dachfenster, Halle 2</b></td><td>Lieferung Mittwoch</td></tr><tr><td><b>Steuerung, Lüftung</b></td><td>Lieferung offen</td></tr></table><small style="padding:10px 0 14px">Quellen: Warenwirtschaft, Kalender</small></div></div></figure>` },
];

/* ---------- Zusammenspiel ---------- */
const routes = {
  telefon: [['14:02:10', 'Telefon', 'Anruf angenommen'], ['14:02:48', 'Voice Automation', 'Anliegen erkannt: Heizungswartung'], ['14:03:21', 'Kalender', 'Termin am Donnerstag, 9 Uhr eingetragen'], ['14:03:22', 'CRM-System', 'Gesprächsnotiz beim Kunden abgelegt']],
  website: [['09:41:05', 'Website', 'Neue Nachricht im Chat'], ['09:41:07', 'Chat Automation', 'Fragen zum Angebot beantwortet'], ['09:43:30', 'Revenue Automation', 'Interessent qualifiziert und zugeteilt'], ['09:43:31', 'Dashboard', 'Anfrage in der Auswertung sichtbar']],
  whatsapp: [['18:26:14', 'WhatsApp', 'Bestellung eingegangen'], ['18:26:16', 'Chat Automation', 'Abholzeit mit dem Gast geklärt'], ['18:27:02', 'Custom Automation', 'Bestellung in das passende Format übersetzt'], ['18:27:03', 'Kassensystem', 'Bon für die Küche angelegt']],
  instagram: [['21:15:40', 'Instagram', 'Direktnachricht außerhalb der Öffnungszeit'], ['21:15:42', 'Chat Automation', 'Frage beantwortet, Kontaktdaten erfasst'], ['21:17:08', 'Revenue Automation', 'Rückruf für den nächsten Morgen vorbereitet'], ['21:17:09', 'Interner Prozess', 'Aufgabe an das Team übergeben']],
};
const channels = [['telefon', 'Telefon'], ['website', 'Website'], ['whatsapp', 'WhatsApp'], ['instagram', 'Instagram']];

/* ---------- Branchen: Text und das passende Ergebnis ---------- */
const trades = [
  ['Handwerk und Sanierung',
    'Anfragen treffen ein, während alle auf der Baustelle sind. Zurückgerufen wird abends oder erst Tage später.',
    'Das System bearbeitet die Anfrage, fragt nach Gebäude und Vorhaben und schlägt einen Beratungstermin vor.',
    'Ihr Team fährt zu vorbereiteten Terminen und kennt das Vorhaben schon vorher.',
    'Für Fensterbauer, Photovoltaikunternehmen, Wärmepumpenanbieter, Sanierungsunternehmen sowie Heizungs- und Klimatechnik.',
    `<div class="ui sheet"><h4>Beratung Wärmepumpe</h4>${pairs([['Gebäude', 'Einfamilienhaus, 1984'], ['Heizung heute', 'Gas, 21 Jahre alt'], ['Wohnfläche', '140 m²'], ['Zeitrahmen', 'Vor dem nächsten Winter'], ['Termin', '<b>Mittwoch, 16:00 Uhr</b>']])}</div>`],
  ['Gastronomie',
    'Zur Stoßzeit klingelt das Telefon, während Küche und Service ausgelastet sind.',
    'Ein KI-Telefonassistent nimmt Bestellungen und Reservierungen auf und beantwortet Fragen der Gäste.',
    'Der Service bleibt beim Gast. Über eine individuelle Anbindung kann die Bestellung direkt an das Kassensystem gehen.', '',
    `<div class="ui bon"><b>Abholung 19:15</b><br>Telefon, 18:42 Uhr<p>2 × Margherita<br>&nbsp;&nbsp;&nbsp;&nbsp;1 × ohne Basilikum<br>1 × Insalata mista<br>1 × Tiramisu</p><p>Name: Keller<br>Bestellung bestätigt</p></div>`],
  ['Gesundheitswesen',
    'Morgens ist die Leitung belegt. Am Empfang warten Patienten, während das Telefon weiter klingelt.',
    'Das System nimmt organisatorische Anliegen entgegen, etwa Terminwünsche, Absagen oder Fragen zu Sprechzeiten.',
    'Ihr Praxisteam ist besser erreichbar und arbeitet Anliegen gesammelt ab.',
    'Die Systeme übernehmen organisatorische Aufgaben. Medizinische Beratung leisten sie nicht.',
    `<div class="ui sheet todo"><h4>Anliegen von heute Morgen</h4><ul><li><b>Terminwunsch Vorsorge</b><small>Bevorzugt nachmittags, Rückruf erbeten</small></li><li><b>Absage für 11:20 Uhr</b><small>Termin ist wieder frei</small></li><li><b>Frage zu den Sprechzeiten</b><small>Beantwortet</small></li><li><b>Neue Telefonnummer</b><small>Zur Übernahme vorgemerkt</small></li></ul></div>`],
  ['Fitness und Wellness',
    'Interessenten schreiben am Abend und erwarten keine Antwort am nächsten Nachmittag.',
    'Das System beantwortet Kundenanfragen und vereinbart Probetrainings oder Behandlungstermine.',
    'Ihr Team kümmert sich um die Menschen vor Ort und findet neue Termine bereits im Kalender.', '',
    `<div class="ui sheet"><h4>Probetraining</h4><div class="week">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => `<span${d === 'Do' ? ' class="on"' : ''}>${d}</span>`).join('')}</div><ul class="slots"><li>17:00<span>belegt</span></li><li class="on">18:00<span>Lena, erstes Training</span></li><li>19:00<span>frei</span></li><li>20:00<span>frei</span></li></ul></div>`],
  ['Immobilien',
    'Auf ein Inserat folgen viele Anfragen mit denselben Fragen. Ernsthafte Interessenten sind schwer zu erkennen.',
    'Das System beantwortet Objektanfragen, erfasst Suchkriterien und koordiniert Besichtigungstermine.',
    'Sie sprechen mit vorqualifizierten Interessenten und behalten den Überblick über jedes Objekt.', '',
    `<div class="ui sheet"><h4>Drei Zimmer mit Balkon</h4><p style="color:var(--mute);margin-bottom:14px">Besichtigung am Freitag</p><ul class="slots"><li class="on">15:00<span>Paar, Einzug ab März</span></li><li class="on">15:30<span>Familie, sucht seit Mai</span></li><li>16:00<span>frei</span></li></ul><small style="padding-bottom:12px">Weitere Anfragen haben Unterlagen erhalten</small></div>`],
  ['Dienstleistungsunternehmen',
    'Aufträge, Termine und Kundendaten liegen in verschiedenen Programmen und werden von Hand übertragen.',
    'Wir verbinden Kundenservice und Terminverwaltung, automatisieren interne Schritte und entwickeln fehlende Software.',
    'Informationen sind dort, wo sie gebraucht werden, und Routinearbeit kostet weniger Zeit.', '',
    `<div class="ui sheet"><h4>Neue Rechnungsadresse</h4><div class="diff"><s>Gartenstraße 4</s><b>Am Lindenplatz 12</b></div>${pairs([['CRM', 'Übernommen'], ['Buchhaltung', 'Übernommen'], ['Einsatz­planung', 'Übernommen']])}</div>`],
];

const steps = [
  ['Analyse', 'Wir sehen uns Ihre bestehenden Abläufe an und finden heraus, wo sich Automatisierung wirklich lohnt.'],
  ['Konzeption', 'Wir entwerfen eine Lösung, die auf die Anforderungen Ihres Unternehmens abgestimmt ist.'],
  ['Entwicklung und Integration', 'Wir entwickeln das System und binden es nach Möglichkeit in Ihre Prozesse und Software ein.'],
  ['Betreuung und Optimierung', 'Wir begleiten den Betrieb und optimieren das System im vereinbarten Leistungsumfang.'],
];

export default {
  file: 'index.html',
  title: 'Prime Solutions | KI-Automatisierung für Unternehmen im Rhein-Main-Gebiet',
  description: 'Prime Solutions entwickelt individuelle KI-Lösungen und Automatisierungssysteme: KI-Telefonassistent, Chat-, Vertriebs- und Geschäftsprozessautomatisierung.',
  schema: true,
  body: `${header('index.html')}
<main id="inhalt">
<section class="hero"><div class="wrap">
  <div><h1><span>Ihr Unternehmen.</span> <span>Nur effizienter.</span></h1>
    <p class="lead">Wir entwickeln intelligente Automatisierungssysteme, die Ihre Geschäftsprozesse vereinfachen, Ihre Mitarbeiter entlasten und neue Wachstumsmöglichkeiten schaffen.</p>
    <div class="btns">${btn('#loesungen', 'Lösungen entdecken')}${btn('partner.html', 'Partner werden', 'ghost')}</div></div>
  <div><div class="call" id="call" data-run role="img" aria-label="Beispiel: Ein KI-Assistent nimmt einen Anruf an, klärt das Vorhaben und trägt einen Beratungstermin ein.">
    <div class="ui" aria-hidden="true"><div class="ui-top">${voice}<b>Anruf</b><span class="time">0:31</span></div>
      <ol class="script"><li class="bot"><small>KI-Assistent</small><p>Guten Tag, Sie sprechen mit dem KI-Assistenten. Worum geht es?</p></li><li><small>Anruferin</small><p>Wir möchten acht Fenster austauschen lassen.</p></li><li class="bot"><small>KI-Assistent</small><p>Gern. Passt Ihnen ein Beratungstermin am Dienstag um 10:30 Uhr?</p></li><li><small>Anruferin</small><p>Ja, das passt gut.</p></li></ol></div>
    <div class="ui entry" aria-hidden="true"><div class="day"><span>Di</span><b>10:30</b></div><div><b>Beratung Fenstertausch</b><small>Im Kalender eingetragen</small></div></div></div>
    <p class="note sample">Beispielhafter Ablauf</p></div>
</div></section>

<section class="stand"><div class="wrap">
  <h2 class="rise">Wir verkaufen nicht einfach künstliche Intelligenz. <span>Wir lösen konkrete unternehmerische Probleme mithilfe intelligenter Technologie.</span></h2>
  <div class="cases">${[
    ['#voice-automation', 'Das Telefon klingelt, und niemand ist frei.', 'Voice Automation'],
    ['#chat-automation', 'Jeden Tag kommen dieselben Fragen.', 'Chat Automation'],
    ['#revenue-automation', 'Anfragen bleiben liegen, bis das Interesse weg ist.', 'Revenue Automation'],
    ['#custom-automation', 'Daten werden von Hand übertragen.', 'Custom Automation'],
  ].map(([h, t, s]) => `<div><p>${t}</p>${link(h, s)}</div>`).join('')}</div>
</div></section>

<section class="band soft" id="loesungen"><div class="wrap">
  <div class="head rise"><h2>Vier Bereiche, die zusammenarbeiten</h2><p class="lead">Sie beginnen dort, wo der Aufwand am größten ist, und erweitern, wenn es sinnvoll wird.</p></div>
  <div class="bento" data-run>${services.map(s => `<article class="tile ${s.cls || ''}" id="${s.id}"><div class="txt"><h3>${s.name}</h3><p>${s.text}</p></div>${s.pic}</article>`).join('')}</div>
  <div class="index">${services.map(s => `<div><h4>${s.name}</h4><ul>${s.list.map(x => `<li>${x}</li>`).join('')}</ul>${link('#kontakt', 'Projekt besprechen', `data-interest="${s.name}" aria-label="Projekt zu ${s.name} besprechen"`)}</div>`).join('')}</div>
  <p class="note">Mögliche Leistungen, die wir individuell umsetzen. Umfang und Machbarkeit klären wir gemeinsam in der Analyse. Die Oberflächen sind beispielhafte Darstellungen.</p>
</div></section>

<section class="motto" aria-label="Unser Prinzip"><div class="wrap"><p class="rise">Einzeln einsetzbar. Nahtlos kombinierbar. Individuell auf Ihr Unternehmen abgestimmt.</p></div></section>

<section class="band night play-band"><div class="wrap play">
  <div><h2>Eine Anfrage, viele Systeme, ein durchgehender Ablauf</h2>
    <p class="lead">Wir verbinden Ihre Eingangskanäle mit den Systemen, die Sie bereits nutzen: Kalender, CRM-Systeme, Dashboards, Kassensysteme und interne Geschäftsprozesse.</p>
    <p class="note">Beispielhafte Systemarchitektur. Ob sich ein bestimmtes Drittsystem anbinden lässt, hängt von dessen Schnittstellen ab und wird vorab geprüft.</p></div>
  <div><div class="tabs" role="tablist" aria-label="Eingangskanal wählen">${channels.map(([id, t], i) => `<button type="button" role="tab" id="t-${id}" data-id="${id}" aria-controls="log" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${t}</button>`).join('')}</div>
    <div class="log" id="log" role="tabpanel" aria-labelledby="t-telefon"><ol>${routes.telefon.map(([t, w, b], i) => `<li style="--i:${i}"><time>${t}</time><div><span>${w}</span><b>${b}</b></div></li>`).join('')}</ol></div></div>
  <script type="application/json" id="routes">${JSON.stringify(routes)}</script>
</div></section>

<section class="band" id="branchen"><div class="wrap">
  <div class="head rise"><h2>Was am Ende bei Ihrem Team ankommt</h2><p class="lead">Sechs Beispiele aus dem Arbeitsalltag verschiedener Branchen. Jedes zeigt das Ergebnis, mit dem Ihre Mitarbeiter weiterarbeiten.</p></div>
  <div class="trades">${trades.map(([n, a, b, d, x, pic], i) => `<details class="trade" name="branche"${i ? '' : ' open'}><summary><h3>${n}</h3></summary><div class="body"><p>${a}</p><p><strong>Mögliche Lösung:</strong> ${b}</p><p><strong>Nutzen:</strong> ${d}</p>${x ? `<p class="small">${x}</p>` : ''}</div><div class="stagebox" aria-hidden="true">${pic}</div></details>`).join('')}</div>
  <div class="after"><p>Die Branchen sind Beispiele und keine Einschränkung. Entscheidend ist der Prozess, den Sie verbessern möchten.</p>${btn('#kontakt', 'Individuelles Angebot anfragen')}</div>
</div></section>

<section class="band night ally" id="partnerschaften">${arcs()}<div class="wrap">
  <div class="trio"><h2><span>Ihr Netzwerk.</span> <span>Unsere Technologie.</span> <span>Gemeinsames Wachstum.</span></h2>
    <ul><li>Sie kennen Ihre Kunden und ihren Alltag.</li><li>Mehrwert für bestehende Kunden</li><li>Breiteres eigenes Leistungsangebot</li></ul>
    <ul><li>Wir entwickeln und betreuen die Lösung.</li><li>Keine eigene KI-Entwicklung nötig</li><li>Einrichtung und Wartung durch unser Team</li></ul>
    <ul><li>Sie profitieren zu vereinbarten Konditionen.</li><li>Wiederkehrende Provisionen je nach Modell</li><li>Vermittlungsmodell ohne allgemeine Partnergebühr</li></ul></div>
  <div class="foot-row"><p class="lead">Erweitern Sie Ihr Leistungsangebot um intelligente Automatisierungslösungen und schaffen Sie zusätzlichen Mehrwert für Ihre Kunden, während wir die technische Umsetzung übernehmen.</p>
    <div class="btns">${btn('partner.html', 'Partnerschaften ansehen')}${btn('partner.html#anfrage', 'Partnerschaft anfragen', 'ghost')}</div></div>
  <p class="note">Für Marketingagenturen, Leadgenerierung, Kassensystem- und Softwareanbieter, IT-Dienstleister, Unternehmensberatungen und weitere Unternehmen mit eigenen B2B-Kunden.</p>
</div></section>

<section class="band" id="referenzen"><div class="wrap case">
  <figure class="rise"><div class="browser"><div aria-hidden="true">dpf-cleantech.de</div><img src="{{referenz-dpf-cleantech.jpg}}" width="1192" height="908" loading="lazy" alt="Website von DPF-Cleantech mit geöffnetem Chatfenster. Der Chatbot begrüßt den Besucher und fragt, ob es um DPF-Reinigung, Turbolader oder Injektoren geht."></div><figcaption class="note">Der Chatbot im Einsatz, Aufnahme vom Dezember 2026</figcaption></figure>
  <div><h2>Ein KI-Chatbot für DPF-Cleantech</h2>
    <dl><div><dt>Unternehmen</dt><dd>Reinigung von Rußpartikelfiltern sowie Leistungen rund um Turbolader und Injektoren</dd></div>
    <div><dt>Herausforderung</dt><dd>Besucher haben vor einer Anfrage häufig ähnliche Fragen zu den Leistungen.</dd></div>
    <div><dt>Lösung</dt><dd>Ein individuell entwickelter Chatbot beantwortet häufige Kundenfragen direkt auf der Website und unterstützt Interessenten bei ihrer Anfrage.</dd></div></dl>
    ${link('https://dpf-cleantech.de/', 'Website öffnen', 'rel="noopener" target="_blank" aria-label="Website von DPF-Cleantech öffnen"')}</div>
</div></section>

<section class="band night demo" id="demo"><div class="wrap">
  <h2>Erleben Sie unsere Technologie selbst.</h2>
  <p class="lead">Rufen Sie unseren KI-Telefonassistenten an und erleben Sie, wie natürliche, automatisierte Kundenkommunikation funktionieren kann.</p>
  <a class="number" href="${c.demoPhoneHref}">${c.demoPhone}</a>
  <svg class="tone" data-run viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true"><path/><path/></svg>
  ${btn(c.demoPhoneHref, 'KI-Assistenten live testen')}
  <p class="note">Sie sprechen mit einem KI-Assistenten, nicht mit einem Menschen. Bitte nennen Sie im Testgespräch keine vertraulichen Daten. Es gelten die Tarife Ihres Anbieters.</p>
</div></section>

<section class="band" id="ablauf"><div class="wrap side">
  <div><h2>In vier Schritten zum laufenden System</h2>${btn('#kontakt', 'Projekt besprechen')}</div>
  <ol class="rows">${steps.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>

<section class="band about" id="ueber-uns" style="padding-top:0"><div class="wrap side">
  <h2>Drei Gründer aus dem <span style="white-space:nowrap">Rhein-Main-Gebiet</span></h2>
  <div><p class="lead">Prime Solutions ist ein Technologieunternehmen, das von drei Gründern aufgebaut wird. Unser Fokus liegt auf praxisorientierten KI- und Automatisierungslösungen für Unternehmen.</p>
    <p class="lead">Wir verbinden technisches Verständnis mit dem Anspruch, tatsächliche unternehmerische Probleme zu lösen. Sie sprechen direkt mit den Menschen, die Ihr System entwickeln.</p>
    <ul class="names">${['Hüseyin Ardic', 'Jim Kaan Yilmaz', 'Hamza Ahmad'].map(n => `<li>${n}<span>Gründer</span></li>`).join('')}</ul></div>
</div></section>

<section class="band soft" id="kontakt"><div class="wrap contact">
  <div><h2>Welchen Ablauf möchten Sie verbessern?</h2>
    <p class="lead">Beschreiben Sie uns kurz Ihre Situation. Wir sehen sie uns an und besprechen mit Ihnen, welche Lösung sinnvoll ist.</p>
    <dl class="reach"><div><dt>Telefon</dt><dd><a href="${c.phoneHref}">${c.phone}</a></dd></div>
    ${c.emailConfirmed ? `<div><dt>E-Mail</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></div>` : ''}
    <div><dt>Sie möchten mit uns kooperieren?</dt><dd><a href="partner.html#anfrage">Zum Partnerformular</a></dd></div></dl></div>
  <form data-form="kontakt" novalidate aria-label="Projektanfrage">
    ${field({ id: 'k-name', name: 'name', label: 'Name', auto: 'name', empty: 'Bitte geben Sie Ihren Namen an.' })}
    ${field({ id: 'k-firma', name: 'unternehmen', label: 'Unternehmen', auto: 'organization', empty: 'Bitte geben Sie Ihr Unternehmen an.' })}
    ${field({ id: 'k-mail', name: 'email', label: 'E-Mail-Adresse', type: 'email', auto: 'email', empty: 'Bitte geben Sie Ihre E-Mail-Adresse an.' })}
    ${field({ id: 'k-tel', name: 'telefon', label: 'Telefonnummer', type: 'tel', auto: 'tel', optional: true, max: 40 })}
    ${field({ id: 'k-bereich', name: 'bereich', label: 'Interessierter Leistungsbereich', wide: true, options: [...services.map(s => s.name), 'Mehrere Bereiche', 'Noch offen'], empty: 'Bitte wählen Sie einen Bereich. „Noch offen“ ist auch in Ordnung.' })}
    ${field({ id: 'k-text', name: 'nachricht', label: 'Ihr Projekt oder Ihre Herausforderung', type: 'textarea', wide: true, empty: 'Bitte beschreiben Sie kurz, worum es geht.' })}
    ${formEnd('Kontakt aufnehmen')}
  </form>
</div></section>
</main>
${footer('index.html')}`,
};
