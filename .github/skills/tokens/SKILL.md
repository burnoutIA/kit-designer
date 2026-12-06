---
name: tokens
description: Créer, modifier, renommer ou supprimer des design tokens (couleurs, espacements, tailles, typographie, rayons, ombres) au format DTCG dans tokens/*.json, ou créer un thème (ex. thème sombre). À utiliser dès qu'une demande touche une valeur visuelle de base, la marque, la palette ou un thème.
---
# Skill : gérer les design tokens

## Le modèle à deux niveaux

```
PRIMITIVES (tokens/primitives.json)        SÉMANTIQUES (tokens/semantic.json)        COMPOSANTS (src/)
color.brand.600 = #4f46e5   ◄────────────  color.action.primary.background   ◄────  .btn--primary { background: var(--color-action-primary-background) }
« quelles couleurs existent »              « à quoi sert chaque couleur »
```

- **Primitive** = une valeur brute du nuancier. Nom descriptif de la valeur (`brand.600`, `space.4`). Aucun composant ne l'utilise directement.
- **Sémantique** = une décision de design. Nom descriptif de l'usage (`text.muted`, `space.inset.md`). Elle **référence** une primitive.
- **Thème** (`tokens/theme-<nom>.json`) = redéfinit certains tokens sémantiques pour pointer vers d'autres primitives. Les composants ne changent pas.

## Format DTCG

```json
{
  "color": {
    "$type": "color",
    "text": {
      "muted": { "$value": "{color.neutral.600}", "$description": "Texte secondaire" }
    }
  }
}
```
- `$value` : la valeur, ou une référence `{chemin.du.token}`.
- `$type` : `color`, `dimension`, `fontFamily`, `fontWeight`, `number`, `duration`, `shadow`. Posé sur un groupe, il s'hérite.
- `$description` : recommandé pour les sémantiques ; apparaît dans le CSS et le catalogue.
- Chemin `color.text.muted` → variable CSS `--color-text-muted`.

## Procédure

1. **Lire l'existant** : la liste des tokens sémantiques dans [INVENTAIRE.md](../../../INVENTAIRE.md), puis `tokens/*.json`. Appliquer l'ordre de [DECISION.md](../../../DECISION.md) : sémantique existant → nouveau sémantique vers une primitive existante → nouvelle primitive (seulement après validation de l'utilisateur).
2. **Choisir le niveau** :
   - nouvelle valeur brute (une nouvelle teinte, un nouveau pas d'espacement) → primitive ;
   - nouvel usage (« fond des alertes ») → sémantique qui référence une primitive existante ou nouvelle.
3. **Nommer** selon `catégorie.rôle.variante.état` : `color.feedback.warning.background`, `color.action.primary.background-hover`. Minuscules, chiffres, tirets.
4. **Écrire dans le JSON**. Jamais dans `src/styles/tokens.css` (généré).
5. **Lancer `npm run check`** : génération + lint + contrastes. Si une paire texte/fond nouvelle est créée, l'ajouter à `scripts/contrast-pairs.json`.
6. **Mesurer l'impact** : chercher `var(--nom-du-token)` dans `src/` pour lister les composants touchés.
7. **Mémoire** : si c'est une décision de marque ou un arbitrage, la noter avec sa raison dans [MEMORY.md](../../../MEMORY.md) (skill [memoire](../memoire/SKILL.md)).
8. **Résumer** : tokens ajoutés/modifiés, valeur finale, composants impactés.

## Renommer ou supprimer un token sémantique

Chercher toutes ses utilisations dans `src/` et les mettre à jour **dans la même tâche**. `npm run lint` signale les tokens qui n'existent plus.

## Créer un thème (ex. sombre)

Créer `tokens/theme-dark.json` avec **les mêmes chemins** que dans `semantic.json`, en ne gardant que ce qui change :

```json
{
  "color": {
    "text":       { "default": { "$value": "{color.neutral.50}" }, "muted": { "$value": "{color.neutral.400}" } },
    "background": { "page": { "$value": "{color.neutral.950}" }, "surface": { "$value": "{color.neutral.900}" } }
  }
}
```
Le build génère un bloc `[data-theme="dark"] { ... }` et le catalogue affiche un sélecteur de thème. Penser à toutes les familles : text, background, border, action, feedback. Vérifier avec `npm run contrast` (il teste chaque thème).

## À ne pas faire

- Mettre une valeur brute (`#123456`) dans `semantic.json` → le build affiche un avertissement.
- Faire référencer une sémantique par une primitive → erreur.
- Créer un token « pour un seul composant » si un token sémantique existant fait l'affaire.
- Nommer un sémantique d'après sa valeur (`color.text.blue`) : il doit décrire l'usage.
