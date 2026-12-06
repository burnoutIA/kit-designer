# Mémoire du projet

> L'IA ne se souvient de **rien** d'une conversation à l'autre. Ce fichier est sa mémoire : elle le relit au début de chaque tâche et le met à jour avec le skill `memoire`.
> Tu peux le modifier à la main à tout moment, ce que tu écris ici fait foi.
>
> Ce fichier contient le **pourquoi** et les **préférences**. Le **quoi** est dans [INVENTAIRE.md](INVENTAIRE.md), les **règles** dans [AGENTS.md](AGENTS.md) et [DECISION.md](DECISION.md).
> Relu avant chaque tâche : il doit rester court (`npm run budget`). Le journal ancien part dans `MEMORY-ARCHIVE.md`.
>
> 💡 Les entrées ci-dessous sont des **exemples** posés à la création du kit. Garde, modifie ou supprime-les : cette mémoire doit devenir **la tienne**.

## Préférences de l'équipe

- Textes d'interface en français, ton direct et chaleureux. Libellés de boutons à l'infinitif (« Enregistrer », pas « Enregistre » ni « Enregistrez »).
- Une seule action `btn--primary` par écran ; les actions secondaires en `btn--secondary`.
- Pas de « Lorem ipsum » : contenus d'exemple réalistes (projets créatifs, noms variés).

## Décisions de design

- **2026-12-06** — Marque « Atelier » : couleur `brand` indigo (`brand.600` = #4f46e5) pour les actions principales. *Pourquoi :* contraste ≥ 4.5:1 avec du texte blanc.
- **2026-12-06** — Espacements sur une base de 4px, exposés en trois familles sémantiques : `inset` (padding), `stack` (vertical), `inline` (horizontal). *Pourquoi :* le nom dit l'usage, ce qui évite de choisir une valeur au hasard.
- **2026-12-06** — `color.border.strong` pointe vers `neutral.500` (et non `neutral.400`). *Pourquoi :* la bordure des champs doit atteindre 3:1 sur fond blanc (WCAG 1.4.11) ; `neutral.400` ne faisait que 2.56:1.
- **2026-12-06** — L'avatar réutilise les couleurs `feedback.info` plutôt que des tokens dédiés. *Pourquoi :* pas de besoin spécifique pour l'instant ; à revoir si l'avatar doit changer de couleur indépendamment.
- **2026-12-06** — Les liens qui doivent ressembler à des boutons utilisent `.btn` sur un `<a>` (ex. « Ouvrir » dans `card`). *Pourquoi :* même rendu, mais sémantique correcte pour une navigation.

## Leçons et pièges

- Le template `page-standard` utilise le bloc `.page` (pas `.page-standard`) : c'est voulu, les pages s'écrivent `<div class="page">`.
- Les icônes viennent de fichiers SVG (`src/atoms/icon/svg/`), nettoyés par `npm run icons` : une icône exportée de Figma devient automatiquement monochrome (`currentColor`).
- Les `@media` ne peuvent pas utiliser de variables CSS : c'est le seul endroit où des `px` sont permis.

## Journal des composants

| Date | Composant | Décision | Raison |
|---|---|---|---|
| 2026-12-06 | button, input, label, badge, avatar | 🆕 Création initiale | Socle du design system |
| 2026-12-06 | form-field, search-bar | 🆕 Création initiale | Composent label/input/button |
| 2026-12-06 | card, site-header | 🆕 Création initiale | Blocs de la page d'accueil |
| 2026-12-06 | page-standard, accueil | 🆕 Création initiale | Premier écran complet |
| 2026-12-06 | icon | 🆕 Création | Jeu d'icônes géré par fichiers SVG, utilisé dans search-bar et accueil |
