---
agent: agent
description: Crée une molécule ou un organisme en assemblant des composants existants
---
Crée le composant **${input:nom:nom du composant, ex. alert}**.

Description : ${input:description:à quoi il sert, ce qu'il contient}

Suis le skill [compose](../skills/compose/SKILL.md) :
- commence par annoncer ta **décision** selon [DECISION.md](../../DECISION.md) : réutilisation, variante d'un composant de [INVENTAIRE.md](../../INVENTAIRE.md), ou nouveau composant ;
- si c'est un nouveau composant, dis-moi si c'est une **molécule** ou un **organisme** et pourquoi ;
- liste les atomes/molécules existants que tu vas réutiliser, et ceux qui manquent ;
- crée d'abord ce qui manque (atomes, tokens), puis le composant ;
- lance `npm run check` jusqu'à zéro erreur ;
- note la décision dans MEMORY.md (skill `memoire`) et résume.
