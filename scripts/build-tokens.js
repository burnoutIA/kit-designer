#!/usr/bin/env node
/**
 * build-tokens.js — TOOL n°1
 *
 * Lit les tokens au format DTCG (tokens/*.json) et génère :
 *   - src/styles/tokens.css       → les variables CSS utilisées par les composants
 *   - src/styles/tokens-doc.json  → la liste complète des tokens (pour le catalogue et le lint)
 *
 * C'est l'équivalent du bouton « exporter les variables » de Figma, mais en script :
 * toi ou l'IA pouvez le lancer avec   npm run tokens
 *
 * Il vérifie aussi :
 *   - qu'une référence {color.brand.600} pointe vers un token qui existe
 *   - qu'une primitive ne référence pas un token sémantique
 *   - qu'un thème (tokens/theme-xxx.json) ne redéfinit que des tokens sémantiques
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOKENS_DIR = path.join(ROOT, 'tokens');
const OUT_DIR = path.join(ROOT, 'src', 'styles');

const errors = [];
const warnings = [];
const REF = /\{([^}]+)\}/g;

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`✖ ${path.relative(ROOT, file)} n'est pas un JSON valide : ${e.message}`);
    process.exit(1);
  }
}

// Transforme l'arbre JSON en liste plate : color.text.default → --color-text-default
function flatten(node, ctx, prefix = [], inheritedType) {
  const type = node.$type || inheritedType;
  if (Object.prototype.hasOwnProperty.call(node, '$value')) {
    ctx.out.push({
      name: prefix.join('-'),
      path: prefix.join('.'),
      value: node.$value,
      type,
      tier: ctx.tier,
      description: node.$description || '',
      file: ctx.file,
    });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const childPath = [...prefix, key].join('.');
    if (!child || typeof child !== 'object' || Array.isArray(child)) {
      errors.push(`${ctx.file} → "${childPath}" n'est pas un token valide. Un token s'écrit { "$value": ... }`);
      continue;
    }
    if (!/^[a-z0-9-]+$/.test(key)) {
      errors.push(`${ctx.file} → "${childPath}" : un nom de token ne contient que des minuscules, chiffres et tirets`);
    }
    flatten(child, ctx, [...prefix, key], type);
  }
}

function load(file, tier) {
  const ctx = { tier, file: path.relative(ROOT, file), out: [] };
  flatten(readJson(file), ctx);
  return ctx.out;
}

const primitives = load(path.join(TOKENS_DIR, 'primitives.json'), 'primitive');
const semantics = load(path.join(TOKENS_DIR, 'semantic.json'), 'semantic');
const themes = fs
  .readdirSync(TOKENS_DIR)
  .filter((f) => /^theme-[a-z0-9-]+\.json$/.test(f))
  .sort()
  .map((f) => ({ name: f.slice('theme-'.length, -'.json'.length), tokens: load(path.join(TOKENS_DIR, f), 'theme') }));

const byPath = new Map();
for (const t of [...primitives, ...semantics]) {
  if (byPath.has(t.path)) {
    errors.push(`Token en double : "${t.path}" (dans ${byPath.get(t.path).file} et ${t.file})`);
  }
  byPath.set(t.path, t);
}

function rawToCss(token) {
  const v = token.value;
  if (Array.isArray(v)) return v.map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ');
  if (v && typeof v === 'object') {
    if ('value' in v && 'unit' in v) return `${v.value}${v.unit}`;
    errors.push(`${token.file} → "${token.path}" : valeur objet non gérée par ce script`);
    return '';
  }
  return String(v);
}

// Valeur CSS : les références deviennent des var(--...)
function toCss(token, allowedTiers) {
  return rawToCss(token).replace(REF, (_, ref) => {
    ref = ref.trim();
    const target = byPath.get(ref);
    if (!target) {
      errors.push(`${token.file} → "${token.path}" référence {${ref}} qui n'existe pas`);
      return 'INCONNU';
    }
    if (!allowedTiers.includes(target.tier)) {
      errors.push(`${token.file} → "${token.path}" ne peut pas référencer {${ref}} (token ${target.tier})`);
    }
    return `var(--${target.name})`;
  });
}

// Valeur finale « humaine » (ex. #4f46e5), en suivant les références
function resolve(token, seen = new Set()) {
  return rawToCss(token).replace(REF, (_, ref) => {
    ref = ref.trim();
    if (seen.has(ref)) {
      errors.push(`Référence circulaire autour de {${ref}}`);
      return '?';
    }
    const target = byPath.get(ref);
    return target ? resolve(target, new Set([...seen, ref])) : '?';
  });
}

const doc = [];
const css = (t, allowed) => {
  const value = toCss(t, allowed);
  const desc = t.description ? ` /* ${t.description.replace(/\*\//g, '')} */` : '';
  return `  --${t.name}: ${value};${desc}`;
};

const primitiveLines = primitives.map((t) => {
  doc.push({ ...t, css: toCss(t, ['primitive']), resolved: resolve(t), themes: {} });
  return css(t, ['primitive']);
});

const semanticLines = semantics.map((t) => {
  if (!rawToCss(t).match(REF)) {
    warnings.push(`${t.file} → "${t.path}" contient une valeur brute (${rawToCss(t)}). Un token sémantique devrait pointer vers une primitive.`);
  }
  doc.push({ ...t, css: toCss(t, ['primitive', 'semantic']), resolved: resolve(t), themes: {} });
  return css(t, ['primitive', 'semantic']);
});

const themeBlocks = themes.map(({ name, tokens }) => {
  const lines = tokens.map((t) => {
    const original = byPath.get(t.path);
    if (!original || original.tier !== 'semantic') {
      errors.push(`${t.file} → "${t.path}" : un thème ne peut redéfinir que des tokens sémantiques existants`);
    } else {
      const entry = doc.find((d) => d.path === t.path);
      entry.themes[name] = { css: toCss(t, ['primitive']), resolved: resolve(t) };
    }
    return css(t, ['primitive']);
  });
  return `\n[data-theme="${name}"] {\n${lines.join('\n')}\n}\n`;
});

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(`\n✖ ${errors.length} erreur(s) : rien n'a été généré. Corrige les fichiers de tokens/ puis relance.`);
  process.exit(1);
}

const output = `/*
 * ⚠ FICHIER GÉNÉRÉ AUTOMATIQUEMENT par scripts/build-tokens.js
 * Ne pas modifier à la main : modifier tokens/*.json puis lancer  npm run tokens
 */

:root {
  /* ───── Primitives (valeurs brutes — ne pas utiliser dans les composants) ───── */
${primitiveLines.join('\n')}

  /* ───── Sémantiques (à utiliser dans les composants) ───── */
${semanticLines.join('\n')}
}
${themeBlocks.join('')}`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'tokens.css'), output);
fs.writeFileSync(
  path.join(OUT_DIR, 'tokens-doc.json'),
  JSON.stringify(
    {
      themes: themes.map((t) => t.name),
      tokens: doc.map(({ name, path: p, tier, type, css: c, resolved, description, themes: th }) => ({
        name, path: p, tier, type, css: c, resolved, description, themes: th,
      })),
    },
    null,
    2,
  ),
);

const themeInfo = themes.length ? `, thème(s) : ${themes.map((t) => t.name).join(', ')}` : '';
console.log(`✔ ${primitives.length} primitives + ${semantics.length} sémantiques${themeInfo} → src/styles/tokens.css`);
