---
applyTo: "tokens/**"
description: Format des fichiers de tokens DTCG
---
# Tokens (`tokens/`)

- Un token = `{"$value": …, "$description"?: …}` ; `$type` posé sur un groupe s'hérite. Un token par ligne.
- `primitives.json` : valeurs brutes uniquement. `semantic.json` : uniquement des références `{color.brand.600}`. `theme-<nom>.json` : ne redéfinit que des sémantiques existants, même chemin.
- Noms en minuscules, chiffres et tirets ; un sémantique décrit un **usage** (`text.muted`), jamais une valeur (`text.blue`).
- Méthode complète : skill [tokens](../skills/tokens/SKILL.md).
