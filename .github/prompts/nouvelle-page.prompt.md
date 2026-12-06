---
agent: agent
description: Crée une page complète à partir des composants du design system
---
Crée la page **${input:nom:nom de la page, ex. tarifs}**.

Contenu souhaité : ${input:contenu:que doit montrer cette page ?}

Suis le skill [page](../skills/page/SKILL.md) :
1. propose d'abord un **plan** : template utilisé, puis pour chaque bloc de la page la décision ✅ réutiliser / 🔁 variante / 🆕 nouveau selon [DECISION.md](../../DECISION.md) ;
2. attends ma validation du plan ;
3. crée les composants manquants (skills `compose` / `atom` / `tokens`), puis `src/pages/<nom>.html` ;
4. lance `npm run check` jusqu'à zéro erreur ;
5. mets à jour MEMORY.md (skill `memoire`) ;
6. dis-moi comment la voir dans le catalogue.
