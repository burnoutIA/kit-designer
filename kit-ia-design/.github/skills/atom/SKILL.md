---
name: atom
description: Créer ou modifier un atome du design system (bouton, champ, label, badge, avatar, case à cocher, interrupteur, icône, lien, tag…) dans src/atoms/. À utiliser pour toute brique d'interface élémentaire qui ne contient pas d'autre composant.
---
# Skill : créer un atome

Un **atome** est la plus petite brique réutilisable. Il ne contient aucun autre composant et n'utilise que des **tokens sémantiques**.

## Procédure

1. **Appliquer [DECISION.md](../../../DECISION.md)** : chercher dans [INVENTAIRE.md](../../../INVENTAIRE.md). S'il existe → réutiliser. Si un atome a le même rôle et la même structure → ajouter une **variante** dans son fichier (`.btn--danger` dans `button.css`) et s'arrêter là. Annoncer la décision.
2. **Lister les tokens nécessaires** (couleurs, espacements, taille, rayon, typo) et vérifier leur existence dans `tokens/semantic.json`. S'il en manque, suivre d'abord le skill [tokens](../tokens/SKILL.md).
3. **Créer le dossier** `src/atoms/<nom>/` avec deux fichiers, en partant des modèles de ce skill :
   - [modele.css](./modele.css) → `src/atoms/<nom>/<nom>.css`
   - [modele.html](./modele.html) → `src/atoms/<nom>/<nom>.html`
4. **Écrire le CSS** :
   - classe de base `.<nom>` + modificateurs `.<nom>--variante` ;
   - prévoir les états : `:hover`, `:focus-visible` (anneau `--color-border-focus`), `:disabled` / `[aria-disabled]`, erreur via `[aria-invalid="true"]` si pertinent ;
   - hauteur des contrôles interactifs : `--size-control-*` (cible tactile suffisante).
5. **Écrire le HTML d'exemple** : une ligne `<!-- description: ... -->` (rôle, variantes, règle d'usage), puis un exemple par variante et par état important.
6. **Accessibilité** : bon élément HTML natif (`button`, `input`, `a`…), nom accessible (texte, `aria-label` ou `label`), contraste suffisant.
7. **Lancer `npm run check`** et corriger jusqu'à zéro erreur.
8. **Mémoire** : ajouter une ligne au journal de [MEMORY.md](../../../MEMORY.md) (skill [memoire](../memoire/SKILL.md)).
9. **Résumer** : décision, fichiers créés, variantes, tokens utilisés/créés, et « visible dans le catalogue → section Atomes ».

## Checklist

- [ ] Aucune valeur en dur, uniquement `var(--…)` sémantiques
- [ ] États hover / focus-visible / disabled traités
- [ ] Description présente dans le `.html`
- [ ] `npm run check` passe
- [ ] Décision annoncée et notée dans MEMORY.md
