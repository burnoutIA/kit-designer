---
agent: agent
description: Crée un nouvel atome du design system (bouton, case à cocher, interrupteur…)
---
Crée un nouvel **atome** nommé **${input:nom:nom de l'atome, ex. checkbox}**.

Usage attendu : ${input:usage:à quoi sert-il ? quelles variantes ?}

Suis le skill [atom](../skills/atom/SKILL.md) étape par étape :
1. applique [DECISION.md](../../DECISION.md) : s'il existe déjà dans [INVENTAIRE.md](../../INVENTAIRE.md) ou si une **variante** suffit, dis-le-moi et propose-la au lieu de créer un atome ;
2. vérifie les tokens nécessaires, crée ceux qui manquent avec le skill [tokens](../skills/tokens/SKILL.md) ;
3. crée `src/atoms/<nom>/<nom>.css` et `<nom>.html` à partir des modèles ;
4. lance `npm run check` jusqu'à zéro erreur ;
5. note la création dans MEMORY.md (skill `memoire`) ;
6. résume ce que tu as fait.
