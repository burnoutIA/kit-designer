---
applyTo: "src/**"
description: Règles d'écriture des composants HTML/CSS du design system
---
# Quand tu modifies un fichier de `src/`

- **Avant de créer** : vérifier `INVENTAIRE.md` et appliquer `DECISION.md` (réutiliser → variante → nouveau).
- Un composant ne définit que ses propres classes ; une variante d'un autre composant se fait dans le fichier de ce composant.
- Uniquement `var(--token-semantique)` pour les couleurs, espacements, tailles, rayons, typo, ombres, durées.
- Vérifier l'existence de chaque token dans `tokens/semantic.json` **avant** de l'utiliser.
- Ne jamais toucher `src/styles/tokens.css` (généré).
- Un composant = un dossier `<nom>/` avec `<nom>.css` + `<nom>.html` (exemples, commençant par `<!-- description: ... -->`).
- Classes BEM : `.bloc`, `.bloc__element`, `.bloc--variante`.
- Réutiliser les classes des niveaux inférieurs au lieu de les réécrire.
- Après modification : `npm run check`.
