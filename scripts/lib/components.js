/**
 * Lecture des composants de src/ — partagé par lint-tokens.js et build-inventory.js
 *
 * Convention : chaque composant possède UN « bloc » = la classe de son premier sélecteur
 * (ex. .btn pour atoms/button). Toutes ses classes commencent par ce bloc :
 *   .btn            le bloc
 *   .btn--primary   une variante (modificateur)
 *   .btn__icon      un élément interne
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');
const LEVELS = [
  ['atoms', 'Atomes'],
  ['molecules', 'Molécules'],
  ['organisms', 'Organismes'],
  ['templates', 'Templates'],
];

const blankComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
const blockOf = (cls) => cls.split('__')[0].split('--')[0];
const lineAt = (text, index) => text.slice(0, index).split('\n').length;

/** Tous les sélecteurs d'un CSS, avec leur numéro de ligne (hors @media, @keyframes…) */
function selectorsOf(css) {
  const code = blankComments(css);
  const out = [];
  for (const m of code.matchAll(/([^{}]+)\{/g)) {
    const prelude = m[1].trim();
    if (!prelude || prelude.startsWith('@') || /^(from|to|\d+%)$/.test(prelude)) continue;
    const line = lineAt(code, m.index + (m[1].length - m[1].trimStart().length));
    for (const sel of prelude.split(',')) out.push({ selector: sel.trim(), line });
  }
  return out;
}

const firstClass = (selector) => (selector.match(/^\.(-?[_a-zA-Z][\w-]*)/) || [])[1] || null;

/** Classes utilisées dans un HTML (attributs class="..."), avec numéro de ligne */
function htmlClasses(html) {
  const out = [];
  const code = html.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  for (const m of code.matchAll(/\sclass\s*=\s*(["'])([\s\S]*?)\1/gi)) {
    const line = lineAt(code, m.index + 1);
    for (const cls of m[2].split(/\s+/).filter(Boolean)) out.push({ cls, line });
  }
  return out;
}

function readComponents() {
  const list = [];
  for (const [level, label] of LEVELS) {
    const dir = path.join(SRC, level);
    if (!fs.existsSync(dir)) continue;
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const name = d.name;
      const cssFile = path.join(dir, name, `${name}.css`);
      const htmlFile = path.join(dir, name, `${name}.html`);
      const css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : null;
      const html = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, 'utf8') : null;
      const selectors = css ? selectorsOf(css) : [];
      const first = selectors.length ? firstClass(selectors[0].selector) : null;
      const block = first ? blockOf(first) : null;
      const own = new Set();
      for (const { selector } of selectors) {
        for (const m of selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
          if (block && blockOf(m[1]) === block) own.add(m[1]);
        }
      }
      const desc = html && html.match(/<!--\s*description\s*:\s*([\s\S]*?)-->/i);
      list.push({
        level,
        levelLabel: label,
        name,
        rel: `src/${level}/${name}`,
        css,
        html,
        selectors,
        block,
        classes: [...own].sort(),
        variants: [...own].filter((c) => c.includes('--')).sort(),
        elements: [...own].filter((c) => c.includes('__') && !c.includes('--')).sort(),
        description: desc ? desc[1].replace(/\s+/g, ' ').trim() : '',
      });
    }
  }
  list.sort((a, b) => LEVELS.findIndex((l) => l[0] === a.level) - LEVELS.findIndex((l) => l[0] === b.level) || a.name.localeCompare(b.name));
  return list;
}

function readPages() {
  const dir = path.join(SRC, 'pages');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.html'))
    .sort()
    .map((f) => {
      const html = fs.readFileSync(path.join(dir, f), 'utf8');
      return { name: f, rel: `src/pages/${f}`, html, title: ((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || f).trim() };
    });
}

module.exports = { ROOT, SRC, LEVELS, blankComments, blockOf, selectorsOf, firstClass, htmlClasses, readComponents, readPages };
