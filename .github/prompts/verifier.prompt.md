---
agent: agent
description: Vérifie tout le design system et explique les problèmes en langage de designer
---
Vérifie le design system et fais-moi un compte rendu de designer.

1. Lance `npm run check` (cohérence avec les tokens, composants, contrastes, taille des fichiers relus par l'IA).
2. **Ne corrige rien pour l'instant.**
3. Rends-moi le résultat ainsi :
   - **Tout va bien** : dis-le en une phrase.
   - **Sinon**, un tableau : *Où* (composant, page ou thème) · *Le problème* (en vocabulaire Figma : valeur détachée, variante manquante, contraste insuffisant…) · *Ce que je propose*.
   - Les points qui relèvent du code, et non du design : regroupe-les à part, sous « à faire valider par un dev ».
4. Demande-moi ce que je veux corriger. Si une erreur révèle une règle manquante, propose `/nouvelle-regle`.
