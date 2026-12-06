---
agent: agent
description: Crée ou modifie un thème (ex. sombre) ou change la couleur de marque
---
${input:demande:ex. « crée un thème sombre » ou « passe la marque en vert sapin »}

Suis le skill [tokens](../skills/tokens/SKILL.md).
- Pour un changement de marque : modifie les **primitives** `color.brand.*` (garde une échelle cohérente du 50 au 900), sans toucher aux composants.
- Pour un thème : crée/modifie `tokens/theme-<nom>.json` en ne redéfinissant que des tokens sémantiques.
- Lance `npm run check` : tous les contrastes doivent passer, dans tous les thèmes.
- Explique ensuite pourquoi **aucun composant n'a eu besoin d'être modifié**.
