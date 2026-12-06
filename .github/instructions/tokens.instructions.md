---
applyTo: "tokens/**"
description: Règles d'édition des fichiers de tokens DTCG
---
# Quand tu modifies un fichier de `tokens/`

- Format DTCG : chaque token est un objet `{ "$value": ..., "$description"?: ... }`. `$type` peut être posé sur un groupe et s'hérite.
- `primitives.json` ne contient que des valeurs brutes (jamais de référence `{...}`).
- `semantic.json` ne contient que des références vers des primitives : `"{color.brand.600}"`.
- `theme-<nom>.json` ne redéfinit que des tokens **sémantiques existants**, avec le même chemin.
- Noms en minuscules, chiffres et tirets uniquement.
- Après modification : `npm run check`. Si un contraste échoue, proposer une autre primitive.
- Suivre le skill [tokens](../skills/tokens/SKILL.md).
