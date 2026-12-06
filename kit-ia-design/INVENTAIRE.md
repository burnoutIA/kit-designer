# Inventaire du design system

> ⚠ **Fichier généré automatiquement** par `npm run inventory` (inclus dans `npm run check`). Ne pas le modifier à la main.
>
> **À lire avant de créer quoi que ce soit** : si le besoin est couvert ici, on réutilise ; s'il est proche, on fait une variante (voir [DECISION.md](DECISION.md)).

## Atomes (5)

### avatar — `src/atoms/avatar/`

Représente une personne. Initiales si pas de photo. Le nom complet doit être lisible à proximité ou dans aria-label.

- **Bloc** : `.avatar`
- **Variantes** : `.avatar--lg`, `.avatar--sm`
- **Éléments** : —
- **Utilisé par** : organisms/card, organisms/site-header, pages/accueil.html

### badge — `src/atoms/badge/`

Petit libellé de statut. Ne jamais transmettre une info par la couleur seule : le texte doit suffire.

- **Bloc** : `.badge`
- **Variantes** : `.badge--danger`, `.badge--info`, `.badge--success`, `.badge--warning`
- **Éléments** : —
- **Utilisé par** : organisms/card, pages/accueil.html

### button — `src/atoms/button/`

Déclenche une action. Variantes primary (action principale, une seule par écran) et secondary. Tailles sm, md (défaut), lg.

- **Bloc** : `.btn`
- **Variantes** : `.btn--lg`, `.btn--primary`, `.btn--secondary`, `.btn--sm`
- **Éléments** : —
- **Utilisé par** : molecules/search-bar, organisms/card, organisms/site-header, pages/accueil.html

### input — `src/atoms/input/`

Saisie de texte sur une ligne. Toujours associé à un label (voir la molécule form-field). État d'erreur via aria-invalid="true".

- **Bloc** : `.input`
- **Variantes** : —
- **Éléments** : —
- **Utilisé par** : molecules/form-field, molecules/search-bar, organisms/site-header, pages/accueil.html

### label — `src/atoms/label/`

Intitulé d'un champ. Modificateur --required pour un champ obligatoire.

- **Bloc** : `.label`
- **Variantes** : `.label--required`
- **Éléments** : —
- **Utilisé par** : molecules/form-field

## Molécules (2)

### form-field — `src/molecules/form-field/`

Label + champ + aide. Compose les atomes label et input. En cas d'erreur, le message remplace l'aide et est relié au champ par aria-describedby.

- **Bloc** : `.form-field`
- **Variantes** : —
- **Éléments** : `.form-field__error`, `.form-field__help`
- **Compose** : input, label
- **Utilisé par** : — (pas encore utilisé)

### search-bar — `src/molecules/search-bar/`

Champ de recherche + bouton. Compose les atomes input et button.

- **Bloc** : `.search-bar`
- **Variantes** : —
- **Éléments** : —
- **Compose** : button, input
- **Utilisé par** : organisms/site-header, pages/accueil.html

## Organismes (2)

### card — `src/organisms/card/`

Carte qui résume un projet. Compose avatar, badge et button. S'utilise seule ou dans une grille (.page__grid du template page-standard).

- **Bloc** : `.card`
- **Variantes** : —
- **Éléments** : `.card__body`, `.card__footer`, `.card__header`, `.card__heading`, `.card__meta`
- **Compose** : avatar, badge, button
- **Utilisé par** : pages/accueil.html, templates/page-standard

### site-header — `src/organisms/site-header/`

Barre du haut de toutes les pages. Compose la molécule search-bar et l'atome avatar. Le lien de la page courante porte aria-current="page".

- **Bloc** : `.site-header`
- **Variantes** : —
- **Éléments** : `.site-header__link`, `.site-header__logo`, `.site-header__nav`
- **Compose** : avatar, button, input, search-bar
- **Utilisé par** : pages/accueil.html, templates/page-standard

## Templates (1)

### page-standard — `src/templates/page-standard/`

Squelette de page : header, zone principale centrée (intro + grille), footer. Les pages remplissent ces zones avec de vrais contenus.

- **Bloc** : `.page`
- **Variantes** : —
- **Éléments** : `.page__footer`, `.page__grid`, `.page__intro`, `.page__main`
- **Compose** : card, site-header
- **Utilisé par** : pages/accueil.html

## Pages (1)

- `src/pages/accueil.html` — Atelier — Mes projets — utilise : avatar, badge, button, card, input, page-standard, search-bar, site-header

## Tokens sémantiques disponibles

Les SEULS tokens à utiliser dans `src/`. Lecture : `--color-text-{default, muted}` = `--color-text-default` et `--color-text-muted`.

- `--color-text-{default, muted, inverse, link, danger}`
- `--color-background-{page, surface, subtle}`
- `--color-border-{default, strong, focus, danger}`
- `--color-action-primary-{background, background-hover, text}`
- `--color-action-secondary-{background, background-hover, text, border}`
- `--color-feedback-success-{background, text}`
- `--color-feedback-danger-{background, text}`
- `--color-feedback-warning-{background, text}`
- `--color-feedback-info-{background, text}`
- `--color-feedback-neutral-{background, text}`
- `--space-inset-{xs, sm, md, lg}`
- `--space-stack-{xs, sm, md, lg, xl}`
- `--space-inline-{xs, sm, md, lg}`
- `--size-control-{sm, md, lg}`
- `--size-avatar-{sm, md, lg}`
- `--size-{card-min, content-max}`
- `--radius-{control, card, pill}`
- `--border-width-{default, focus}`
- `--font-body-{family, size, weight, line-height}`
- `--font-label-{size, weight}`
- `--font-caption-{size}`
- `--font-heading-{family, weight, line-height}`
- `--font-heading-size-{h1, h2, h3}`
- `--font-code-{family}`
- `--elevation-{card, raised}`
- `--opacity-{disabled}`
- `--motion-duration-{default}`
