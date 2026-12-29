/* Empfang für Kontakt- und Partnerformular (Vercel Serverless Function).
   Prüft alle Angaben erneut auf dem Server und leitet sie an einen Webhook
   weiter, zum Beispiel n8n. Der Webhook verschickt die Benachrichtigung.

   Umgebungsvariablen (nur in Vercel eintragen, nie ins Repository):
     FORM_WEBHOOK_URL     Zieladresse, Pflicht
     FORM_WEBHOOK_SECRET  wird als Header X-Prime-Secret mitgeschickt, empfohlen */
const services = ['Voice Automation', 'Chat Automation', 'Revenue Automation', 'Custom Automation', 'Mehrere Bereiche', 'Noch offen'];
const kinds = ['Marketingagentur', 'Leadgenerierung', 'Kassensystemanbieter', 'Softwareanbieter', 'IT-Dienstleister', 'Unternehmensberatung', 'Anderes Unternehmen'];

/* Feld: [Pflicht, maximale Länge, Prüfung] */
const mail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phone = v => /^[+\d][\d\s()\/.-]{4,}$/.test(v);
const web = v => /^(https?:\/\/)?[^\s.\/]+(\.[^\s.]+)+$/i.test(v);
const base = { name: [true, 200], unternehmen: [true, 200], email: [true, 200, mail], telefon: [false, 40, phone] };
const forms = {
  kontakt: { ...base, bereich: [true, 60, v => services.includes(v)], nachricht: [true, 4000] },
  partner: { ...base, website: [false, 200, web], art: [true, 60, v => kinds.includes(v)], nachricht: [false, 4000] },
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, fehler: 'methode' }); }
  let body;
  try { body = req.body; } catch { /* ungültiges JSON */ }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, fehler: 'format' });

  const rules = Object.hasOwn(forms, body.formular) ? forms[body.formular] : null;
  if (!rules) return res.status(400).json({ ok: false, fehler: 'formular' });
  /* Verstecktes Feld ausgefüllt: automatisierter Eintrag */
  if (body.fax) return res.status(400).json({ ok: false, fehler: 'abgelehnt' });

  const clean = {}, invalid = [];
  for (const [name, [required, max, test]] of Object.entries(rules)) {
    const value = typeof body[name] === 'string' ? body[name].trim() : '';
    /* Einzeilige Felder dürfen keine Zeilenumbrüche enthalten (Header-Injection) */
    const broken = value.length > max || (name !== 'nachricht' && /[\r\n]/.test(value));
    if ((required && !value) || broken || (value && test && !test(value))) invalid.push(name);
    else clean[name] = value;
  }
  if (invalid.length) return res.status(422).json({ ok: false, fehler: 'angaben', felder: invalid });

  if (!process.env.FORM_WEBHOOK_URL) return res.status(503).json({ ok: false, fehler: 'nicht_konfiguriert' });
  try {
    const r = await fetch(process.env.FORM_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Prime-Secret': process.env.FORM_WEBHOOK_SECRET || '' },
      body: JSON.stringify({ formular: body.formular, eingegangen: new Date().toISOString(), ...clean }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error('Webhook antwortet mit ' + r.status);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Formularweiterleitung fehlgeschlagen:', e.message);
    return res.status(502).json({ ok: false, fehler: 'weiterleitung' });
  }
};
