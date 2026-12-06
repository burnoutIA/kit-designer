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

const short = (list, block) => list.map((c) => c.replace(block, '').replace(/^(__|--)/, '')).join(', ');
const firstSentence = (t) => (t.match(/^[\s\S]*?[.!?](\s|$)/) || [t])[0].trim();
let md = `# Inventaire du design system

> ⚠ Généré par \`npm run inventory\` (inclus dans \`npm run check\`) : ne pas modifier à la main.
> À lire avant toute création : si c'est couvert ici on réutilise, si c'est proche on fait une variante ([DECISION.md](DECISION.md)).
> Lecture : **nom** \`.classe\` — rôle · variantes \`--…\` · parties \`__…\` · compose · utilisé par.

`;

for (const [level, label] of LEVELS) {
  const list = components.filter((c) => c.level === level);
  md += `## ${label} (${list.length})\n\n`;
  if (!list.length) md += `_Aucun._\n`;
  for (const c of list) {
    const parts = [`- **${c.name}** \`${c.block ? '.' + c.block : '?'}\` — ${firstSentence(c.description) || '(sans description)'}`];
    if (c.variants.length) parts.push(`variantes : ${short(c.variants, c.block)}`);
    if (c.elements.length) parts.push(`parties : ${short(c.elements, c.block)}`);
    const composes = uses(c.html, c.block);
    if (composes.length) parts.push(`compose : ${composes.join(', ')}`);
    const by = [...usedBy.get(c.name)].map((x) => x.split('/').pop().replace('.html', '')).sort();
    parts.push(by.length ? `utilisé par : ${by.join(', ')}` : 'pas encore utilisé');
    md += parts.join(' · ') + '\n';
    const icons = [...new Set([...(c.html || '').matchAll(/data-icon="([^"]+)"/g)].map((m) => m[1]))];
    if (icons.length && c.name === 'icon') md += `  - Icônes disponibles : ${icons.join(', ')}\n`;
  }
  md += '\n';
}

md += `## Pages (${pages.length})\n\n`;
for (const p of pages) md += `- \`${p.rel}\` — ${p.title} · utilise : ${uses(p.html, null).join(', ') || '—'}\n`;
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
  md += `## Tokens sémantiques (les seuls à utiliser dans \`src/\`)\n\n\`--color-text-{default, muted}\` = \`--color-text-default\` et \`--color-text-muted\`.\n\n`;
  for (const [prefix, leaves] of groups) md += `- \`--${prefix}-{${leaves.join(', ')}}\`\n`;
  if (doc.themes.length) md += `\nThèmes : ${doc.themes.join(', ')}\n`;
}

fs.writeFileSync(path.join(ROOT, 'INVENTAIRE.md'), md);
console.log(`✔ Inventaire : ${components.length} composants, ${pages.length} page(s) → INVENTAIRE.md`);
