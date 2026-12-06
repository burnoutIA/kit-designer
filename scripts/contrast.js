#!/usr/bin/env node
/**
 * contrast.js — TOOL n°3 : vérifie l'accessibilité des couleurs
 *
 * Calcule le ratio de contraste WCAG de chaque paire texte/fond listée
 * dans scripts/contrast-pairs.json, pour le thème par défaut ET chaque thème.
 * Commande : npm run contrast
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DOC = path.join(ROOT, 'src', 'styles', 'tokens-doc.json');
if (!fs.existsSync(DOC)) {
  console.error("✖ Lance d'abord :  npm run tokens");
  process.exit(1);
}
const doc = JSON.parse(fs.readFileSync(DOC, 'utf8'));
const tokens = new Map(doc.tokens.map((t) => [t.name, t]));
const { pairs } = JSON.parse(fs.readFileSync(path.join(__dirname, 'contrast-pairs.json'), 'utf8'));

function hexToRgb(hex) {
  let h = hex.trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function luminance([r, g, b]) {
  const c = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

let failures = 0;
for (const theme of ['(défaut)', ...doc.themes]) {
  console.log(`\nThème ${theme}`);
  for (const p of pairs) {
    const get = (name) => {
      const t = tokens.get(name);
      if (!t) return null;
      return theme !== '(défaut)' && t.themes[theme] ? t.themes[theme].resolved : t.resolved;
    };
    const fg = get(p.text);
    const bg = get(p.background);
    if (!fg || !bg) {
      console.log(`  ✖ token introuvable : ${!fg ? p.text : p.background}`);
      failures++;
      continue;
    }
    const a = hexToRgb(fg);
    const b = hexToRgb(bg);
    if (!a || !b) {
      console.log(`  ? ${p.text} / ${p.background} : couleur non hexadécimale, ignorée`);
      continue;
    }
    const r = ratio(a, b);
    const ok = r >= p.min;
    if (!ok) failures++;
    console.log(`  ${ok ? '✔' : '✖'} ${r.toFixed(2).padStart(5)}:1 (min ${p.min})  ${p.text}  sur  ${p.background}`);
  }
}
console.log(failures ? `\n✖ ${failures} paire(s) en échec.` : '\n✔ Tous les contrastes sont conformes.');
process.exit(failures ? 1 : 0);
