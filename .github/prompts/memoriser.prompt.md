---
agent: agent
description: Note une préférence ou une décision dans la mémoire du projet
---
Retiens ceci pour la suite du projet : **${input:info:ex. « on évite les ombres, je préfère des bordures »}**

Suis le skill [memoire](../skills/memoire/SKILL.md) :
- relis MEMORY.md, place l'info dans la bonne section, sans doublon ni contradiction ;
- si l'info contredit quelque chose de déjà noté ou un composant existant, signale-le-moi ;
- si elle implique de modifier des composants existants, **liste-les sans les modifier** et demande-moi si je veux les mettre à jour.
