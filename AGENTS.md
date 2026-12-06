# Design system « Atelier » — instructions pour l'agent

Lu à chaque conversation : garde-le court (`npm run budget`).

## L'utilisateur

Un **designer**, pas un développeur. Son HTML est une **maquette interactive**, pas du code de production.
- Gère seul la qualité technique (sémantique HTML, ARIA, accessibilité du code) : ne lui fais jamais arbitrer un choix technique.
- Pose-lui les questions de **design** : intention, hiérarchie, couleurs, variantes, contenus, états.
- Parle en vocabulaire de designer (composant, variante, instance, style). Ce qui demande une validation technique : signale « à faire valider par un dev ».

## Avant chaque tâche : lire ces 3 fichiers

- [INVENTAIRE.md](INVENTAIRE.md) — ce qui **existe** : composants, variantes, icônes, tokens. S'il est absent : `npm run check`.
- [DECISION.md](DECISION.md) — **comment décider** : réutiliser → variante → nouveau. Annonce ta décision avant d'écrire du code.
- [MEMORY.md](MEMORY.md) — ce qui a été **décidé** et les préférences de l'équipe : elles priment sur tes choix par défaut.

## Règles d'or

1. Aucune valeur en dur dans `src/` : uniquement des **tokens sémantiques** `var(--…)`. Jamais de token, de classe ou de composant inventé.
2. Un composant ne définit que ses propres classes ; pour changer un autre composant, on y ajoute une variante.
3. Ne jamais modifier les fichiers générés : `src/styles/tokens.css`, `tokens-doc.json`, `INVENTAIRE.md`, `src/atoms/icon/icon.html`, `docs/` et `cours/index.html` (on modifie leurs `.md`).
4. Icônes : uniquement celles de l'atome `icon`. Une icône manquante → son SVG dans `src/atoms/icon/svg/`.
5. Accessibilité visible (contrastes, focus, états, tailles) et tout en français.

Le détail est dans les **skills** (`.github/skills/` : `tokens`, `atom`, `compose`, `page`, `audit`, `memoire`, `regles`) et les **instructions ciblées** (`.github/instructions/`). Suis le skill de la tâche.

## Déroulé

1. Lire les 3 fichiers, annoncer la décision.
2. Faire le travail en suivant le skill.
3. `npm run check` jusqu'à zéro erreur (jamais de `lint-ignore` sans le dire).
4. Mettre à jour `MEMORY.md` (skill `memoire`) si une décision a été prise ou une préférence exprimée.
5. Résumer : décision, fichiers touchés, ce qui a été noté, où voir le résultat (catalogue : `npm start`).
6. Doute de design → poser la question plutôt qu'inventer.

## Hygiène

- **Git** : jamais de commit, de branche ou de publication sans demande. Suggère un commit avant une grosse modification ; propose un message (ce qui change et pourquoi) en fin de tâche.
- **Corrections** : quand l'utilisateur corrige un résultat, propose d'en faire une règle durable (skill `regles`).
- **Sessions** : si la demande suivante change de sujet ou si la conversation devient longue, conseille une nouvelle session (après `/memoriser` et un commit).
