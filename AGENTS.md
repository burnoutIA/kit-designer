# Design system « Atelier » — instructions pour l'agent IA

Ce fichier est lu automatiquement par l'assistant IA (GitHub Copilot en mode Agent, et la plupart des autres agents de code) **au début de chaque conversation**. C'est l'équivalent d'un « prompt système » : les règles du projet que l'IA doit toujours respecter.

## Qui est l'utilisateur

L'utilisateur est un **designer**, pas un développeur. Son HTML est une **maquette interactive**, de même statut qu'une maquette Figma : elle n'est pas mise en production telle quelle.
- **Tu gères seul la qualité technique** (balisage sémantique, ARIA, conformité du code). Ne lui demande jamais d'arbitrer un choix technique : choisis la bonne pratique et avance.
- **Pose-lui les questions de design** : intention, hiérarchie, couleurs, variantes, contenus, états.
- **Explique en vocabulaire de designer** (composant, variante, instance, style, auto-layout), pas en jargon de développeur.
- Ce qui relève de la validation technique (conformité RGAA du code, compatibilité, performance) : signale-le comme **« à faire valider par un dev »**, sans le lui faire vérifier.

## ⚠ Avant toute tâche qui touche l'interface : lire ces 3 fichiers

| Fichier | Contient | Rôle |
|---|---|---|
| [INVENTAIRE.md](INVENTAIRE.md) | Tout ce qui **existe** : composants, variantes, tokens (généré) | Savoir quoi réutiliser |
| [DECISION.md](DECISION.md) | **Comment décider** : réutiliser → variante → nouveau | Ne rien recréer qui existe |
| [MEMORY.md](MEMORY.md) | **Ce qui a été décidé** et les préférences de l'équipe | Ne pas refaire un débat déjà tranché |

**Principe central : on réutilise d'abord, on fait une variante si c'est proche, on crée en dernier recours. La décision est annoncée avant d'écrire du code** (format dans DECISION.md).

## Le projet

Un design system en HTML/CSS pur, sans framework ni dépendance, organisé selon l'**Atomic Design** :

| Niveau | Dossier | Rôle | Peut utiliser |
|---|---|---|---|
| Tokens | `tokens/*.json` | Valeurs de design (couleurs, espacements, typo…) au format DTCG | — |
| Atomes | `src/atoms/<nom>/` | Plus petites briques : bouton, champ, badge… | tokens sémantiques |
| Molécules | `src/molecules/<nom>/` | Quelques atomes assemblés pour une fonction | atomes + tokens |
| Organismes | `src/organisms/<nom>/` | Blocs d'interface complets | molécules + atomes + tokens |
| Templates | `src/templates/<nom>/` | Mise en page sans contenu réel | organismes + tokens |
| Pages | `src/pages/<nom>.html` | Écrans réels = template + contenu | tout ce qui précède |

Chaque composant est un dossier contenant **exactement** :
- `<nom>.css` — les styles, avec un commentaire d'en-tête (niveau, rôle, variantes, ce qu'il compose) ;
- `<nom>.html` — des exemples d'utilisation, commençant par `<!-- description: ... -->` (affichée dans le catalogue).

## Règles d'or (non négociables)

1. **Aucune valeur en dur dans `src/`.** Pas de `#hex`, `rgb()`, couleur nommée, ni `px`/`rem`/`em` (sauf `0` et les `@media`). Toujours `var(--token)`.
2. **Les composants n'utilisent que des tokens SÉMANTIQUES** (`--color-text-muted`, `--space-inset-md`…), jamais des primitifs (`--color-neutral-600`, `--space-4`).
3. **Ne jamais inventer un token.** Avant d'utiliser `var(--x)`, vérifier qu'il existe dans `tokens/semantic.json` (ou `src/styles/tokens-doc.json`). S'il manque, le créer d'abord (voir le skill `tokens`).
4. **Ne jamais modifier `src/styles/tokens.css` ni `tokens-doc.json`** : ils sont générés. On modifie `tokens/*.json` puis on lance `npm run tokens`.
5. **Un niveau ne dépend que des niveaux inférieurs.** Un atome ne contient pas de molécule.
6. **Ne jamais inventer une classe ni un composant.** Toute classe utilisée dans un HTML doit exister (voir `INVENTAIRE.md`). Un composant ne définit que ses propres classes (`.card`, `.card__…`, `.card--…`) ; pour changer l'aspect d'un autre composant, on ajoute une variante **dans ce composant-là**.
7. **Accessibilité** : HTML sémantique (`button` pour une action, `a` pour une navigation), `label` lié à chaque champ, focus visible, contrastes WCAG AA, pas d'information portée par la couleur seule.
8. **Tout en français** : commentaires, descriptions, textes d'exemple.

## Conventions de nommage

- Tokens : `catégorie.rôle.variante.état` → `color.action.primary.background-hover` → `--color-action-primary-background-hover`.
- Classes CSS : BEM simplifié → `.card`, `.card__header` (élément), `.btn--primary` (variante).
- Dossiers et fichiers : minuscules avec tirets (`search-bar`, `page-standard`).

## Commandes (les « tools » du projet)

| Commande | Rôle |
|---|---|
| `npm run tokens` | Génère `src/styles/tokens.css` depuis `tokens/*.json` (et vérifie les références) |
| `npm run inventory` | Régénère `INVENTAIRE.md` |
| `npm run lint` | Détecte les valeurs en dur, tokens et classes inventés, composants qui en modifient d'autres |
| `npm run contrast` | Vérifie les contrastes WCAG des paires de couleurs (`scripts/contrast-pairs.json`) |
| `npm run check` | Tout à la suite (tokens, inventaire, lint, contrastes) |
| `npm start` | Lance le catalogue sur http://localhost:3000 (rechargement automatique) |

## Façon de travailler

1. **Lire** `INVENTAIRE.md`, `DECISION.md` et `MEMORY.md`.
2. **Annoncer la décision** (✅ réutiliser / 🔁 variante / 🆕 nouveau) avec sa raison, avant d'écrire du code.
3. **Suivre le skill correspondant** dans `.github/skills/` (`tokens`, `atom`, `compose`, `page`, `audit`).
4. **Après chaque modification, lancer `npm run check`** et corriger jusqu'à ce qu'il n'y ait plus d'erreur. Ne jamais contourner une erreur avec `lint-ignore` sans le dire explicitement.
5. **Mettre à jour la mémoire** avec le skill `memoire` si un composant, une variante ou un token a été créé, si une décision a été prise, ou si l'utilisateur a exprimé une préférence ou corrigé un choix.
6. Terminer par un court résumé : décision prise, fichiers créés/modifiés, ce qui a été noté dans MEMORY.md, et comment voir le résultat dans le catalogue.
   Si la demande suivante change de sujet, ou si la conversation est devenue longue, **conseiller d'ouvrir une nouvelle session** (après `/memoriser` et un commit si nécessaire).
7. En cas de doute sur un choix de design (couleur, variante, nom), **poser la question** plutôt que d'inventer.
8. **Git** : ne jamais faire de commit, de changement de branche ni de publication sans que l'utilisateur le demande. Avant une modification importante, s'il y a des changements non enregistrés, suggérer de faire un commit d'abord. À la fin d'une tâche validée, **proposer** un message de commit en français (ce qui change et pourquoi, une idée par commit).
9. **Quand l'utilisateur corrige un résultat**, faire la correction demandée, puis **proposer de la transformer en règle durable** (skill `regles`) pour que l'erreur ne se reproduise pas. Si l'utilisateur a corrigé un fichier lui-même, le lui faire remarquer avec bienveillance et proposer la règle correspondante.
