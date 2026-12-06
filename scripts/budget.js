#!/usr/bin/env node
/**
 * budget.js — TOOL n°6 : garder le contexte de l'IA léger
 *
 * AGENTS.md, DECISION.md, MEMORY.md et INVENTAIRE.md sont relus par l'IA AVANT CHAQUE TÂCHE.
 * Plus ils grossissent, plus chaque demande coûte cher et moins l'IA est fiable.
 * Ce script vérifie qu'ils restent sous leur budget (en mots).
 *   ⚠ au-delà de 80 % du budget : il est temps de faire le ménage
 *   ✖ au-delà du budget : la vérification échoue, il faut compacter
 * Commande : npm run budget   (inclus dans npm run check)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BUDGETS = [
  { file: 'AGENTS.md', max: 550, fix: 'garde seulement les règles essentielles ; le détail va dans les skills ou les instructions ciblées' },
  { file: 'DECISION.md', max: 650, fix: 'garde la méthode et quelques exemples parlants, retire ceux qui se ressemblent' },
  { file: 'MEMORY.md', max: 700, fix: "compacte-le avec le skill memoire : archive le journal ancien dans MEMORY-ARCHIVE.md, fusionne les doublons, retire ce qui est devenu évident" },
  { file: 'INVENTAIRE.md', max: 1500, warnOnly: true, fix: 'le design system grossit : raccourcis la première phrase des descriptions, et vérifie avec le skill audit qu\'aucun composant ne fait doublon' },
];
const JOURNAL_MAX = 15; // lignes du journal de MEMORY.md

const words = (t) => (t.match(/\S+/g) || []).length;
let errors = 0;
let total = 0;

for (const b of BUDGETS) {
  const file = path.join(ROOT, b.file);
  if (!fs.existsSync(file)) {
    console.log(`? ${b.file} absent${b.file === 'INVENTAIRE.md' ? ' (lance npm run inventory)' : ''}`);
    continue;
  }
  const n = words(fs.readFileSync(file, 'utf8'));
  total += n;
  const pct = Math.round((n / b.max) * 100);
  const bar = `${String(n).padStart(5)} / ${b.max} mots (${pct} %)`;
  if (n > b.max) {
    console.log(`${b.warnOnly ? '⚠' : '✖'} ${b.file.padEnd(14)} ${bar} → ${b.fix}`);
    if (!b.warnOnly) errors++;
  } else if (pct >= 80) {
    console.log(`⚠ ${b.file.padEnd(14)} ${bar} → bientôt plein : ${b.fix}`);
  } else {
    console.log(`✔ ${b.file.padEnd(14)} ${bar}`);
  }
}

const memory = path.join(ROOT, 'MEMORY.md');
if (fs.existsSync(memory)) {
  const journal = fs.readFileSync(memory, 'utf8').split('## Journal')[1] || '';
  const rows = journal.split('\n').filter((l) => /^\|\s*\d{4}-\d{2}-\d{2}/.test(l)).length;
  if (rows > JOURNAL_MAX) {
    console.log(`✖ Journal de MEMORY.md : ${rows} lignes (max ${JOURNAL_MAX}) → déplace les plus anciennes dans MEMORY-ARCHIVE.md (skill memoire)`);
    errors++;
  }
}

console.log(`\nContexte relu avant chaque tâche : ~${total} mots (≈ ${Math.round(total * 1.6)} tokens).`);
process.exit(errors ? 1 : 0);
