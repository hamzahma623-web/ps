import { config as c } from '../config.mjs';
import { arcs, btn, header, footer, field, formEnd } from '../parts.mjs';

const kinds = [
  ['Marketingagenturen', 'Ihre Kampagnen erzeugen Anfragen. Unsere Systeme sorgen dafür, dass sie beim Kunden auch bearbeitet werden.'],
  ['Lead­generierungs­unternehmen', 'Sie liefern Interessenten. Wir qualifizieren sie automatisch und vereinbaren Beratungstermine.'],
  ['Kassensystemanbieter', 'Ihre Kunden nehmen Bestellungen am Telefon an. Wir entwickeln die Anbindung zwischen Anruf, Chat und Kasse.'],
  ['Softwareanbieter', 'Sie haben ein Produkt mit bestehendem Kundenstamm. Wir ergänzen es um Sprach-, Chat- und Automatisierungsfunktionen.'],
  ['IT-Dienstleister', 'Sie betreuen die Systeme Ihrer Kunden. Wir bringen die Automatisierung dazu, ohne dass Sie eigene Entwickler dafür aufbauen.'],
  ['Unternehmens­beratungen', 'Sie erkennen, welche Prozesse bremsen. Wir setzen die passende technische Lösung um.'],
  ['Weitere Unternehmen mit B2B-Kunden', 'Entscheidend ist nicht Ihre Branche, sondern das Vertrauen, das Ihre Kunden Ihnen entgegenbringen.'],
];
const gains = [
  ['Das gewinnen Sie', [
    ['Zusätzliche Einnahmemöglichkeiten', 'Sie werden an vermittelten Projekten nach den vereinbarten Konditionen beteiligt.'],
    ['Wiederkehrende Provisionen', 'Bei entsprechenden Partnermodellen möglich.'],
    ['Ein breiteres Leistungsangebot', 'Sie können Automatisierung anbieten, ohne sie selbst zu entwickeln.'],
    ['Mehrwert für bestehende Kunden', 'Sie lösen ein weiteres Problem und stärken die Zusammenarbeit.'],
  ]],
  ['Das übernehmen wir', [
    ['Die KI-Entwicklung', 'Sie brauchen dafür weder eigenes Personal noch eigene Infrastruktur.'],
    ['Die individuelle Umsetzung', 'Jede Lösung wird an den Betrieb Ihres Kunden angepasst.'],
    ['Einrichtung, Wartung und Betreuung', 'Unser Team bleibt für die Technik zuständig, auch nach dem Start.'],
    ['Ein Einstieg ohne Partnergebühr', 'Im vorgesehenen Vermittlungsmodell fällt keine allgemeine Partnergebühr an.'],
  ]],
];
const steps = [
  ['Kennenlernen', 'Wir sprechen über Ihre Kunden und finden heraus, wo gemeinsame Möglichkeiten liegen.'],
  ['Modell abstimmen', 'Wir legen ein Kooperationsmodell fest, das zu Ihrem Geschäft passt.'],
  ['Lösungen vorstellen', 'Sie stellen unsere Lösungen geeigneten Kunden vor oder vermitteln den Kontakt.'],
  ['Umsetzung', 'Wir übernehmen Beratung, technische Umsetzung und Betreuung.'],
  ['Gemeinsam profitieren', 'Sie profitieren entsprechend den vereinbarten Konditionen von der Zusammenarbeit.'],
];

export default {
  file: 'partner.html',
  title: 'Partner werden | KI-Automatisierung für Ihre Kunden | Prime Solutions',
  description: 'Vertriebspartnerschaft mit Prime Solutions: Sie bringen Ihr B2B-Netzwerk ein, wir übernehmen Entwicklung, Einrichtung und Betreuung der Automatisierungslösungen.',
  body: `${header('partner.html')}
<main id="inhalt">
<section class="phero night ally">${arcs()}<div class="wrap">
  <h1><span>Ihr Netzwerk.</span> <span>Unsere Technologie.</span> <span>Gemeinsames Wachstum.</span></h1>
  <p class="lead">Erweitern Sie Ihr Leistungsangebot um intelligente Automatisierungslösungen und schaffen Sie zusätzlichen Mehrwert für Ihre Kunden, während wir die technische Umsetzung übernehmen.</p>
  <div class="btns">${btn('#anfrage', 'Partnerschaft anfragen')}${btn('#beispiel', 'Beispiel ansehen', 'ghost')}</div>
</div></section>

<section class="band" id="vorteile"><div class="wrap">
  <div class="head rise"><h2>Sie bleiben beim Kunden, wir bei der Technik</h2></div>
  <div class="ledger">${gains.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></div>`).join('')}</div>
  <p class="note" style="margin-top:36px">Die Konditionen hängen von Lösung und Partnerschaftsmodell ab und werden individuell vereinbart.</p>
</div></section>

<section class="band soft" id="beispiel"><div class="wrap">
  <div class="head rise"><h2>Eine Anfrage, drei Beteiligte</h2>
  <p class="lead">Eine Marketingagentur gewinnt Kundenanfragen für ein Handwerksunternehmen. Prime Solutions entwickelt das System, das diese Anfragen verarbeitet, Interessenten qualifiziert und Beratungstermine vereinbart.</p></div>
  <ol class="story">
    <li><h3>Die Agentur</h3><p>gewinnt den Interessenten über ihre Kampagne.</p>
      <div class="ui"><h4>Neue Anfrage</h4><dl><div class="pair"><dt>Kampagne</dt><dd>Fenster, Frühjahr</dd></div><div class="pair"><dt>Interesse</dt><dd>Neue Fenster</dd></div><div class="pair"><dt>Erreichbar</dt><dd>WhatsApp</dd></div></dl></div></li>
    <li><h3>Prime Solutions</h3><p>klärt automatisch, worum es geht und ob es passt.</p>
      <div class="ui"><p class="bub">Um wie viele Fenster geht es ungefähr?</p><p class="bub me">Acht, Altbau von 1962</p><p class="bub">Und wann soll es losgehen?</p><p class="bub me">Am liebsten im April</p></div></li>
    <li><h3>Der Handwerksbetrieb</h3><p>führt ein vorbereitetes Beratungsgespräch.</p>
      <div class="ui"><div class="entry"><div class="day"><span>Di</span><b>10:30</b></div><div><b>Beratung vor Ort</b><small>45 Minuten</small></div></div><dl><div class="pair"><dt>Vorhaben</dt><dd>8 Fenster, Altbau</dd></div><div class="pair"><dt>Baujahr</dt><dd>1962</dd></div><div class="pair"><dt>Start</dt><dd>April</dd></div></dl></div></li>
  </ol>
  <p class="sum">Die Leistungen ergänzen sich. Die Agentur bietet ihrem Kunden mehr, ohne die Technologie selbst entwickeln zu müssen.</p>
  <p class="note">Beispielhafte Darstellung einer möglichen Zusammenarbeit, kein Referenzprojekt.</p>
</div></section>

<section class="band" id="fuer-wen"><div class="wrap side">
  <div><h2>Für Unternehmen, die bereits <span style="white-space:nowrap">B2B-Kunden</span> haben</h2><p class="lead">Sie kennen Ihre Kunden und deren Alltag. Genau dort setzen unsere Lösungen an.</p></div>
  <ul class="rows">${kinds.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
</div></section>

<section class="band night" id="ablauf"><div class="wrap side">
  <div><h2>Vom ersten Gespräch zum gemeinsamen Projekt</h2>${btn('#anfrage', 'Partnerschaft anfragen')}</div>
  <ol class="rows">${steps.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>

<section class="band soft" id="anfrage"><div class="wrap contact">
  <div><h2>Lassen Sie uns über Ihre Kunden sprechen</h2>
  <p class="lead">Ein paar Angaben genügen. Im ersten Gespräch klären wir, ob und in welcher Form eine Zusammenarbeit zu beiden Seiten passt.</p>
  <dl class="reach"><div><dt>Telefon</dt><dd><a href="${c.phoneHref}">${c.phone}</a></dd></div>
  ${c.emailConfirmed ? `<div><dt>E-Mail</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></div>` : ''}
  <div><dt>Sie suchen eine Lösung für Ihr eigenes Unternehmen?</dt><dd><a href="index.html#kontakt">Zum Kontaktformular</a></dd></div></dl></div>
  <form data-form="partner" novalidate aria-label="Partnerschaftsanfrage">
    ${field({ id: 'p-name', name: 'name', label: 'Name', auto: 'name', empty: 'Bitte geben Sie Ihren Namen an.' })}
    ${field({ id: 'p-firma', name: 'unternehmen', label: 'Unternehmen', auto: 'organization', empty: 'Bitte geben Sie Ihr Unternehmen an.' })}
    ${field({ id: 'p-mail', name: 'email', label: 'Geschäftliche E-Mail-Adresse', type: 'email', auto: 'email', wide: true, empty: 'Bitte geben Sie Ihre geschäftliche E-Mail-Adresse an.' })}
    ${field({ id: 'p-tel', name: 'telefon', label: 'Telefonnummer', type: 'tel', auto: 'tel', optional: true, max: 40 })}
    ${field({ id: 'p-web', name: 'website', label: 'Website', auto: 'url', optional: true })}
    ${field({ id: 'p-art', name: 'art', label: 'Art des Unternehmens', wide: true, options: ['Marketingagentur', 'Leadgenerierung', 'Kassensystemanbieter', 'Softwareanbieter', 'IT-Dienstleister', 'Unternehmensberatung', 'Anderes Unternehmen'], empty: 'Bitte wählen Sie die Art Ihres Unternehmens.' })}
    ${field({ id: 'p-text', name: 'nachricht', label: 'Gewünschte Zusammenarbeit', type: 'textarea', wide: true, optional: true })}
    ${formEnd('Partnerschaft anfragen')}
  </form>
</div></section>
</main>
${footer('partner.html')}`,
};
