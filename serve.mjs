/* Lokale Vorschau: node src/serve.mjs  ->  http://localhost:4173
   Bildet /partner -> partner.html und /api/anfrage wie auf Vercel nach. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const handler = createRequire(import.meta.url)('../api/anfrage.js');
const types = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/api/anfrage') {
    let raw = '';
    for await (const part of req) raw += part;
    try { req.body = JSON.parse(raw); } catch { req.body = undefined; }
    res.status = code => { res.statusCode = code; return res; };
    res.json = body => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)); };
    return handler(req, res);
  }
  let file = join(root, normalize(path === '/' ? '/index.html' : path));
  if (!extname(file)) file += '.html';
  try {
    if (!file.startsWith(root)) throw 0;
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile(join(root, '404.html'))); }
}).listen(process.env.PORT || 4173, () => console.log('http://localhost:' + (process.env.PORT || 4173)));
