---
agent: agent
description: Transforme une erreur de l'IA ou une exigence en règle durable
---
Voici ce qui ne va pas, ou ce que je veux imposer : **${input:probleme:ex. « l'IA met toujours le bouton principal en bas de page »}**

Ce que j'attendais : ${input:attendu:ex. « l'action principale doit être sous le titre de la page »}

Suis le skill [regles](../skills/regles/SKILL.md) :
1. diagnostique la cause (prompt flou, règle floue, règle manquante) ;
2. propose-moi la règle, l'endroit où l'écrire, et s'il faut une vérification automatique, **avant d'écrire quoi que ce soit** ;
3. après mon accord, écris-la, vérifie qu'elle ne contredit rien, note-la dans MEMORY.md ;
4. ne corrige pas le résultat existant : dis-moi comment refaire la demande d'origine pour tester la règle.
