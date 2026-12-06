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
      if (hex) report('error', rel, n, `couleur en dur "${hex[0]}" → utilise un token var(--color-…)`);
      const fn = value.match(COLOR_FUNC);
      if (fn) report('error', rel, n, `couleur en dur "${fn[1]}(…)" → utilise un token var(--color-…)`);
      const named = value.match(NAMED_COLORS);
      if (named && !value.includes('var(')) report('error', rel, n, `couleur nommée "${named[0]}" → utilise un token var(--color-…)`);
      for (const u of value.matchAll(UNIT)) {
        if (parseFloat(u[1]) !== 0) report('error', rel, n, `dimension en dur "${u[0].trim()}" → utilise un token (space, size, radius, font-size…)`);
      }
      if (NUMERIC_PROPS.test(prop) && /^\s*-?\d*\.?\d+\s*$/.test(value)) {
        report('warn', rel, n, `${prop}: ${value.trim()} écrit en chiffre → il existe sûrement un token pour ça`);
      }
    }

    for (const m of line.matchAll(/var\(\s*--([\w-]+)/g)) {
      const name = m[1];
      const token = tokens.get(name);
      if (!token && !localVars.has(name)) {
        report('error', rel, n, `le token "--${name}" n'existe pas (inventé ?) → vérifie tokens/semantic.json`);
      } else if (token && token.tier === 'primitive' && isComponentOrPage) {
        report('warn', rel, n, `"--${name}" est une primitive → préfère un token sémantique (ou crée-le)`);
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
    report('error', `${c.rel}/${c.name}.css`, c.selectors[0]?.line || 0, `le premier sélecteur doit être la classe du composant (ex. .${c.name})`);
    continue;
  }
  if (owners.has(c.block)) {
    report('error', `${c.rel}/${c.name}.css`, c.selectors[0].line, `la classe .${c.block} est le bloc de DEUX composants : ${owners.get(c.block).rel} et ${c.rel} → même rôle ? Garde-en un seul et fais une variante (voir DECISION.md).`);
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
      report('warn', file, line, `sélecteur global "${selector}" dans un composant → préfère .${c.block}…`);
      continue;
    }
    const base = blockOf(first);
    if (base === c.block) continue;
    const other = owners.get(base);
    if (other) {
      report('error', file, line, `"${selector}" modifie .${base}, qui appartient à ${other.rel} → ajoute une variante .${base}--… dans ce composant-là (voir DECISION.md), ou ajuste seulement la mise en page via ".${c.block} .${base}"`);
    } else {
      report('error', file, line, `la classe .${first} n'appartient pas au bloc .${c.block} → renomme-la .${c.block}__… (élément) ou .${c.block}--… (variante)`);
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
        ? `la variante/l'élément n'existe pas dans ${owners.get(base).rel} : ajoute-le là-bas`
        : 'aucun composant ne la définit (inventée ?) → consulte INVENTAIRE.md';
      report('error', rel, line, `classe .${cls} inconnue : ${hint}`);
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
