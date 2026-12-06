#!/usr/bin/env node
/**
 * build-icons.js — TOOL n°7 : le jeu d'icônes
 *
 * Dépose tes icônes SVG (export Figma par exemple) dans src/atoms/icon/svg/, puis lance
 *   npm run icons   (inclus dans npm run check et npm start)
 * Le script :
 *   1. NETTOIE chaque SVG : renomme le fichier (« Icon/Arrow Right.svg » → arrow-right.svg),
 *      retire taille, styles, commentaires, métadonnées, remplace les couleurs par currentColor
 *      (l'icône prendra la couleur du texte autour), rend les id uniques ;
 *   2. GÉNÈRE src/atoms/icon/icon.html : le catalogue des icônes, à copier pour les utiliser.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'src', 'atoms', 'icon', 'svg');
const OUT = path.join(ROOT, 'src', 'atoms', 'icon', 'icon.html');

const slug = (file) =>
  file
    .replace(/\.svg$/i, '')
    .split(/[/\\]/)
    .pop()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/^(icons?|icones?|ic)[\s_=/-]+/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const NEUTRAL = /^(none|currentColor|inherit|transparent|url\(.*\))$/i;
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i')) || [])[1];

function clean(source, name) {
  const warnings = [];
  let s = source
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(title|desc|metadata)\b[\s\S]*?<\/\1>/gi, '');
  if (/<(image|script|foreignObject)\b/i.test(s)) warnings.push("contient une image ou un script : à refaire en vectoriel");
  const open = s.match(/<svg\b[^>]*>/i);
  if (!open) return { error: 'pas de balise <svg>' };

  let viewBox = attr(open[0], 'viewBox');
  if (!viewBox) {
    const w = parseFloat(attr(open[0], 'width'));
    const h = parseFloat(attr(open[0], 'height'));
    if (!w || !h) return { error: 'ni viewBox ni taille : impossible de cadrer l\'icône' };
    viewBox = `0 0 ${w} ${h}`;
  }

  const colors = new Set();
  const toCurrent = (v) => {
    if (NEUTRAL.test(v.trim())) return v.trim();
    colors.add(v.trim().toLowerCase());
    return 'currentColor';
  };

  // Attributs de présentation gardés sur la racine
  const root = {};
  for (const a of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin']) {
    const v = attr(open[0], a);
    if (v !== undefined) root[a] = a === 'fill' || a === 'stroke' ? toCurrent(v) : v;
  }
  if (root.fill === undefined) root.fill = 'currentColor'; // sinon les formes sans couleur seraient noires

  let inner = s.slice(s.indexOf(open[0]) + open[0].length, s.lastIndexOf('</svg>'));
  // Zones de découpe : leur couleur ne compte pas. Masques : leurs couleurs (blanc/noir) sont nécessaires, on n'y touche pas.
  inner = inner.replace(/<clipPath\b[\s\S]*?<\/clipPath>/gi, (m) => m.replace(/\sfill\s*=\s*(["'])[^"']*\1/gi, ''));
  const masks = [];
  inner = inner.replace(/<mask\b[\s\S]*?<\/mask>/gi, (m) => `\u0000${masks.push(m) - 1}\u0000`);
  inner = inner.replace(/\s(fill|stroke|stop-color|color)\s*=\s*(["'])([^"']*)\2/gi, (m, a, q, v) => ` ${a}="${toCurrent(v)}"`);
  inner = inner.replace(/\u0000(\d+)\u0000/g, (m, i) => masks[Number(i)]);
  if (/\sstyle\s*=/i.test(inner)) {
    inner = inner.replace(/\sstyle\s*=\s*(["'])[\s\S]*?\1/gi, '');
    warnings.push('attributs style retirés (vérifie le rendu)');
  }
  inner = inner.replace(/\s(class|data-name)\s*=\s*(["'])[^"']*\2/gi, '');
  if (/url\(#|href="#/.test(inner)) {
    // Les id servent (masques, dégradés) : on les préfixe pour éviter les conflits entre icônes
    inner = inner
      .replace(/\sid\s*=\s*(["'])([^"']*)\1/g, (m, q, id) => (id.startsWith(`${name}-`) ? m : ` id="${name}-${id}"`))
      .replace(/url\(#(?!${name}-)([^)]+)\)/g, `url(#${name}-$1)`)
      .replace(/href="#(?!${name}-)([^"]+)"/g, `href="#${name}-$1"`);
  } else {
    inner = inner.replace(/\sid\s*=\s*(["'])[^"']*\1/g, '');
  }
  inner = inner.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
  if (colors.size > 1) warnings.push(`${colors.size} couleurs (${[...colors].join(', ')}) ramenées à une seule : l'icône devient monochrome`);

  const rootAttrs = Object.entries(root).map(([k, v]) => ` ${k}="${v}"`).join('');
  return {
    file: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${rootAttrs}>${inner}</svg>\n`,
    usage: `<svg class="icon" data-icon="${name}" aria-hidden="true" focusable="false" viewBox="${viewBox}"${rootAttrs}>${inner}</svg>`,
    warnings,
  };
}

const writeIfChanged = (file, content) => {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return false;
  fs.writeFileSync(file, content);
  return true;
};

fs.mkdirSync(DIR, { recursive: true });
let errors = 0;
const icons = [];
for (const f of fs.readdirSync(DIR).filter((x) => x.toLowerCase().endsWith('.svg')).sort()) {
  const name = slug(f);
  if (!name) {
    console.log(`✖ ${f} : nom de fichier inutilisable, renomme-le (ex. fleche-droite.svg)`);
    errors++;
    continue;
  }
  let file = path.join(DIR, f);
  const target = path.join(DIR, `${name}.svg`);
  if (f !== `${name}.svg`) {
    if (fs.existsSync(target)) {
      console.log(`✖ ${f} : une icône « ${name} » existe déjà. Doublon ? Supprime ou renomme l'un des deux fichiers.`);
      errors++;
      continue;
    }
    fs.renameSync(file, target);
    console.log(`↪ ${f} renommé en ${name}.svg`);
    file = target;
  }
  const result = clean(fs.readFileSync(file, 'utf8'), name);
  if (result.error) {
    console.log(`✖ ${name}.svg : ${result.error}`);
    errors++;
    continue;
  }
  if (writeIfChanged(file, result.file)) console.log(`🧹 ${name}.svg nettoyé`);
  for (const w of result.warnings) console.log(`⚠ ${name}.svg : ${w}`);
  icons.push({ name, usage: result.usage });
}

const sizes = icons.length
  ? ['icon icon--sm', 'icon', 'icon icon--lg'].map((cls) => icons[0].usage.replace('class="icon"', `class="${cls}"`)).join('\n')
  : '';
const html = `<!-- description: Jeu d'icônes (une par fichier dans src/atoms/icon/svg/), repérées par data-icon. Elles prennent la couleur du texte autour. Tailles sm, md (défaut), lg. Pour en utiliser une : copier sa ligne ci-dessous. Décorative : aria-hidden="true" ; seule dans un bouton : aria-label sur le bouton. -->
<!-- ⚠ GÉNÉRÉ par npm run icons : ne pas modifier. Pour ajouter une icône, dépose son SVG (export Figma) dans src/atoms/icon/svg/ puis lance npm run check. -->
${icons.map((i) => i.usage).join('\n')}
<br>
${sizes}
`;
writeIfChanged(OUT, html);
console.log(`${errors ? '✖' : '✔'} Icônes : ${icons.length} → src/atoms/icon/icon.html${errors ? ` (${errors} erreur(s))` : ''}`);
process.exit(errors ? 1 : 0);
