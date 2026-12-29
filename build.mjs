/* Erzeugt aus src/ eigenständige HTML-Seiten in public/.
   Aufruf: node build.mjs   (keine Abhängigkeiten, ab Node 18) */
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import { config as c } from './src/config.mjs';
import index from './src/pages/index.mjs';
import partner from './src/pages/partner.mjs';
import legal from './src/pages/legal.mjs';
import { favicon, logoFile } from './src/parts.mjs';

const read = p => readFileSync(new URL(p, import.meta.url));
const out = new URL('./public/', import.meta.url);
mkdirSync(out, { recursive: true });

const css = read('./src/styles.css').toString();
const js = read('./src/app.js').toString();
/* Schrift liegt im Projekt und wird eingebettet, es gibt keine Anfrage an Google.
   Hanken Grotesk, SIL Open Font License 1.1, Zeichensatz Latin. */
const font = `/* Hanken Grotesk, SIL Open Font License 1.1, https://openfontlicense.org */\n@font-face { font-family: "Hanken Grotesk"; font-weight: 400 700; font-display: swap; src: url(data:font/woff2;base64,${read('./src/assets/hanken-grotesk.woff2').toString('base64')}) format("woff2"); }\n`;
const data = name => `data:image/${name.endsWith('.png') ? 'png' : 'jpeg'};base64,${read('./src/assets/' + name).toString('base64')}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/* Saubere Adressen: /partner statt /partner.html (siehe vercel.json) */
const url = file => `${c.siteUrl}/${file === 'index.html' ? '' : file.replace('.html', '')}`;

const organization = {
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Prime Solutions GbR', url: c.siteUrl + '/', logo: c.siteUrl + '/logo.svg',
  description: index.description, telephone: c.phone,
  ...(c.emailConfirmed ? { email: c.email } : {}),
  address: { '@type': 'PostalAddress', streetAddress: 'Nordendstraße 61', postalCode: '63225', addressLocality: 'Langen', addressCountry: 'DE' },
  founder: ['Hüseyin Ardic', 'Jim Kaan Yilmaz', 'Hamza Ahmad'].map(name => ({ '@type': 'Person', name })),
};

const render = p => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(p.file)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="Prime Solutions">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url(p.file)}">
<meta property="og:image" content="${c.siteUrl}/og-bild.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#f8fafc">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(favicon())}">
${p.schema ? `<script type="application/ld+json">${JSON.stringify(organization)}</script>` : ''}
<style>
${font}${css}</style>
</head>
<body>
${p.body.replace(/\{\{([\w.-]+)\}\}/g, (_, n) => data(n))}
<script>window.PRIME_CONFIG = ${JSON.stringify({ formEndpoint: c.formEndpoint, phone: c.phone })};</script>
<script>
${js}</script>
</body>
</html>
`;

const pages = [index, partner, ...legal];
for (const p of pages) {
  const html = render(p);
  writeFileSync(new URL(p.file, out), html);
  console.log(p.file.padEnd(22), (html.length / 1024).toFixed(0) + ' KB');
}
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${c.siteUrl}/sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => !p.noindex).map(p => `  <url><loc>${url(p.file)}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('logo.svg', out), logoFile());
const og = new URL('./src/assets/og-bild.jpg', import.meta.url);
if (existsSync(og)) copyFileSync(og, new URL('og-bild.jpg', out));
