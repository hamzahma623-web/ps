/* Zentrale Konfiguration. Nach jeder Änderung: node build.mjs */
export const config = {
  siteUrl: 'https://www.prime-solutions.info',

  /* E-Mail: Postfach am 29.12.2026 vom Team bestätigt. Mit emailConfirmed: false
     verschwindet die Adresse von den Marketingseiten, und die Rechtsseiten zeigen
     wieder legacyEmail. */
  email: 'info@prime-solutions.info',
  emailConfirmed: true,
  legacyEmail: 'prime-solutions@outlook.de',

  /* Übernommen aus der bestehenden Website */
  phone: '+49 177 4456626',
  phoneHref: 'tel:+491774456626',

  /* Nummer des KI-Telefonassistenten, aus dem Briefing */
  demoPhone: '+49 6103 7899962',
  demoPhoneHref: 'tel:+4961037899962',

  /* Empfang über api/anfrage.js. Leer lassen schaltet das Senden ab, die
     Formulare sagen dann offen, dass nichts gesendet wurde. */
  formEndpoint: '/api/anfrage',

  /* Gelbe Prüfhinweise auf den Rechtsseiten, vom Team freigegeben. true blendet
     die verbliebenen Hinweise zur Kontrolle wieder ein. */
  showReviewNotes: false,
};
