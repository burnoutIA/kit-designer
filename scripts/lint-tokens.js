#!/usr/bin/env node
/**
 * lint-tokens.js — TOOL n°2 : le « garde-fou »
 *
 * Parcourt src/ et signale tout ce qui contourne le design system :
 *   ✖ couleur en dur (#fff, rgb(), red…)
 *   ✖ dimension en dur (12px, 1.5rem…) — sauf 0 et les @media
 *   ✖ var(--token) qui n'existe pas (l'IA a « inventé » un token)
 *   ✖ composant incomplet (il manque le .css ou le .html d'exemple)
 *   ✖ composant qui redéfinit les classes d'un AUTRE composant (au lieu d'une variante)
 *   ✖ classe CSS hors du bloc du composant (toutes les classes de .card commencent par .card)
 *   ✖ classe utilisée dans un HTML mais définie nulle part (l'IA a « inventé » un composant)
 *   ✖ page qui utilise un composant sans charger son CSS (rendu cassé)
 *   ✖ SVG avec une couleur ou une taille en dur (les icônes passent par l'atome icon)
 *   ⚠ composant qui utilise un token PRIMITIF au lieu d'un SÉMANTIQUE
 *   ⚠ font-weight / line-height / opacity écrits en chiffres
 *
 * Pour ignorer une ligne exceptionnellement : ajouter  /* lint-ignore *\/  sur la ligne.
 * Commande : npm run lint
 */
const fs = require('fs');
const path = require('path');
const { readComponents, readPages, htmlClasses, firstClass, blockOf } = require('./lib/components');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DOC = path.join(SRC, 'styles', 'tokens-doc.json');
const GENERATED = new Set(['src/styles/tokens.css']);
const COMPONENT_LEVELS = ['atoms', 'molecules', 'organisms', 'templates'];

if (!fs.existsSync(DOC)) {
  console.error("✖ src/styles/tokens-doc.json est absent. Lance d'abord :  npm run tokens");
  process.exit(1);
}
const tokens = new Map(JSON.parse(fs.readFileSync(DOC, 'utf8')).tokens.map((t) => [t.name, t]));

const problems = [];
const report = (level, file, line, message) => problems.push({ level, file, line, message });

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return /\.(css|html)$/.test(d.name) ? [p] : [];
  });
}

// Garde uniquement le CSS d'un fichier HTML (<style> et style="..."), en conservant les numéros de ligne
function cssOnly(html) {
  const keep = new Uint8Array(html.length);
  const mark = (start, len) => keep.fill(1, start, start + len);
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    mark(m.index + m[0].length - '</style>'.length - m[1].length, m[1].length);
  }
  for (const m of html.matchAll(/\sstyle\s*=\s*(["'])([\s\S]*?)\1/gi)) {
    mark(m.index + m[0].length - 1 - m[2].length, m[2].length);
  }
  let out = '';
  for (let i = 0; i < html.length; i++) out += keep[i] || html[i] === '\n' ? html[i] : ' ';
  return out;
}

const blankComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

const NAMED_COLORS = /\b(red|blue|green|black|white|gr[ae]y|orange|yellow|purple|pink|brown|navy|teal)\b/i;
const COLOR_FUNC = /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/i;
const HEX = /#[0-9a-f]{3,8}\b/i;
const UNIT = /(?<![\w.-])-?(\d*\.?\d+)(px|rem|em|pt)\b/gi;
const NUMERIC_PROPS = /^(font-weight|line-height|opacity)$/;

function lintFile(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (GENERATED.has(rel)) return;
  const original = fs.readFileSync(file, 'utf8');
  const code = blankComments(file.endsWith('.html') ? cssOnly(original) : original);
  const originalLines = original.split('\n');
  const localVars = new Set([...code.matchAll(/--([\w-]+)\s*:/g)].map((m) => m[1]));
  const isComponentOrPage = /^src\/(atoms|molecules|organisms|templates|pages)\//.test(rel);

  code.split('\n').forEach((line, i) => {
    const n = i + 1;
    if (/lint-ignore/.test(originalLines[i] || '')) return;
    if (/^\s*@(media|container|supports)/.test(line)) return;

    for (const m of line.matchAll(/([\w-]+)\s*:\s*([^;{}]+)/g)) {
      const prop = m[1].toLowerCase();
      const value = m[2];
      const hex = value.match(HEX);
      if (hex) report('error', rel, n, `couleur "${hex[0]}" détachée du design system (comme un calque sans variable dans Figma) → utilise une couleur du design system : var(--color-…), voir INVENTAIRE.md`);
      const fn = value.match(COLOR_FUNC);
      if (fn) report('error', rel, n, `couleur "${fn[1]}(…)" détachée du design system → utilise une couleur du design system : var(--color-…), voir INVENTAIRE.md`);
      const named = value.match(NAMED_COLORS);
      if (named && !value.includes('var(')) report('error', rel, n, `couleur "${named[0]}" détachée du design system → utilise une couleur du design system : var(--color-…), voir INVENTAIRE.md`);
      for (const u of value.matchAll(UNIT)) {
        if (parseFloat(u[1]) !== 0) report('error', rel, n, `valeur "${u[0].trim()}" détachée du design system → utilise un espacement, une taille, un arrondi ou une taille de texte du design system : var(--space-…), var(--size-…), var(--radius-…), var(--font-…)`);
      }
      if (NUMERIC_PROPS.test(prop) && /^\s*-?\d*\.?\d+\s*$/.test(value)) {
        report('warn', rel, n, `${prop}: ${value.trim()} écrit en chiffre → utilise la valeur prévue du design system (var(--font-…), var(--opacity-…))`);
      }
    }

    for (const m of line.matchAll(/var\(\s*--([\w-]+)/g)) {
      const name = m[1];
      const token = tokens.get(name);
      if (!token && !localVars.has(name)) {
        report('error', rel, n, `la variable "--${name}" n'existe pas dans le design system (inventée ?) → choisis-en une dans INVENTAIRE.md, ou crée-la d'abord dans tokens/`);
      } else if (token && token.tier === 'primitive' && isComponentOrPage) {
        report('warn', rel, n, `"--${name}" est une valeur brute du nuancier → utilise plutôt un token d'usage (sémantique), ou crée-le`);
      }
    }
  });
}

// ── Structure : chaque composant = un dossier avec <nom>.css et <nom>.html ──
for (const level of COMPONENT_LEVELS) {
  const dir = path.join(SRC, level);
  if (!fs.existsSync(dir)) continue;
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory()) {
      report('error', `src/${level}/${d.name}`, 0, `fichier hors dossier : chaque composant doit être dans src/${level}/<nom>/`);
    }
  }
}

// ── Réutilisation : chaque composant ne définit que SES classes ──
const components = readComponents();
const owners = new Map(); // bloc → composant
for (const c of components) {
  for (const [ext, content] of [['css', c.css], ['html', c.html]]) {
    if (content === null) report('error', c.rel, 0, `il manque ${c.name}.${ext} (le catalogue et l'inventaire en ont besoin)`);
  }
  if (c.css === null) continue;
  if (!c.block) {
    report('error', `${c.rel}/${c.name}.css`, c.selectors[0]?.line || 0, `le composant doit commencer par sa propre classe (ex. .${c.name})`);
    continue;
  }
  if (owners.has(c.block)) {
    report('error', `${c.rel}/${c.name}.css`, c.selectors[0].line, `deux composants pour le même rôle : .${c.block} est défini par ${owners.get(c.block).rel} et par ${c.rel} → garde-en un seul et fais une variante (DECISION.md)`);
  } else {
    owners.set(c.block, c);
  }
}
for (const c of components) {
  if (!c.block) continue;
  for (const { selector, line } of c.selectors) {
    const file = `${c.rel}/${c.name}.css`;
    const first = firstClass(selector);
    if (!first) {
      report('warn', file, line, `"${selector}" s'applique à toute la page, pas seulement à ce composant → préfère .${c.block}…`);
      continue;
    }
    const base = blockOf(first);
    if (base === c.block) continue;
    const other = owners.get(base);
    if (other) {
      report('error', file, line, `"${selector}" modifie le composant ${other.name} depuis ${c.name} (comme détacher une instance dans Figma) → ajoute une variante .${base}--… dans ${other.rel} (DECISION.md), ou ajuste seulement sa place via ".${c.block} .${base}"`);
    } else {
      report('error', file, line, `la classe .${first} n'est pas rattachée au composant ${c.name} → nomme-la .${c.block}__… (une partie du composant) ou .${c.block}--… (une variante)`);
    }
  }
}

// ── Classes inventées : toute classe utilisée dans un HTML doit être définie par un composant ──
const defined = new Set(components.flatMap((c) => c.classes));
const htmlSources = [
  ...components.filter((c) => c.html !== null).map((c) => ({ rel: `${c.rel}/${c.name}.html`, html: c.html })),
  ...readPages(),
];
for (const { rel, html } of htmlSources) {
  for (const { cls, line } of htmlClasses(html)) {
    if (!defined.has(cls)) {
      const base = blockOf(cls);
      const hint = owners.has(base)
        ? `cette variante ou cette partie n'existe pas dans ${owners.get(base).rel} : ajoute-la là-bas d'abord`
        : "aucun composant ne la définit (inventée ?) → choisis un composant dans INVENTAIRE.md, ou crée-le d'abord";
      report('error', rel, line, `classe .${cls} inconnue : ${hint}`);
    }
  }
}

// ── Pages : chaque composant utilisé doit avoir son CSS chargé ──
const lineAt = (text, index) => text.slice(0, index).split('\n').length;
for (const page of readPages()) {
  const pageDir = path.posix.dirname(page.rel);
  const linked = new Set();
  for (const m of page.html.matchAll(/<link\b[^>]*>/gi)) {
    if (!/rel\s*=\s*["']?stylesheet/i.test(m[0])) continue;
    const href = (m[0].match(/href\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (!href || /^(https?:)?\/\//.test(href)) continue;
    const target = href.startsWith('/') ? href.slice(1) : path.posix.normalize(path.posix.join(pageDir, href));
    linked.add(target);
    if (!fs.existsSync(path.join(ROOT, target))) {
      report('error', page.rel, lineAt(page.html, m.index), `le style "${href}" n'existe pas → vérifie le chemin`);
    }
  }
  for (const required of ['src/styles/tokens.css', 'src/styles/base.css']) {
    if (!linked.has(required)) report('error', page.rel, 0, `la page ne charge pas ${required} → ajoute <link rel="stylesheet" href="${path.posix.relative(pageDir, required)}">`);
  }
  const missing = new Map();
  for (const { cls, line } of htmlClasses(page.html)) {
    const owner = owners.get(blockOf(cls));
    if (!owner) continue;
    const css = `${owner.rel}/${owner.name}.css`;
    if (!linked.has(css) && !missing.has(css)) missing.set(css, { owner, line });
  }
  for (const [css, { owner, line }] of missing) {
    report('error', page.rel, line, `la page utilise le composant ${owner.name} mais ne charge pas son style (rendu cassé) → ajoute <link rel="stylesheet" href="${path.posix.relative(pageDir, css)}">`);
  }
}

// ── SVG : pas de couleur ni de taille en dur (passer par l'atome icon) ──
for (const { rel, html: raw } of htmlSources) {
  const html = raw.replace(/<mask\b[\s\S]*?<\/mask>/gi, (m) => m.replace(/[^\n]/g, ' ')); // les masques ont besoin de blanc/noir
  for (const m of html.matchAll(/\s(fill|stroke|color|stop-color)\s*=\s*(["'])([^"']*)\2/gi)) {
    if (!/^(currentColor|none|inherit|transparent|url\(.*\))$/i.test(m[3].trim())) {
      report('error', rel, lineAt(html, m.index), `couleur "${m[3]}" écrite dans un SVG → utilise ${m[1]}="currentColor" : l'icône prendra la couleur du texte autour`);
    }
  }
  for (const m of html.matchAll(/<svg\b[^>]*>/gi)) {
    if (/\s(width|height)\s*=/.test(m[0])) {
      report('error', rel, lineAt(html, m.index), `taille d'icône écrite dans le SVG → retire width/height et utilise la classe .icon (et .icon--sm / .icon--lg)`);
    }
  }
}

walk(SRC).forEach(lintFile);

const errors = problems.filter((p) => p.level === 'error');
const warns = problems.filter((p) => p.level === 'warn');
for (const p of problems) {
  const where = p.line ? `${p.file}:${p.line}` : p.file;
  console.log(`${p.level === 'error' ? '✖' : '⚠'} ${where}  ${p.message}`);
}
if (!problems.length) console.log('✔ Lint : aucun écart au design system.');
else console.log(`\n${errors.length} erreur(s), ${warns.length} avertissement(s).`);
process.exit(errors.length ? 1 : 0);
