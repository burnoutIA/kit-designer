#!/usr/bin/env node
/**
 * build-docs.js — TOOL n°8 : la documentation et le cours en HTML
 *
 * Le contenu est écrit UNE SEULE FOIS, en markdown :
 *   - guide/*.md + ANTISECHE.md  → docs/index.html   (la documentation)
 *   - cours/cours.md             → cours/index.html  (le cours en slides, avec QCM)
 * Les pages sont mises en forme avec le design system lui-même (tokens + composants) :
 * change la marque, la doc et le cours suivent.
 * Commande : npm run docs   (inclus dans npm run check et npm start)
 *
 * Syntaxe propre au cours (cours/cours.md) :
 *   ---                       sépare deux slides
 *   # Titre                   slide de début de partie
 *   ## 🧪 À toi : …           slide d'exercice
 *   ?? Question               une question de QCM (une par slide), suivie de :
 *   - [x] bonne réponse :: explication
 *   - [ ] mauvaise réponse :: explication
 *   {{score}}                 (seul sur sa ligne) affiche le score du QCM
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DOC_SOURCES = [
  'guide/00-le-kit.md',
  'ANTISECHE.md',
  'guide/01-ton-role.md',
  'guide/02-bien-prompter.md',
  'guide/03-choisir-son-modele.md',
  'guide/04-lacher-les-crayons.md',
  'guide/05-tes-commandes.md',
  'guide/06-depuis-figma.md',
  'guide/07-git.md',
  'guide/08-hygiene-ia.md',
];
const COURSE_SOURCE = 'cours/cours.md';

// ─────────────────────────────────────────────────────────────
// Petit convertisseur markdown → HTML (titres, listes, tableaux,
// code, citations, liens, gras, italique). Volontairement simple.
// ─────────────────────────────────────────────────────────────
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slugify = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function inline(text, ctx) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (m, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const href = ctx.link(url.replace(/&amp;/g, '&'));
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${esc(href)}"${ext}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${esc(codes[Number(i)])}</code>`);
}

const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
const indentOf = (l) => l.match(/^\s*/)[0].length;
const isTableSep = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
const splitRow = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

function blocks(lines, ctx) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    // Bloc de code
    const fence = line.match(/^\s*```(\w*)/);
    if (fence) {
      const code = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
      continue;
    }

    // Titre
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const html = inline(h[2].trim(), ctx);
      const id = ctx.headingId ? ctx.headingId(level, h[2].trim()) : '';
      out.push(`<h${level}${id ? ` id="${id}" tabindex="-1"` : ''}>${html}</h${level}>`);
      i++;
      continue;
    }

    // Ligne horizontale
    if (/^\s*(---+|\*\*\*+)\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    // Tableau
    if (/^\s*\|/.test(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(splitRow(lines[i++]));
      out.push(
        `<div class="prose__table"><table><thead><tr>${head.map((c) => `<th>${inline(c, ctx)}</th>`).join('')}</tr></thead>` +
          `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c, ctx)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      );
      continue;
    }

    // Citation
    if (/^\s*>/.test(line)) {
      const inner = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) inner.push(lines[i++].replace(/^\s*>\s?/, ''));
      out.push(`<blockquote>${blocks(inner, ctx)}</blockquote>`);
      continue;
    }

    // Liste (avec sous-listes et blocs indentés)
    const li = line.match(LIST_ITEM);
    if (li) {
      const base = li[1].length;
      const ordered = /\d/.test(li[2]);
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const m = l.match(LIST_ITEM);
        if (m && m[1].length === base) {
          items.push([m[3]]);
          i++;
        } else if (l.trim() && indentOf(l) > base && items.length) {
          items[items.length - 1].push(l.slice(Math.min(indentOf(l), base + 2)));
          i++;
        } else if (!l.trim()) {
          const next = lines.slice(i + 1).find((x) => x.trim());
          if (next && (indentOf(next) > base || (next.match(LIST_ITEM) && indentOf(next) === base))) i++;
          else break;
        } else break;
      }
      const tag = ordered ? 'ol' : 'ul';
      const html = items.map((it) => {
        let inner = blocks(it, ctx);
        if (inner.startsWith('<p>') && inner.indexOf('<p>', 1) === -1) inner = inner.replace(/^<p>([\s\S]*?)<\/p>/, '$1');
        return `<li>${inner}</li>`;
      });
      out.push(`<${tag}>${html.join('')}</${tag}>`);
      continue;
    }

    // Paragraphe
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*(```|#{1,6}\s|>|\|)/.test(lines[i]) &&
      !LIST_ITEM.test(lines[i]) &&
      !/^\s*---+\s*$/.test(lines[i])
    ) para.push(lines[i++].trim());
    if (para.length) out.push(`<p>${inline(para.join(' '), ctx)}</p>`);
    else i++;
  }
  return out.join('\n');
}

const markdown = (text, ctx) => blocks(text.replace(/\r\n/g, '\n').split('\n'), ctx);

// Liens : un .md de la doc devient une ancre de la doc ; un autre fichier du kit, un lien relatif.
function linker(sourceFile, outDir, docUrlPrefix) {
  return (url) => {
    if (/^(https?:|mailto:|#)/.test(url)) return url;
    const [file, anchor] = url.split('#');
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(sourceFile), file));
    if (DOC_SOURCES.includes(target)) return `${docUrlPrefix}#${sectionId(target)}${anchor ? `--${anchor}` : ''}`;
    return path.posix.relative(outDir, target) + (anchor ? `#${anchor}` : '');
  };
}
const sectionId = (file) => slugify(path.posix.basename(file, '.md'));

// ─────────────────────────────────────────────────────────────
// Habillage commun : le design system du kit
// ─────────────────────────────────────────────────────────────
const css = (files) =>
  ['src/styles/tokens.css', 'src/styles/base.css', ...files].map((f) => `  <link rel="stylesheet" href="../${f}">`).join('\n');
const head = (title, files) => `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <!-- ⚠ GÉNÉRÉ par npm run docs : ne pas modifier. Modifier les fichiers .md puis relancer. -->
${css(files)}
  <script>try { var t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}</script>
</head>`;

const write = (rel, content) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) fs.writeFileSync(file, content);
};

// ─────────────────────────────────────────────────────────────
// 1. La documentation
// ─────────────────────────────────────────────────────────────
function buildDoc() {
  const nav = [];
  const sections = DOC_SOURCES.filter((f) => fs.existsSync(path.join(ROOT, f))).map((file) => {
    const id = sectionId(file);
    const md = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const used = new Set();
    const ctx = {
      link: linker(file, 'docs', ''),
      headingId: (level, text) => {
        if (level === 1) {
          nav.push(`<a class="doc__link" href="#${id}">${inline(text, ctx).replace(/<[^>]+>/g, '')}</a>`);
          return '';
        }
        let hid = `${id}--${slugify(text)}`;
        while (used.has(hid)) hid += '-bis';
        used.add(hid);
        if (level === 2) nav.push(`<a class="doc__link doc__link--sub" href="#${hid}">${inline(text, ctx).replace(/<[^>]+>/g, '')}</a>`);
        return hid;
      },
    };
    return `<section class="doc__section" id="${id}" tabindex="-1">\n<div class="prose">\n${markdown(md, ctx)}\n</div>\n</section>`;
  });

  const html = `${head('Documentation — Kit IA × Design system', [
    'src/atoms/button/button.css',
    'src/organisms/prose/prose.css',
    'src/templates/doc/doc.css',
  ])}
<body>
<div class="doc">
  <nav class="doc__sidebar" aria-label="Sommaire">
    <a class="doc__brand" href="#le-kit">Kit IA × Design</a>
    <div class="doc__links">
      <a class="btn btn--primary btn--sm" href="../cours/index.html">Le cours</a>
      <a class="btn btn--secondary btn--sm" href="http://localhost:3000/" title="Nécessite npm start">Catalogue</a>
    </div>
    ${nav.join('\n    ')}
  </nav>
  <main class="doc__main">
${sections.join('\n')}
  </main>
</div>
<script>
  // Surligne dans le sommaire la section en cours de lecture
  (function () {
    var links = document.querySelectorAll('.doc__sidebar .doc__link:not(.doc__link--sub)');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.setAttribute('aria-current', l.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    document.querySelectorAll('.doc__section').forEach(function (s) { obs.observe(s); });
  })();
</script>
</body>
</html>
`;
  write('docs/index.html', html);
  return sections.length;
}

// ─────────────────────────────────────────────────────────────
// 2. Le cours (slides + QCM)
// ─────────────────────────────────────────────────────────────
function splitSlides(md) {
  const slides = [];
  let current = [];
  let inCode = false;
  for (const line of md.replace(/\r\n/g, '\n').split('\n')) {
    if (/^\s*```/.test(line)) inCode = !inCode;
    if (!inCode && /^---\s*$/.test(line)) {
      slides.push(current.join('\n'));
      current = [];
    } else current.push(line);
  }
  slides.push(current.join('\n'));
  return slides.map((s) => s.trim()).filter(Boolean);
}

// « ✖ Non : La vitesse… » → « ✖ Non : la vitesse… » (sauf sigle : « IA », « MEMORY.md »)
const lowerFirst = (t) => (/^\p{Lu}[\p{Ll}'’]/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

function buildCourse() {
  const file = path.join(ROOT, COURSE_SOURCE);
  if (!fs.existsSync(file)) return { slides: 0, questions: 0 };
  const ctx = { link: linker(COURSE_SOURCE, 'cours', '../docs/index.html') };
  let part = 0;
  let q = 0;
  const plan = [];
  const errors = [];

  const slides = splitSlides(fs.readFileSync(file, 'utf8')).map((src, index) => {
    const n = index + 1;
    const lines = src.split('\n');

    // Question de QCM
    const qi = lines.findIndex((l) => l.startsWith('?? '));
    if (qi !== -1) {
      q++;
      const name = `p${part}-q${q}`;
      const before = markdown(lines.slice(0, qi).join('\n'), ctx);
      const options = lines
        .slice(qi + 1)
        .map((l) => l.match(/^\s*-\s*\[( |x)\]\s*(.*?)\s*(?:::\s*(.*))?$/i))
        .filter(Boolean);
      if (!options.some((o) => o[1].toLowerCase() === 'x')) errors.push(`slide ${n} : la question n'a pas de bonne réponse [x]`);
      const opts = options
        .map((o, k) => {
          const ok = o[1].toLowerCase() === 'x';
          const fb = `${ok ? '✔ Exact' : '✖ Non'}${o[3] ? ` : ${inline(lowerFirst(o[3]), ctx)}` : ''}`;
          return `<label class="quiz__option quiz__option--${ok ? 'correct' : 'wrong'}"><input type="radio" name="${name}" value="${k}"><span>${inline(o[2], ctx)}</span><span class="quiz__feedback">${fb}</span></label>`;
        })
        .join('\n        ');
      return `<section class="slides__slide slides__slide--quiz" data-n="${n}" aria-label="Question ${q}">
      <p class="slides__kicker">QCM · question ${q}</p>
      ${before}
      <form class="quiz" data-quiz="${name}" onsubmit="return false">
        <p class="quiz__question" tabindex="-1">${inline(lines[qi].slice(3), ctx)}</p>
        <div class="quiz__options">
        ${opts}
        </div>
      </form>
    </section>`;
    }

    // Début de partie
    if (/^#\s/.test(lines[0])) {
      part++;
      q = 0;
      const title = lines[0].replace(/^#\s+/, '');
      plan.push(`<a class="slides__plan-link" href="#${n}">${inline(title, ctx)}</a>`);
      return `<section class="slides__slide slides__slide--part" data-n="${n}">
      <div class="prose">${markdown(src, { ...ctx, headingId: () => '' })}</div>
    </section>`;
    }

    // Exercice ou slide normale
    const exo = /^##\s+🧪/.test(lines[0]);
    // Le kicker dit déjà « À toi » : on l'enlève du titre (« 🧪 À toi : le filet » → « Le filet »)
    const text = exo ? src.replace(/^(##\s+)🧪\s*(?:À toi\s*:\s*)?(.)/, (_, h, c) => h + c.toUpperCase()) : src;
    const body = markdown(text, { ...ctx, headingId: () => '' })
      .replace(/<h2>/, '<h2 tabindex="-1">')
      .replace('<p>{{score}}</p>', '<p data-final-score></p><p><button class="btn btn--secondary btn--sm" type="button" data-reset>Effacer mes réponses et recommencer</button></p>');
    return `<section class="slides__slide${exo ? ' slides__slide--exercice' : ''}" data-n="${n}">
      ${exo ? '<p class="slides__kicker">🧪 À toi · dans VS Code</p>' : ''}
      <div class="prose">${body}</div>
    </section>`;
  });

  const total = slides.length;
  const html = `${head('Cours — Kit IA × Design system', [
    'src/atoms/button/button.css',
    'src/organisms/prose/prose.css',
    'src/organisms/quiz/quiz.css',
    'src/templates/slides/slides.css',
  ])}
<body>
<div class="slides">
  <header class="slides__bar">
    <a class="slides__title" href="#1">Cours IA × Design</a>
    <details class="slides__plan">
      <summary>Plan</summary>
      <nav class="slides__plan-list" aria-label="Parties du cours">
        ${plan.join('\n        ')}
        <a class="slides__plan-link" href="../docs/index.html">📘 La documentation</a>
      </nav>
    </details>
    <div class="slides__status"><span data-score>QCM : 0 / 0</span><span data-counter>1 / ${total}</span></div>
  </header>
  <div class="slides__progress"><div class="slides__progress-fill"></div></div>
  <main class="slides__deck">
    ${slides.join('\n    ')}
  </main>
  <footer class="slides__nav">
    <button class="btn btn--secondary" type="button" data-prev>← Précédent</button>
    <span class="slides__hint">Flèches ← → du clavier · tes réponses sont enregistrées dans ce navigateur</span>
    <button class="btn btn--primary" type="button" data-next>Suivant →</button>
  </footer>
</div>
<script>
(function () {
  var KEY = 'kit-ia-design-cours';
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slides__slide'));
  var forms = Array.prototype.slice.call(document.querySelectorAll('.quiz[data-quiz]'));
  var fill = document.querySelector('.slides__progress-fill');
  var counter = document.querySelector('[data-counter]');
  var scoreEl = document.querySelector('[data-score]');
  var prev = document.querySelector('[data-prev]');
  var next = document.querySelector('[data-next]');
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  state.answers = state.answers || {};
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  var current = 0;

  function show(i, focus) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, k) { s.hidden = k !== current; });
    fill.style.transform = 'scaleX(' + (current + 1) / slides.length + ')';
    counter.textContent = (current + 1) + ' / ' + slides.length;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    if (location.hash !== '#' + (current + 1)) history.replaceState(null, '', '#' + (current + 1));
    state.slide = current; save();
    window.scrollTo(0, 0);
    if (focus) { var t = slides[current].querySelector('h1, h2, .quiz__question'); if (t) t.focus({ preventScroll: true }); }
    var plan = document.querySelector('.slides__plan'); if (plan) plan.open = false;
  }

  function lock(form) {
    form.querySelectorAll('input').forEach(function (inp) { inp.disabled = true; });
  }

  function score() {
    var ok = 0, answered = 0;
    forms.forEach(function (f) {
      var c = f.querySelector('input:checked');
      if (!c) return;
      answered++;
      if (c.closest('.quiz__option--correct')) ok++;
    });
    scoreEl.textContent = 'QCM : ' + ok + ' / ' + forms.length;
    document.querySelectorAll('[data-final-score]').forEach(function (el) {
      el.textContent = answered === 0
        ? "Tu n'as encore répondu à aucune question."
        : 'Tu as ' + ok + ' bonne(s) réponse(s) sur ' + answered + ' question(s) répondue(s), sur ' + forms.length + ' au total.';
    });
  }

  forms.forEach(function (f) {
    var saved = state.answers[f.dataset.quiz];
    if (saved != null) {
      var inp = f.querySelector('input[value="' + saved + '"]');
      if (inp) { inp.checked = true; lock(f); }
    }
    f.addEventListener('change', function (e) {
      state.answers[f.dataset.quiz] = e.target.value;
      lock(f); save(); score();
    });
  });

  document.querySelectorAll('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.answers = {}; save();
      forms.forEach(function (f) { f.querySelectorAll('input').forEach(function (i) { i.checked = false; i.disabled = false; }); });
      score(); show(0, true);
    });
  });

  prev.addEventListener('click', function () { show(current - 1, true); });
  next.addEventListener('click', function () { show(current + 1, true); });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea, select, summary')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(current + 1, true); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(current - 1, true); }
    if (e.key === 'Home') show(0, true);
    if (e.key === 'End') show(slides.length - 1, true);
  });
  window.addEventListener('hashchange', function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (n) show(n - 1, true);
  });

  var start = parseInt(location.hash.slice(1), 10);
  score();
  show(start ? start - 1 : (state.slide || 0), false);
})();
</script>
</body>
</html>
`;
  write('cours/index.html', html);
  if (errors.length) {
    errors.forEach((e) => console.log(`✖ cours/cours.md, ${e}`));
    process.exit(1);
  }
  return { slides: total, questions: forms(html) };
}
const forms = (html) => (html.match(/class="quiz"/g) || []).length;

const sections = buildDoc();
const course = buildCourse();
console.log(`✔ Doc : ${sections} chapitres → docs/index.html · Cours : ${course.slides} slides, ${course.questions} questions → cours/index.html`);
