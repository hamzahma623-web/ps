/* Wiederverwendbare Bausteine: Icons, Kopf, Fuß, Formularfelder, Grafiken */
import { config as c } from './config.mjs';

const icons = {
  arrow: '<path d="M4 12h16M13.500 5.500 20 12l-6.500 6.500"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  burger: '<path d="M3 8h18M3 16h18"/>',
};
/* Logo, nach src/assets/logo-original.jpg als Vektor nachgezeichnet.
   Das P ist auf dunklem Grund weiß, auf hellem Grund schwarz (currentColor). */
const outer = 'M410 304C560 182 722 121 876 122C980 122 1062 146 1124 187C1175 221 1208 262 1226 304C1236 330 1240 354 1240 378C1240 470 1180 575 1060 668C920 776 740 846 524 853';
const inner = 'C720 806 890 714 990 616C1060 547 1098 474 1098 410C1098 340 1055 278 980 238C920 206 846 190 770 190C650 190 530 232 410 304Z';
const edge = 'M1088 165C1160 200 1208 258 1226 304C1236 330 1240 354 1240 378C1240 470 1180 575 1060 668C975 733 870 785 755 818C900 760 1010 690 1090 600C1150 530 1184 450 1184 378C1184 312 1158 238 1088 165Z';
const letter = 'M548 303H905C992 303 1043 343 1043 406C1043 462 1008 511 955 549C905 584 852 597 775 597H573L487 784H317ZM655 402H830C868 402 886 410 886 431C886 452 872 475 850 487C834 496 815 499 790 499H610Z';
let n = 0;
export function mark({ cls = '', p = 'currentColor', attr = 'aria-hidden="true"' } = {}) {
  const id = 'l' + ++n;
  return `<svg class="${cls}" viewBox="300 105 956 765" width="956" height="765" ${attr}><defs>
  <linearGradient id="${id}a" gradientUnits="userSpaceOnUse" x1="410" y1="300" x2="1000" y2="200"><stop stop-color="#00c2ff"/><stop offset=".45" stop-color="#0099ff"/><stop offset="1" stop-color="#0066ff"/></linearGradient>
  <linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="1130" y1="190" x2="820" y2="800"><stop stop-color="#0070ff"/><stop offset=".45" stop-color="#00ccff"/><stop offset="1" stop-color="#0080ff"/></linearGradient></defs>
  <g><path fill="url(#${id}a)" d="${outer}${inner}"/><path fill="url(#${id}b)" d="${edge}"/></g><path fill="${p}" fill-rule="evenodd" d="${letter}"/></svg>`;
}
export const favicon = () => mark({ p: '#020509', attr: 'xmlns="http://www.w3.org/2000/svg"' }).replace('viewBox="300 105 956 765" width="956" height="765"', 'viewBox="240 -50 1076 1076"').replace('<defs>', '<rect x="240" y="-50" width="1076" height="1076" rx="210" fill="#fff"/><defs>');
export const logoFile = () => mark({ p: '#020509', attr: 'xmlns="http://www.w3.org/2000/svg"' });
export const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[n]}</svg>`;
const arrow = ico('arrow', 'arrow');
export const link = (href, text, attr = '') => `<a class="link" href="${href}" ${attr}>${text}${arrow}</a>`;
export const btn = (href, text, cls = '', attr = '') => `<a class="btn ${cls}" href="${href}" ${attr}>${text}</a>`;

/* Hinweis auf den Rechtsseiten, abschaltbar über showReviewNotes */
export const check = text => c.showReviewNotes ? `<span class="check"><b>Vor Veröffentlichung prüfen:</b> ${text}</span>` : '';
export const legalMail = c.emailConfirmed ? c.email : c.legacyEmail;

const navItems = [
  ['index.html#loesungen', 'Lösungen'],
  ['index.html#branchen', 'Branchen'],
  ['partner.html', 'Partnerschaften'],
  ['index.html#referenzen', 'Referenzen'],
  ['index.html#ueber-uns', 'Über uns'],
];
/* Auf der eigenen Seite werden Anker ohne Seitenwechsel verlinkt. */
const local = (href, page) => href.startsWith(page + '#') ? href.slice(page.length) : href;
const logo = page => `<a class="logo" href="${page === 'index.html' ? '#top' : 'index.html'}" aria-label="Prime Solutions, zur Startseite">${mark()}Prime Solutions</a>`;

export function header(page, contact = 'index.html#kontakt', cls = '') {
  const items = (extra = '') => navItems.map(([h, t]) => `<a href="${local(h, page)}"${h === page ? ' aria-current="page"' : ''}>${t}${extra}</a>`).join('');
  return `<a class="skip" href="#inhalt">Zum Inhalt springen</a>
<header class="top ${cls}" id="top"><div class="wrap">
  ${logo(page)}
  <nav class="nav" aria-label="Hauptnavigation">${items()}</nav>
  ${btn(local(contact, page), 'Kontakt aufnehmen')}
  <button class="burger" type="button" aria-label="Menü öffnen" aria-haspopup="dialog">${ico('burger')}</button>
</div></header>
<dialog class="menu" id="menu" aria-label="Menü">
  <div class="menu-top">${logo(page)}<button class="burger close" type="button" aria-label="Menü schließen" style="display:grid">${ico('close', 'x')}</button></div>
  <nav aria-label="Mobile Navigation">${items()}</nav>
  <div class="btns">${btn(local(contact, page), 'Kontakt aufnehmen')}${btn(c.phoneHref, 'Anrufen: ' + c.phone, 'ghost')}</div>
</dialog>`;
}

export function footer(page) {
  const list = items => `<ul>${items.map(([h, t]) => `<li><a href="${local(h, page)}">${t}</a></li>`).join('')}</ul>`;
  return `<footer class="foot night"><div class="wrap">
  <div class="foot-grid">
    <div><span class="logo">${mark()}Prime Solutions</span>
      <p>Individuelle KI-Lösungen, Automatisierungssysteme und Software für Unternehmen. Aus dem Rhein-Main-Gebiet.</p>
      <p><a href="${c.phoneHref}">${c.phone}</a>${c.emailConfirmed ? `<br><a href="mailto:${c.email}">${c.email}</a>` : ''}</p></div>
    <div><h2>Lösungen</h2>${list([['index.html#voice-automation', 'Voice Automation'], ['index.html#chat-automation', 'Chat Automation'], ['index.html#revenue-automation', 'Revenue Automation'], ['index.html#custom-automation', 'Custom Automation']])}</div>
    <div><h2>Unternehmen</h2>${list([['index.html#ueber-uns', 'Über uns'], ['index.html#referenzen', 'Referenzen'], ['partner.html', 'Partnerschaften'], ['index.html#kontakt', 'Kontakt']])}</div>
    <div><h2>Rechtliches</h2>${list([['impressum.html', 'Impressum'], ['datenschutz.html', 'Datenschutz'], ['datensicherheit.html', 'Datensicherheit']])}</div>
  </div>
  <div class="foot-end"><span>© ${new Date().getFullYear()} Prime Solutions GbR</span><span>Langen (Hessen)</span></div>
</div></footer>`;
}

/* Formularfeld mit Beschriftung und Fehlermeldung */
export function field({ id, name, label, type = 'text', optional, wide, options, auto, empty, max = 200 }) {
  const attr = `id="${id}" name="${name}" ${optional ? '' : 'required'} ${auto ? `autocomplete="${auto}"` : ''} ${empty ? `data-empty="${empty}"` : ''} aria-describedby="${id}-err"`;
  const control = options ? `<select ${attr}><option value="">Bitte auswählen</option>${options.map(o => `<option>${o}</option>`).join('')}</select>`
    : type === 'textarea' ? `<textarea ${attr} maxlength="4000" rows="5"></textarea>`
    : `<input type="${type}" ${attr} maxlength="${max}">`;
  return `<div class="f${wide ? ' w' : ''}"><label for="${id}">${label}${optional ? ' <span>(optional)</span>' : ''}</label>${control}<p class="err" id="${id}-err"></p></div>`;
}
export const formEnd = (cta) => `<div class="trap" aria-hidden="true"><label>Dieses Feld bitte leer lassen<input name="fax" tabindex="-1" autocomplete="off"></label></div>
  <p class="note w">Wir verwenden Ihre Angaben, um Ihre Anfrage zu bearbeiten. Einzelheiten stehen in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>
  <div class="w"><button class="btn" type="submit">${cta}</button></div>
  <div class="status w" role="status"></div>`;

/* Feine Bögen aus der Logoform, Hintergrund der Partnerschaft */
export const arcs = () => `<svg class="arcs" viewBox="0 0 1100 900" aria-hidden="true"><defs><linearGradient id="arcfade" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#5a9dff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient></defs>${Array.from({ length: 9 }, (_, i) => `<path d="M${80 + i * 34} ${330 + i * 12}C${330 + i * 22} ${70 + i * 34} ${820 - i * 8} ${20 + i * 40} ${1000 - i * 34} ${300 + i * 22}C${1090 - i * 48} ${520 - i * 4} ${760 - i * 18} ${800 - i * 34} ${300 + i * 26} ${880 - i * 40}"/>`).join('')}</svg>`;
