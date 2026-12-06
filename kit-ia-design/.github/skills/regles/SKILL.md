---
name: regles
description: Transformer une correction ou une exigence en règle durable pour l'IA — à utiliser quand l'utilisateur dit que l'IA « a mal fait », « refait toujours la même erreur », veut « ajouter une règle », « que ça n'arrive plus », « cadrer l'IA », ou demande où écrire une consigne (AGENTS.md, DECISION.md, instructions, skill, lint).
---
# Skill : créer ou préciser une règle

Principe (voir [guide/04-lacher-les-crayons.md](../../../guide/04-lacher-les-crayons.md)) : **on ne corrige pas le résultat, on corrige la règle**, puis on régénère. L'utilisateur est designer : il décide de la règle, toi tu l'écris au bon endroit et tu écris le code de vérification si besoin.

## Procédure

1. **Comprendre l'écart** : qu'est-ce qui était attendu, qu'est-ce qui a été produit ? Si ce n'est pas clair, demander un exemple ou une capture.
2. **Diagnostiquer la cause** :
   - la demande était ambiguë → pas de règle, proposer une meilleure formulation de prompt ;
   - une règle existe mais est floue ou contredite → la **préciser** plutôt qu'en ajouter une ;
   - aucune règle ne couvre le cas → en créer une.
3. **Choisir l'endroit** (le plus ciblé possible) :

   | Portée | Fichier |
   |---|---|
   | Préférence de goût / de marque | `MEMORY.md` (skill [memoire](../memoire/SKILL.md)) |
   | Tout le projet | `AGENTS.md` (règles) ou `DECISION.md` (réutiliser / varier / créer) |
   | Certains fichiers seulement | `.github/instructions/<sujet>.instructions.md` avec `applyTo` |
   | Méthode pour un type de tâche | un skill existant de `.github/skills/`, ou un nouveau skill |
   | Vérifiable automatiquement | une vérification dans `scripts/lint-tokens.js` **en plus** de la règle écrite |

4. **Proposer la règle à l'utilisateur avant de l'écrire** : formulation, endroit, et pourquoi cet endroit. Une règle = une idée, précise, vérifiable, avec sa raison (*Pourquoi :*) et si utile un exemple ✅ / ❌.
5. **Vérifier la cohérence** : chercher dans AGENTS.md, DECISION.md, MEMORY.md, les instructions et les skills si une règle contraire existe. Si oui, la signaler et faire trancher.
6. **Écrire la règle.** Si c'est un contrôle automatique : ajouter la vérification au lint, avec un message d'erreur en français qui dit quoi faire, puis tester qu'elle détecte bien un cas faux et laisse passer le reste.
7. **Ne pas corriger le résultat à la main** : proposer à l'utilisateur de **refaire la demande d'origine dans une nouvelle conversation** pour éprouver la règle.
8. **Mémoire** : noter la règle créée dans le journal de `MEMORY.md` (date, règle, fichier, problème d'origine).
