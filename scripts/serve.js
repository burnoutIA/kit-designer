#!/usr/bin/env node
/**
 * serve.js — TOOL n°4 : le catalogue en direct
 *
 * Lance un petit serveur local sur http://localhost:3000 qui :
 *   - affiche le catalogue (index.html) : tokens, atomes, molécules, organismes, templates, pages
 *   - régénère les tokens dès qu'un fichier tokens/*.json change
 *   - régénère INVENTAIRE.md dès qu'un composant change
 *   - nettoie et ajoute au jeu d'icônes tout SVG déposé dans src/atoms/icon/svg/
 *   - recharge la page du navigateur dès qu'un fichier change (live reload)
 * Commande : npm start   (Ctrl+C pour arrêter)
 * Option   : LIVE_RELOAD=0 npm start  désactive le rechargement automatique (Windows PowerShell : $env:LIVE_RELOAD=0; npm start)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;
const LEVELS = [
  ['atoms', 'Atomes'],
  ['molecules', 'Molécules'],
  ['organisms', 'Organismes'],
  ['templates', 'Templates'],
];
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.md': 'text/plain; charset=utf-8', // AGENTS.md, DECISION.md… s'affichent au lieu de se télécharger
};

function catalog() {
  const levels = LEVELS.map(([dir, label]) => {
    const base = path.join(ROOT, 'src', dir);
    const items = !fs.existsSync(base)
      ? []
      : fs
          .readdirSync(base, { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .map(({ name }) => {
            const htmlFile = path.join(base, name, `${name}.html`);
            const cssFile = path.join(base, name, `${name}.css`);
            const html = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, 'utf8') : '';
            const desc = html.match(/<!--\s*description\s*:\s*([\s\S]*?)-->/i);
            return {
              name,
              description: desc ? desc[1].trim() : '',
              html: html.replace(/<!--\s*description[\s\S]*?-->\s*/i, ''),
              css: fs.existsSync(cssFile) ? `/src/${dir}/${name}/${name}.css` : null,
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name));
    return { id: dir, label, items };
  });
  const pagesDir = path.join(ROOT, 'src', 'pages');
  const pages = !fs.existsSync(pagesDir)
    ? []
    : fs
        .readdirSync(pagesDir)
        .filter((f) => f.endsWith('.html'))
        .map((f) => {
          const html = fs.readFileSync(path.join(pagesDir, f), 'utf8');
          const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || f;
          return { name: f, title: title.trim(), url: `/src/pages/${f}` };
        });
  return { levels, pages };
}

// ── Live reload ─────────────────────────────────────────────
const clients = new Set();
const RELOAD_SNIPPET = `<script>(function(){var es=new EventSource('/__events');es.onmessage=function(){location.reload()};})();</script>`;

function debounce(fn, ms) {
  let t;
  return (...a) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...a), ms);
  };
}
const notify = debounce(() => clients.forEach((res) => res.write('data: reload\n\n')), 150);
const rebuild = debounce(() => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'build-tokens.js')], { encoding: 'utf8' });
  process.stdout.write(r.stdout + r.stderr);
}, 150);

function watch(dir, onChange) {
  try {
    fs.watch(dir, { recursive: true }, onChange);
  } catch {
    console.warn(`⚠ Surveillance de ${path.relative(ROOT, dir)} indisponible : recharge la page à la main.`);
  }
}
watch(path.join(ROOT, 'tokens'), (_, file) => file && file.endsWith('.json') && rebuild());
const inventory = debounce(() => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'build-inventory.js')], { encoding: 'utf8' });
  if (r.status !== 0) process.stdout.write(r.stdout + r.stderr);
}, 300);
const icons = debounce(() => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'build-icons.js')], { encoding: 'utf8' });
  process.stdout.write(r.stdout + r.stderr);
}, 300);
watch(path.join(ROOT, 'src'), (_, file) => {
  if (file && /icon[\\/]svg[\\/]/.test(file)) return icons(); // un SVG ajouté → nettoyage + icon.html (qui relance la suite)
  notify();
  inventory();
});
fs.watch(path.join(ROOT, 'index.html'), notify);

// Doc et cours : on régénère le HTML quand un .md change (le HTML généré n'est pas surveillé : pas de boucle)
const docs = debounce(() => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'build-docs.js')], { encoding: 'utf8' });
  if (r.status !== 0) process.stdout.write(r.stdout + r.stderr);
  notify();
}, 300);
const onMarkdown = (_, file) => file && file.endsWith('.md') && docs();
watch(path.join(ROOT, 'guide'), onMarkdown);
watch(path.join(ROOT, 'cours'), onMarkdown);
fs.watch(ROOT, onMarkdown); // ANTISECHE.md, README.md…

// ── Serveur ─────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/catalog') {
    res.writeHead(200, { 'Content-Type': TYPES['.json'], 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify(catalog()));
  }
  if (url.pathname === '/__events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
    res.write(': ok\n\n');
    clients.add(res);
    return req.on('close', () => clients.delete(res));
  }

  let rel;
  try {
    rel = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    return res.end('Requête invalide');
  }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, path.normalize(rel));
  if (!file.startsWith(ROOT + path.sep)) {
    res.writeHead(403);
    return res.end('Interdit');
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end(`Introuvable : ${rel}`);
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    if (ext === '.html' && process.env.LIVE_RELOAD !== '0') {
      const html = data.toString('utf8');
      return res.end(html.includes('</body>') ? html.replace('</body>', `${RELOAD_SNIPPET}</body>`) : html + RELOAD_SNIPPET);
    }
    res.end(data);
  });
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`✖ Le port ${PORT} est déjà pris (le catalogue tourne peut-être déjà dans un autre terminal).\n  Pour en utiliser un autre :  PORT=3001 npm start   (Mac/Linux)\n                              $env:PORT=3001; npm start   (Windows PowerShell)`);
  else console.error(e);
  process.exit(1);
});
server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n  Catalogue du design system : http://localhost:${PORT}\n  (Ctrl+C pour arrêter)\n`);
});
