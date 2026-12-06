#!/usr/bin/env node
/**
 * build-inventory.js — TOOL n°5 : l'inventaire du design system
 *
 * Génère INVENTAIRE.md à la racine : la liste de TOUT ce qui existe déjà
 * (composants, classes, variantes, qui utilise quoi, tokens sémantiques disponibles).
 *
 * Pourquoi ? Pour que l'IA sache en UNE lecture ce qu'elle peut réutiliser,
 * au lieu de réinventer un composant qui existe déjà.
 * Commande : npm run inventory   (inclus dans npm run check)
 */
const fs = require('fs');
const path = require('path');
const { ROOT, LEVELS, readComponents, readPages, htmlClasses, blockOf } = require('./lib/components');

const components = readComponents();
const pages = readPages();
const byBlock = new Map(components.filter((c) => c.block).map((c) => [c.block, c]));

// Qui utilise quoi : on regarde les classes présentes dans les HTML
const uses = (html, ownBlock) => {
  const found = new Set();
  for (const { cls } of htmlClasses(html || '')) {
    const b = blockOf(cls);
    if (b !== ownBlock && byBlock.has(b)) found.add(byBlock.get(b).name);
  }
  return [...found].sort();
};
const usedBy = new Map(components.map((c) => [c.name, new Set()]));
for (const c of components) for (const u of uses(c.html, c.block)) usedBy.get(u)?.add(`${c.level}/${c.name}`);
for (const p of pages) for (const u of uses(p.html, null)) usedBy.get(u)?.add(`pages/${p.name}`);

const code = (list) => (list.length ? list.map((x) => `\`.${x}\``).join(', ') : '—');
let md = `# Inventaire du design system

> ⚠ **Fichier généré automatiquement** par \`npm run inventory\` (inclus dans \`npm run check\`). Ne pas le modifier à la main.
>
> **À lire avant de créer quoi que ce soit** : si le besoin est couvert ici, on réutilise ; s'il est proche, on fait une variante (voir [DECISION.md](DECISION.md)).

`;

for (const [level, label] of LEVELS) {
  const list = components.filter((c) => c.level === level);
  md += `## ${label} (${list.length})\n\n`;
  if (!list.length) md += `_Aucun._\n\n`;
  for (const c of list) {
    md += `### ${c.name} — \`${c.rel}/\`\n\n`;
    if (c.description) md += `${c.description}\n\n`;
    md += `- **Bloc** : ${c.block ? `\`.${c.block}\`` : '—'}\n`;
    md += `- **Variantes** : ${code(c.variants)}\n`;
    md += `- **Éléments** : ${code(c.elements)}\n`;
    const composes = uses(c.html, c.block);
    if (composes.length) md += `- **Compose** : ${composes.join(', ')}\n`;
    const by = [...usedBy.get(c.name)].sort();
    md += `- **Utilisé par** : ${by.length ? by.join(', ') : '— (pas encore utilisé)'}\n\n`;
  }
}

md += `## Pages (${pages.length})\n\n`;
for (const p of pages) md += `- \`${p.rel}\` — ${p.title} — utilise : ${uses(p.html, null).join(', ') || '—'}\n`;
md += '\n';

// Tokens sémantiques, regroupés : --color-text-{default, muted, …}
const docFile = path.join(ROOT, 'src', 'styles', 'tokens-doc.json');
if (fs.existsSync(docFile)) {
  const doc = JSON.parse(fs.readFileSync(docFile, 'utf8'));
  const groups = new Map();
  for (const t of doc.tokens.filter((x) => x.tier === 'semantic')) {
    // Le groupe = le chemin sans le dernier segment DTCG
    const segs = t.path.split('.');
    const prefix = segs.slice(0, -1).join('-');
    const leaf = segs[segs.length - 1];
    if (!groups.has(prefix)) groups.set(prefix, []);
    groups.get(prefix).push(leaf);
  }
  md += `## Tokens sémantiques disponibles\n\nLes SEULS tokens à utiliser dans \`src/\`. Lecture : \`--color-text-{default, muted}\` = \`--color-text-default\` et \`--color-text-muted\`.\n\n`;
  for (const [prefix, leaves] of groups) md += `- \`--${prefix}-{${leaves.join(', ')}}\`\n`;
  if (doc.themes.length) md += `\nThèmes : ${doc.themes.join(', ')}\n`;
}

fs.writeFileSync(path.join(ROOT, 'INVENTAIRE.md'), md);
console.log(`✔ Inventaire : ${components.length} composants, ${pages.length} page(s) → INVENTAIRE.md`);
